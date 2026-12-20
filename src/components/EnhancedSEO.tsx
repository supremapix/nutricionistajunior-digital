import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_CONFIG } from '../config/siteConfig';

export interface EnhancedSEOProps {
  breadcrumbs?: { name: string; path: string }[];
  noindex?: boolean;
  title: string;
  description: string;
  canonicalUrl?: string;
  path?: string;
  type?: 'website' | 'article' | 'profile' | 'product';
  image?: string;
  faqItems?: { question: string; answer: string }[];
  articleData?: {
    publishedAt: string;
    author: string;
    authorType?: 'Person' | 'Organization';
  };
}

export function EnhancedSEO({
  breadcrumbs,
  title,
  noindex = false,
  description,
  canonicalUrl,
  path = '',
  type = 'website',
  image = SITE_CONFIG.images.og,
  faqItems,
  articleData
}: EnhancedSEOProps) {
  const pageTitle = title.includes('Junior Coelho') ? title : `${title} | Nutricionista Junior Coelho (CRN 8-13752)`;
  const currentCanonical = canonicalUrl || `https://www.nutricionistajunior.digital${path || '/'}`;
  // Toda página informa que a consulta online é feita por videochamada (SEO, GEO e AIO).
  const longVideoNote = ' Consulta por videochamada para todo o Brasil.';
  const metaDescription = /videochamada/i.test(description)
    ? description
    : `${description.trim()}${description.trim().length + longVideoNote.length <= 170 ? longVideoNote : ' Consulta por videochamada.'}`;

  // Structured Data Schema: Person (Entity Junior Coelho)
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.nutricionistajunior.digital/#person",
    "name": "Junior Coelho",
    "jobTitle": "Nutricionista CRN 8-13752",
    "description": "Nutricionista especialista em Nutrição Esportiva, Emagrecimento, Hipertrofia e Performance. Ex-atleta de fisiculturismo e atual competidor de jiu-jitsu.",
    "url": "https://www.nutricionistajunior.digital",
    "image": SITE_CONFIG.images.og,
    "telephone": SITE_CONFIG.phone,
    "email": SITE_CONFIG.email,
    "identifier": {
      "@type": "PropertyValue",
      "propertyID": "CRN",
      "value": SITE_CONFIG.crn
    },
    "alumniOf": [
      {
        "@type": "EducationalOrganization",
        "name": "Universidade Brasil",
        "description": "Bacharelado em Nutrição (Conclusão: 21 de dezembro de 2016)"
      },
      {
        "@type": "EducationalOrganization",
        "name": "FAESI / Instituto de Pós-Graduação La Verità Ltda.",
        "description": "Pós-graduação em Nutrição e Fisiologia Aplicadas ao Exercício (2017–2019)"
      },
      {
        "@type": "EducationalOrganization",
        "name": "FAESI / Instituto de Pós-Graduação La Verità Ltda.",
        "description": "Pós-graduação em Coach Bodybuilding (2019–2021)"
      }
    ],
    "knowsAbout": [
      "Nutrição Esportiva",
      "Emagrecimento Sustentável",
      "Hipertrofia Muscular",
      "Performance no Jiu-Jitsu e Musculação",
      "Suplementação Nutricional",
      "Fisiologia do Exercício",
      "Comunicação Científica",
      "Educação Nutricional",
      "Reeducação Alimentar",
      "Qualidade de Vida"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": SITE_CONFIG.address.city,
      "addressRegion": SITE_CONFIG.address.state,
      "addressCountry": "BR"
    }
  };

  // Structured Data Schema: Physician / MedicalBusiness
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.nutricionistajunior.digital/#practice",
    "name": "Nutricionista Junior Coelho",
    "image": SITE_CONFIG.images.og,
    "telephone": SITE_CONFIG.phone,
    "email": SITE_CONFIG.email,
    "url": "https://www.nutricionistajunior.digital",
    "founder": {
      "@type": "Person",
      "@id": "https://www.nutricionistajunior.digital/#person"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": SITE_CONFIG.address.city,
      "addressRegion": SITE_CONFIG.address.state,
      "addressCountry": "BR"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "09:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "15:00",
        "closes": "18:00"
      }
    ],
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Curitiba" },
      { "@type": "Country", "name": "Brasil", "description": "Consulta online por videochamada" },
      ...SITE_CONFIG.address.priorityNeighborhoods.map(n => ({
        "@type": "Place",
        "name": `Bairro ${n}, Curitiba`
      }))
    ],
    "identifier": {
      "@type": "PropertyValue",
      "propertyID": "CRN",
      "value": SITE_CONFIG.crn
    },
    "makesOffer": {
      "@type": "Offer",
      "itemOffered": { "@id": "https://www.nutricionistajunior.digital/#consulta-videochamada" }
    }
  };

  // Structured Data Schema: Service (consulta online por videochamada)
  const videoConsultSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.nutricionistajunior.digital/#consulta-videochamada",
    "name": "Consulta nutricional online por videochamada",
    "serviceType": "Consulta nutricional online",
    "description": "Consulta nutricional com Junior Coelho (CRN 8-13752) por videochamada, para pacientes de qualquer cidade do Brasil, com o mesmo passo a passo da consulta presencial. Atendimento presencial em Curitiba, no bairro Xaxim.",
    "url": "https://www.nutricionistajunior.digital/como-funciona",
    "provider": { "@id": "https://www.nutricionistajunior.digital/#practice" },
    "areaServed": { "@type": "Country", "name": "Brasil" },
    "availableChannel": {
      "@type": "ServiceChannel",
      "name": "Videochamada",
      "description": "Consulta online por videochamada. Disponibilidade e formato confirmados pelo WhatsApp antes do agendamento.",
      "availableLanguage": "pt-BR",
      "servicePhone": { "@type": "ContactPoint", "telephone": SITE_CONFIG.phone, "contactType": "agendamento" }
    }
  };

  // Structured Data Schema: Breadcrumbs
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs ? breadcrumbs.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: `https://www.nutricionistajunior.digital${item.path}` })) : [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://www.nutricionistajunior.digital"
      },
      ...(path && path !== '/' ? [
        {
          "@type": "ListItem",
          "position": 2,
          "name": title.split('|')[0].trim(),
          "item": currentCanonical
        }
      ] : [])
    ]
  };

  // Structured Data Schema: FAQ (if available)
  const faqSchema = faqItems && faqItems.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  } : null;

  // Structured Data Schema: Article (if available)
  const articleSchema = articleData ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "image": image,
    "datePublished": articleData.publishedAt,
    "author": {
      "@type": articleData.authorType || "Person",
      "name": articleData.author || "Junior Coelho",
      ...(articleData.authorType === "Organization" ? {} : { "jobTitle": "Nutricionista CRN 8-13752" })
    },
    "publisher": {
      "@type": "Organization",
      "name": "Nutricionista Junior Coelho",
      "logo": {
        "@type": "ImageObject",
        "url": SITE_CONFIG.images.logo
      }
    }
  } : null;

  return (
    <Helmet>
      {/* Title & Fundamental Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={currentCanonical} />
      <meta name="robots" content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#050914" />
      <meta name="author" content="Nutricionista Junior Coelho (CRN 8-13752)" />

      {/* Resource Hints & Font Optimization */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="dns-prefetch" href="https://img.supremasite.com.br" />

      {/* Local SEO Geo Tags */}
      <meta name="geo.region" content="BR-PR" />
      <meta name="geo.placename" content="Curitiba" />

      {/* Open Graph / Facebook / WhatsApp */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={currentCanonical} />
      <meta property="og:site_name" content="Nutricionista Junior Coelho" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(videoConsultSchema)}</script>
      <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      {articleSchema && <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>}
    </Helmet>
  );
}
