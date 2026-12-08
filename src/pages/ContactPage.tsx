import React from 'react';
import { MessageCircle, Phone, Mail, MapPin, Clock, Send, ShieldCheck, Globe } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SeoHead } from '../components/SeoHead';
import { FaqSection } from '../components/FaqSection';
import { HeroVideoBg } from '../components/HeroVideoBg';
import { trackAnalyticsEvent } from '../types';
import { buildContactWhatsAppUrl } from '../utils/contact';

const CONTATO_FAQ = [
  {
    question: 'Qual é o WhatsApp do Nutricionista Junior Coelho?',
    answer: 'O WhatsApp é (41) 99789-9045. É o canal direto para tirar dúvidas e agendar a consulta presencial em Curitiba ou online para qualquer cidade do Brasil.'
  },
  {
    question: 'Qual é o horário de atendimento?',
    answer: 'De segunda a sexta-feira, das 07:00 às 09:30 e das 15:00 às 18:00. A disponibilidade de agenda é confirmada na conversa pelo WhatsApp.'
  },
  {
    question: 'Posso agendar consulta online morando fora de Curitiba?',
    answer: 'Sim. A consulta online por videochamada atende todo o Brasil. O atendimento presencial acontece em Curitiba, no bairro Xaxim; confirme o endereço antes de se deslocar.'
  },
  {
    question: 'Preciso enviar exames ou dados de saúde pelo site?',
    answer: 'Não. Não envie exames nem histórico de saúde pelo formulário público. Combine um canal reservado com Junior Coelho para compartilhar informações clínicas.'
  },
];

export function ContactPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    trackAnalyticsEvent('contact_form_submit', { location: 'contact_page' });
    const data = new FormData(e.currentTarget);
    // The visitor reviews the prepared message in WhatsApp before sending it.
    window.location.assign(buildContactWhatsAppUrl(data));
  };

  return (
    <>
      <SeoHead 
        title="Contato e Agendamento de Consulta Nutricional em Curitiba e Online"
        description="Fale com o Nutricionista Junior Coelho (CRN 8-13752) pelo WhatsApp (41) 99789-9045 ou e-mail. Agendamento presencial em Curitiba e online para todo o Brasil."
        path="/contato"
        faqItems={CONTATO_FAQ}
      />

      <section className="relative overflow-hidden py-16 sm:py-24 bg-[#050914]">
        <HeroVideoBg brightness="brightness-[0.85]" overlayGradient="from-[#050914] via-[#050914]/60 to-[#050914]/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          
          <div className="max-w-3xl space-y-4">
            <span className="bg-emerald-500/10 text-emerald-400 font-bold px-3 py-1 rounded-full text-xs border border-emerald-500/30 uppercase tracking-wider">
              Canais Diretos
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Fale com o Nutricionista Junior Coelho
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Tire suas dúvidas sobre o atendimento, horários e valores de consulta.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* INFORMAÇÕES DE CONTATO */}
            <div className="space-y-6 bg-slate-900/80 border border-slate-800 p-8 rounded-3xl">
              <h2 className="text-2xl font-bold text-white">Canais de Atendimento</h2>

              <div className="space-y-4 text-xs sm:text-sm">
                {/* REGISTRO CRN DESTACADO */}
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-white">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">
                    <ShieldCheck size={22} />
                  </div>
                  <div>
                    <strong className="block font-bold text-emerald-400 uppercase text-xs tracking-wider">Nutricionista Inscrito</strong>
                    <span className="text-base font-black text-white">CRN 8-13752</span>
                  </div>
                </div>

                <a 
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackAnalyticsEvent('whatsapp_click', { location: 'contact_page_card' })}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-white transition cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">
                    <MessageCircle size={20} />
                  </div>
                  <div>
                    <strong className="block font-bold">WhatsApp / Telefone</strong>
                    <span className="text-slate-300">{SITE_CONFIG.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-white">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <strong className="block font-bold">E-mail Profissional</strong>
                    <span className="text-slate-300">{SITE_CONFIG.email}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-white">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <strong className="block font-bold">Endereço Informado — Confirme Antes de Ir</strong>
                    <span className="text-slate-300">{SITE_CONFIG.address.street} - {SITE_CONFIG.address.city} / {SITE_CONFIG.address.state}. Confirme o local pelo WhatsApp antes de se deslocar.</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800 text-white">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <strong className="block font-bold">Horários de Atendimento</strong>
                    <span className="text-slate-300">{SITE_CONFIG.hours.days} ({SITE_CONFIG.hours.period1} | {SITE_CONFIG.hours.period2})</span>
                  </div>
                </div>
              </div>
            </div>

            {/* FORMULÁRIO RÁPIDO QUE ENCAMINHA AO WHATSAPP */}
            <form onSubmit={handleSubmit} className="bg-slate-900/80 border border-slate-800 p-8 rounded-3xl space-y-4">
              <h2 className="text-2xl font-bold text-white">Envie uma Mensagem Rápida</h2>
              <p className="text-xs text-slate-400">
                Preencha os dados para abrir uma mensagem no WhatsApp. Você poderá revisar e enviar por lá. Não inclua exames, diagnósticos ou outros dados sensíveis neste formulário.
              </p>

              <div className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label htmlFor="contact-name" className="block text-slate-300 font-semibold mb-1">Seu Nome</label>
                  <input 
                    type="text"
                    id="contact-name" name="name" autoComplete="name" maxLength={100}
                    required 
                    placeholder="Digite seu nome"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-goal" className="block text-slate-300 font-semibold mb-1">Seu Objetivo Principal (opcional)</label>
                  <select id="contact-goal" name="goal" defaultValue="" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none">
                    <option value="">Prefiro conversar diretamente</option>
                    <option value="emagrecimento">Emagrecimento & Reeducação Alimentar</option>
                    <option value="massa">Ganho de Massa Muscular / Hipertrofia</option>
                    <option value="performance">Performance Esportiva</option>
                    <option value="qualidade">Qualidade de Vida & Saúde</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-slate-300 font-semibold mb-1">Mensagem ou Dúvida</label>
                  <textarea id="contact-message" name="message" maxLength={1000}
                    rows={3}
                    placeholder="Como o nutricionista pode te ajudar?"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-emerald-500 outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 rounded-xl text-sm shadow-xl transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={18} />
                  <span>Enviar e Iniciar no WhatsApp</span>
                </button>
              </div>
            </form>

          </div>

          <FaqSection title="Perguntas frequentes sobre contato e agendamento" items={CONTATO_FAQ} />

        </div>
      </section>
    </>
  );
}
