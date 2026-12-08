import React from 'react';
import { Clock, MessageCircle, CheckCircle2, FileText, Calendar, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { FaqSection } from '../components/FaqSection';
import { HeroVideoBg } from '../components/HeroVideoBg';
import { trackAnalyticsEvent } from '../types';

const COMO_FUNCIONA_FAQ = [
  {
    question: 'Como funciona a primeira consulta nutricional?',
    answer: 'Na primeira consulta, Junior Coelho faz uma anamnese detalhada da sua rotina, horários, histórico de exames, digestão, treinos e preferências alimentares. A partir dessa avaliação, elabora o plano alimentar individualizado.'
  },
  {
    question: 'A consulta nutricional pode ser online?',
    answer: 'Sim. A consulta online por videochamada atende todo o Brasil, com o mesmo passo a passo da presencial. O atendimento presencial é em Curitiba, no bairro Xaxim.'
  },
  {
    question: 'O que devo separar para a primeira consulta?',
    answer: 'Anotações sobre sua rotina alimentar habitual e, se tiver, exames recentes para discussão conjunta. Escolha um ambiente tranquilo e reservado para a videochamada.'
  },
  {
    question: 'Como são os retornos do acompanhamento?',
    answer: 'Os retornos são combinados conforme a necessidade e a evolução de cada pessoa, com canal direto pelo WhatsApp (41) 99789-9045 para dúvidas e ajustes do plano.'
  },
];

export function HowItWorksPage() {
  return (
    <>
      <SeoHead 
        title="Como Funciona a Consulta Nutricional Online e em Curitiba"
        description="Passo a passo da consulta nutricional com Junior Coelho (CRN 8-13752): agendamento, anamnese, plano alimentar individualizado e retornos. Online no Brasil e presencial em Curitiba."
        path="/como-funciona"
        faqItems={COMO_FUNCIONA_FAQ}
      />

      <section className="relative overflow-hidden py-16 sm:py-24 bg-[#050914]">
        <HeroVideoBg brightness="brightness-[0.85]" overlayGradient="from-[#050914] via-[#050914]/60 to-[#050914]/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          
          <div className="max-w-3xl space-y-4">
            <span className="bg-emerald-500/10 text-emerald-400 font-bold px-3 py-1 rounded-full text-xs border border-emerald-500/30 uppercase tracking-wider">
              Transparência no Atendimento
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Como Funciona a Consulta Nutricional?
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Tudo o que você precisa saber sobre as etapas do atendimento, desde a primeira conversa até os retornos e as condições de contato combinadas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <Calendar size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">1. Agendamento</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Você entra em contato via WhatsApp {SITE_CONFIG.phone}, escolhe o melhor dia e horário disponível e recebe as instruções prévias.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <FileText size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">2. Anamnese & Avaliação</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Análise completa da sua rotina, horários, histórico de exames, digestão, rotina de treinos e preferências alimentares.
              </p>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <Smartphone size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">3. Plano Alimentar & Suporte</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Elaboração de planejamento individualizado e canal direto pelo WhatsApp para tirar dúvidas e realizar ajustes.
              </p>
            </div>
          </div>

          <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-3xl text-center space-y-4">
            <h3 className="text-2xl font-bold text-white">Pronto para agendar?</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
              Acesse o WhatsApp e converse diretamente com o Nutricionista Junior Coelho.
            </p>
            <div className="flex flex-col items-center pt-2">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackAnalyticsEvent('whatsapp_click', { location: 'how_it_works_page' })}
                className="inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[var(--brand-green)] via-[var(--brand-green-light)] to-[var(--brand-green)] text-slate-950 font-black px-8 py-4 rounded-full text-sm whitespace-nowrap shadow-[0_8px_30px_rgba(121,184,42,0.35)] hover:shadow-[0_12px_40px_rgba(121,184,42,0.55)] transition-all duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                <MessageCircle size={20} className="shrink-0" />
                <span className="whitespace-nowrap">Agendar Consulta Agora</span>
              </a>
              <span className="text-[11px] text-slate-300 font-medium tracking-wide mt-2 block opacity-85">
                Escolha o horário mais conveniente para o seu atendimento
              </span>
            </div>
          </div>

          <FaqSection title="Perguntas frequentes sobre como funciona a consulta nutricional" items={COMO_FUNCIONA_FAQ} />

        </div>
      </section>
    </>
  );
}
