import React from 'react';

export interface FaqItem { question: string; answer: string; }

// Mesmo padrão visual do FAQ de /atendimento/ (lote 1) — reutilizado nas páginas principais.
export function FaqSection({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-5">
      <h2 className="text-2xl font-bold text-white">{title}</h2>
      {items.map((item) => (
        <div key={item.question} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
          <h3 className="font-bold text-emerald-300">{item.question}</h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{item.answer}</p>
        </div>
      ))}
    </section>
  );
}
