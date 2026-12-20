import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

/** Bloco fixo em todas as páginas: deixa claro, para pessoas, buscadores e IAs, que a consulta online é por videochamada. */
export function VideoConsultNotice() {
  return (
    <section data-video-consult aria-labelledby="consulta-videochamada-titulo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-emerald-950/40 border border-emerald-800/60 rounded-2xl p-6 sm:p-8 space-y-3">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Consulta online</p>
        <h2 id="consulta-videochamada-titulo" className="text-xl sm:text-2xl font-bold text-white">Consulta nutricional por videochamada para todo o Brasil</h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          O nutricionista Junior Coelho (CRN {SITE_CONFIG.crn}) faz consultas por videochamada para pacientes de qualquer cidade do Brasil, com o mesmo passo a passo da consulta presencial. Quem prefere atendimento presencial é recebido em Curitiba, no bairro Xaxim.
        </p>
        <p className="text-sm text-slate-400 leading-relaxed">
          A disponibilidade e o formato da videochamada são confirmados com Junior antes de agendar, pelo WhatsApp {SITE_CONFIG.phone}.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center justify-center px-5 py-3 rounded-full bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300">Agendar consulta por videochamada</a>
          <a href="/como-funciona" className="inline-flex min-h-[44px] items-center justify-center px-5 py-3 rounded-full border border-emerald-700 text-emerald-300 font-bold text-sm hover:bg-emerald-900/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300">Como funciona a consulta</a>
        </div>
      </div>
    </section>
  );
}
