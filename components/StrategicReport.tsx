
import React from 'react';
import { CANCELLATION_CAUSES, SWOT_ANALYSIS, STRATEGIC_HIGHLIGHTS } from '../constants';

const StrategicReport: React.FC = () => {
  return (
    <div className="space-y-16 animate-fadeIn pb-10">
      {/* Executive Summary */}
      <section className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 border-l-[12px] border-l-brand-vibrant relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-deep/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <h3 className="text-sm font-black text-brand-deep uppercase tracking-[0.3em] mb-8 flex items-center gap-3 relative z-10">
          <i className="fa-solid fa-file-invoice text-brand-vibrant text-2xl"></i>
          Sumário Executivo
        </h3>
        <div className="text-slate-600 text-xl leading-relaxed space-y-8 relative z-10">
          <p className="font-medium">
            O ano de 2025 consolidou a parceria <strong className="text-brand-deep font-black">METARH & Libbs</strong> como uma operação de alta maturidade. Com <strong className="text-brand-deep font-black">74 vagas trabalhadas</strong> e uma taxa de conversão superior a <strong className="text-brand-vibrant font-black">71%</strong>, os resultados demonstram um profundo alinhamento cultural e técnico entre as equipes.
          </p>
          <p className="text-lg">
            Embora o SLA médio geral de <strong className="text-brand-deep font-black">5,9 dias</strong> esteja dentro das expectativas agressivas de mercado para a entrega da primeira shortlist, as vagas de alta senioridade e posições técnicas críticas continuam sendo o foco de refinamento estratégico para os próximos ciclos.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-brand-deep/10">
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-black uppercase tracking-widest mb-2">Métrica Chave</span>
              <span className="text-4xl font-black text-brand-vibrant tracking-tighter">71.62% Conversão</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-black uppercase tracking-widest mb-2">Eficiência Operacional</span>
              <span className="text-4xl font-black text-accent-soft tracking-tighter">5.9d SLA Médio</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-black uppercase tracking-widest mb-2">Impacto no Negócio</span>
              <span className="text-4xl font-black text-brand-deep tracking-tighter">53 Contratações</span>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Highlights */}
      <section>
        <h3 className="text-2xl font-black text-brand-deep uppercase tracking-tight mb-10 px-1 flex items-center gap-4">
          <span className="w-3 h-12 bg-brand-vibrant rounded-full"></span>
          Pilares Estratégicos da Entrega
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {STRATEGIC_HIGHLIGHTS.map((highlight, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:border-brand-vibrant/30 transition-all group hover:shadow-2xl hover:shadow-brand-deep/5">
              <div className="w-16 h-16 rounded-2xl bg-brand-deep/5 text-brand-vibrant flex items-center justify-center mb-8 group-hover:bg-brand-vibrant group-hover:text-white transition-all duration-500 shadow-inner">
                <i className={`fa-solid ${highlight.icon} text-2xl`}></i>
              </div>
              <h4 className="text-xl font-black text-brand-deep mb-4 tracking-tight">{highlight.title}</h4>
              <p className="text-base text-slate-500 leading-relaxed font-medium">{highlight.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SWOT & Cancellations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
           <h3 className="text-2xl font-black text-brand-deep uppercase tracking-tight px-1 flex items-center gap-4">
            <span className="w-3 h-12 bg-accent-soft rounded-full"></span>
            Matriz SWOT da Operação
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SWOT_ANALYSIS.map((swot, idx) => {
              const themes = {
                strength: { bg: 'bg-brand-deep/5', text: 'text-brand-deep', border: 'border-brand-deep/10', icon: 'fa-circle-check', label: 'Interno' },
                weakness: { bg: 'bg-accent-neon/5', text: 'text-accent-neon', border: 'border-accent-neon/10', icon: 'fa-circle-xmark', label: 'Interno' },
                opportunity: { bg: 'bg-accent-lilac/5', text: 'text-accent-lilac', border: 'border-accent-lilac/10', icon: 'fa-lightbulb', label: 'Externo' },
                threat: { bg: 'bg-accent-yellow/10', text: 'text-brand-deep', border: 'border-accent-yellow/20', icon: 'fa-triangle-exclamation', label: 'Externo' },
              };
              const theme = themes[swot.type];
              return (
                <div key={idx} className={`${theme.bg} ${theme.border} border p-10 rounded-[2.5rem] relative overflow-hidden group hover:shadow-xl transition-all duration-500`}>
                  <div className="flex items-center justify-between mb-8">
                    <div className={`flex items-center gap-4 ${theme.text}`}>
                      <i className={`fa-solid ${theme.icon} text-xl`}></i>
                      <h4 className="font-black text-base uppercase tracking-[0.2em]">{swot.label}</h4>
                    </div>
                  </div>
                  <ul className="space-y-5 relative z-10">
                    {swot.items.map((item, sIdx) => (
                      <li key={sIdx} className="text-base font-bold text-slate-600 flex items-start gap-4 leading-relaxed">
                        <span className={`mt-2 w-2 h-2 rounded-full ${theme.text} flex-shrink-0 bg-current`}></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-brand-deep p-12 rounded-[3rem] text-white h-full relative overflow-hidden shadow-2xl border border-brand-medium">
            <h3 className="text-sm font-black mb-10 flex items-center gap-3 uppercase tracking-[0.3em]">
              <i className="fa-solid fa-ban text-accent-neon text-xl"></i>
              Cancelamentos
            </h3>
            <div className="mb-10">
              <span className="text-7xl font-black text-accent-green tracking-tighter">18.9%</span>
              <p className="text-xs text-accent-soft uppercase tracking-widest font-black mt-3">Taxa média anual</p>
            </div>
            
            <p className="text-base text-slate-300 mb-12 leading-relaxed font-bold">
              Os cancelamentos impactam a produtividade. A causa raiz reside em mudanças internas do cliente pós-briefing.
            </p>

            <div className="space-y-5">
              <h4 className="text-[11px] font-black text-accent-soft uppercase tracking-[0.2em] mb-6">Causas Principais</h4>
              {CANCELLATION_CAUSES.map((cause, idx) => (
                <div key={idx} className="flex gap-5 items-start p-6 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
                  <i className="fa-solid fa-chevron-right text-accent-green mt-1 text-sm"></i>
                  <span className="text-sm text-white font-bold leading-snug">{cause}</span>
                </div>
              ))}
            </div>
            <i className="fa-solid fa-circle-nodes absolute -bottom-16 -right-16 text-white/5 text-[280px] pointer-events-none"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategicReport;
