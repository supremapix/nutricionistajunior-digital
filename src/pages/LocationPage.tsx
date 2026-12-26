import React from 'react';
import { ParanaOnlineGuide } from '../components/ParanaOnlineGuide';
import { SantaCatarinaOnlineGuide } from '../components/SantaCatarinaOnlineGuide';
import { SaoPauloOnlineGuide } from '../components/SaoPauloOnlineGuide';
import { RioGrandeDoSulOnlineGuide } from '../components/RioGrandeDoSulOnlineGuide';
import { RioDeJaneiroOnlineGuide } from '../components/RioDeJaneiroOnlineGuide';
import { MinasGeraisOnlineGuide } from '../components/MinasGeraisOnlineGuide';
import { EspiritoSantoOnlineGuide } from '../components/EspiritoSantoOnlineGuide';
import { BahiaOnlineGuide } from '../components/BahiaOnlineGuide';
import { PernambucoOnlineGuide } from '../components/PernambucoOnlineGuide';
import { CearaOnlineGuide } from '../components/CearaOnlineGuide';
import { RioGrandeDoNorteOnlineGuide } from '../components/RioGrandeDoNorteOnlineGuide';
import { ParaibaOnlineGuide } from '../components/ParaibaOnlineGuide';
import { AlagoasOnlineGuide } from '../components/AlagoasOnlineGuide';
import { SergipeOnlineGuide } from '../components/SergipeOnlineGuide';
import { PiauiOnlineGuide } from '../components/PiauiOnlineGuide';
import { MaranhaoOnlineGuide } from '../components/MaranhaoOnlineGuide';
import { TocantinsOnlineGuide } from '../components/TocantinsOnlineGuide';
import { ParaOnlineGuide } from '../components/ParaOnlineGuide';
import { AmazonasOnlineGuide } from '../components/AmazonasOnlineGuide';
import { RondoniaOnlineGuide } from '../components/RondoniaOnlineGuide';
import { AcreOnlineGuide } from '../components/AcreOnlineGuide';
import { AmapaOnlineGuide } from '../components/AmapaOnlineGuide';
import { LocalCoverage } from '../components/LocalCoverage';
import { MapPin, ExternalLink, MessageCircle, Clock, Phone, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { HeroVideoBg } from '../components/HeroVideoBg';
import { trackAnalyticsEvent } from '../types';

const ATENDIMENTO_FAQ = [
  {
    question: 'O atendimento online funciona para qualquer cidade do Brasil?',
    answer: 'Sim. A consulta online por videochamada atende qualquer cidade do Brasil, incluindo os municípios do Amapá, do Acre, de Rondônia, do Amazonas, do Pará, do Tocantins, do Maranhão, do Piauí, de Sergipe, de Alagoas, da Paraíba, do Rio Grande do Norte, do Ceará, de Pernambuco, da Bahia, do Espírito Santo, de Minas Gerais, do Rio de Janeiro, do Rio Grande do Sul, de São Paulo, de Santa Catarina e do Paraná listados nesta página. Confirme o formato, a plataforma e a disponibilidade antes de agendar.'
  },
  {
    question: 'Onde é o atendimento presencial?',
    answer: 'O endereço informado no cadastro é Rua Alírio Pencai, 56 casa, em Curitiba/PR, e ainda precisa de confirmação para o atendimento presencial. Antes de se deslocar, confirme diretamente com Junior o local, a modalidade e o horário da consulta.'
  },
  {
    question: 'Quais são os horários de atendimento?',
    answer: 'Segunda a sexta-feira, das 07:00 às 09:30 e das 15:00 às 18:00. Agendamentos e confirmações pelo WhatsApp (41) 99789-9045.'
  },
  {
    question: 'Como sei se a consulta online serve para mim?',
    answer: 'Converse antes pelo WhatsApp e pergunte sobre o formato, a duração, a plataforma e os retornos. A disponibilidade e a adequação da modalidade são confirmadas antes de agendar; a consulta online não substitui exame físico quando necessário nem atendimento médico de urgência.'
  }
];

export function LocationPage() {
  return (
    <>
      <SeoHead 
        title="Atendimento Nutricional Online em Todo o Brasil e Presencial em Curitiba"
        description="Atendimento nutricional online para todo o Brasil e presencial em Curitiba com Junior Coelho (CRN 8-13752). Consulte as modalidades, confirme o endereço e agende pelo WhatsApp."
        path="/atendimento"
        faqItems={ATENDIMENTO_FAQ}
      />

      <section className="relative overflow-hidden py-16 sm:py-24 bg-[#050914]">
        <HeroVideoBg brightness="brightness-[0.85]" overlayGradient="from-[#050914] via-[#050914]/60 to-[#050914]/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          
          <div className="max-w-3xl space-y-4">
            <span className="bg-emerald-500/10 text-emerald-400 font-bold px-3 py-1 rounded-full text-xs border border-emerald-500/30 uppercase tracking-wider">
              Localização & Modalidades
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Atendimento nutricional online em todo o Brasil e presencial em Curitiba
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Atendimento presencial em Curitiba/PR e consulta online por videochamada para todo o Brasil, conforme avaliação e agendamento.
            </p>
          </div>

          {/* PAINEL DE NOTA DE TRANSPARÊNCIA GEOGRÁFICA */}
          <div className="bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="text-amber-400 shrink-0 mt-1" size={24} />
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-white">Confirmação de Endereço Presencial</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  O endereço informado no cadastro é {SITE_CONFIG.address.street}, em Curitiba/PR, e ainda precisa de confirmação para o atendimento presencial. Antes de se deslocar, confirme diretamente com Junior o local, a modalidade e o horário da consulta. As regiões listadas indicam origem de pacientes e possibilidade de atendimento online, não consultórios em cada bairro ou cidade.
                </p>
              </div>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                Bairros Prioritários de Atendimento em Curitiba:
              </h4>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.address.priorityNeighborhoods.map((bairro) => (
                  <span key={bairro} className="bg-slate-900 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold">
                    • {bairro}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <Clock size={18} />
                  <span>Horários de Atendimento</span>
                </div>
                <p className="text-xs text-slate-300">
                  {SITE_CONFIG.hours.days}
                </p>
                <p className="text-xs text-slate-400">
                  Manhã: {SITE_CONFIG.hours.period1} | Tarde/Noite: {SITE_CONFIG.hours.period2}
                </p>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <Phone size={18} />
                  <span>Telefone e WhatsApp</span>
                </div>
                <p className="text-xs text-slate-300">
                  {SITE_CONFIG.phone}
                </p>
                <p className="text-xs text-slate-400">
                  Agendamentos e confirmações de consultório via mensagem rápida.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://maps.google.com/?q=Curitiba+PR"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3.5 px-6 rounded-full text-xs transition cursor-pointer"
              >
                <ExternalLink size={16} />
                <span>Ver Curitiba no Google Maps</span>
              </a>

              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackAnalyticsEvent('whatsapp_click', { location: 'location_page' })}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3.5 px-6 rounded-full text-xs transition cursor-pointer shadow-xl"
              >
                <MessageCircle size={18} />
                <span>Confirmar Endereço no WhatsApp</span>
              </a>
            </div>
          </div>

          <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5">
            <h2 className="text-2xl font-bold text-white">Perguntas frequentes sobre atendimento online e presencial</h2>
            {ATENDIMENTO_FAQ.map((item) => (
              <div key={item.question} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
                <h3 className="font-bold text-emerald-300">{item.question}</h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </section>

          <ParanaOnlineGuide />
          <SantaCatarinaOnlineGuide />
          <SaoPauloOnlineGuide />
          <RioGrandeDoSulOnlineGuide />
          <RioDeJaneiroOnlineGuide />
          <MinasGeraisOnlineGuide />
          <EspiritoSantoOnlineGuide />
          <BahiaOnlineGuide />
          <PernambucoOnlineGuide />
          <CearaOnlineGuide />
          <RioGrandeDoNorteOnlineGuide />
          <ParaibaOnlineGuide />
          <AlagoasOnlineGuide />
          <SergipeOnlineGuide />
          <PiauiOnlineGuide />
          <MaranhaoOnlineGuide />
          <TocantinsOnlineGuide />
          <ParaOnlineGuide />
          <AmazonasOnlineGuide />
          <RondoniaOnlineGuide />
          <AcreOnlineGuide />
          <AmapaOnlineGuide />
          <LocalCoverage />
        </div>
      </section>
    </>
  );
}
