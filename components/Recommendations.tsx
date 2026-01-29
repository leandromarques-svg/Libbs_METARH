
import React from 'react';
import { RECOMMENDATIONS, CANCELLATION_CAUSES, SWOT_ANALYSIS, STRATEGIC_HIGHLIGHTS } from '../constants';

const Recommendations: React.FC = () => {
  return (
    <div className="space-y-12 animate-fadeIn pb-10">
      {/* Executive Summary */}
      <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 border-l-[6px] border-l-brand-vibrant">
        <h3 className="text-sm font-black text-brand-deep uppercase tracking-widest mb-6 flex items-center gap-2">
          <i className="fa-solid fa-file-invoice text-brand-vibrant"></i>
          Sumário Executivo
        </h3>
        <div className="text-slate-600 text-sm leading-relaxed space-y-4">
          <p>
            O ano de 2025 consolidou a parceria <strong className="text-brand-deep">METARH & Libbs</strong> como uma operação de alta maturidade. Com <strong className="text-brand-deep">74 vagas trabalhadas</strong> e uma taxa de conversão superior a <strong className="text-brand-deep">71%</strong>, os resultados demonstram um profundo alinhamento cultural e técnico.
          </p>
          <p>
            Embora o SLA médio geral de <strong className="text-brand-deep">5,9 dias</strong> esteja dentro das expectativas de mercado para a primeira shortlist, as vagas de alta senioridade demandam uma atenção estratégica devido à escassez de talentos e necessidade de hunting especializado.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-brand-deep/10">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Métrica Chave</span>
              <span className="text-2xl font-black text-brand-vibrant tracking-tighter">71.62% Conversão</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Eficiência</span>
              <span className="text-2xl font-black text-accent-soft tracking-tighter">5.9d SLA Médio</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Retenção Processual</span>
              <span className="text-2xl font-black text-brand-deep tracking-tighter">53 Fechamentos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Highlights */}
      <section>
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 px-1 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-vibrant"></span>
          Pilares Estratégicos da Entrega
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STRATEGIC_HIGHLIGHTS.map((highlight, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-brand-vibrant/30 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-brand-deep/5 text-brand-vibrant flex items-center justify-center mb-4 group-hover:bg-brand-vibrant group-hover:text-white transition-colors">
                <i className={`fa-solid ${highlight.icon} text-lg`}></i>
              </div>
              <h4 className="font-black text-brand-deep mb-2 tracking-tight">{highlight.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">{highlight.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SWOT Analysis */}
      <section>
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 px-1 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent-soft"></span>
          Matriz SWOT da Operação
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SWOT_ANALYSIS.map((swot, idx) => {
            const themes = {
              strength: { bg: 'bg-brand-deep/5', text: 'text-brand-deep', border: 'border-brand-deep/10', icon: 'fa-circle-check', label: 'Interno' },
              weakness: { bg: 'bg-accent-neon/5', text: 'text-accent-neon', border: 'border-accent-neon/10', icon: 'fa-circle-xmark', label: 'Interno' },
              opportunity: { bg: 'bg-accent-lilac/5', text: 'text-accent-lilac', border: 'border-accent-lilac/10', icon: 'fa-lightbulb', label: 'Externo' },
              threat: { bg: 'bg-accent-yellow/10', text: 'text-brand-deep', border: 'border-accent-yellow/20', icon: 'fa-triangle-exclamation', label: 'Externo' },
            };
            const theme = themes[swot.type];
            return (
              <div key={idx} className={`${theme.bg} ${theme.border} border p-6 rounded-3xl relative overflow-hidden group hover:shadow-lg transition-all`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`flex items-center gap-2 ${theme.text}`}>
                    <i className={`fa-solid ${theme.icon} text-sm`}></i>
                    <h4 className="font-black text-[10px] uppercase tracking-widest">{swot.label}</h4>
                  </div>
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase border ${theme.text} ${theme.border}`}>{theme.label}</span>
                </div>
                <ul className="space-y-3 relative z-10">
                  {swot.items.map((item, sIdx) => (
                    <li key={sIdx} className="text-xs font-bold text-slate-600 flex items-start gap-2 leading-relaxed">
                      <span className={`mt-1.5 w-1 h-1 rounded-full ${theme.text} flex-shrink-0 bg-current`}></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cancellation Deep Dive */}
        <div className="lg:col-span-1">
          <div className="bg-brand-deep p-8 rounded-3xl text-white h-full relative overflow-hidden shadow-2xl border border-brand-medium">
            <h3 className="text-sm font-black mb-6 flex items-center gap-2 uppercase tracking-widest">
              <i className="fa-solid fa-ban text-accent-neon"></i>
              Cancelamentos
            </h3>
            <div className="mb-6">
              <span className="text-5xl font-black text-accent-green tracking-tighter">18.9%</span>
              <p className="text-[10px] text-accent-soft uppercase tracking-widest font-bold mt-1">Taxa média anual</p>
            </div>
            
            <p className="text-xs text-slate-300 mb-8 leading-relaxed font-medium">
              Os cancelamentos impactam diretamente a produtividade. Identificamos que a causa raiz reside em mudanças internas do cliente pós-briefing.
            </p>

            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-accent-soft uppercase tracking-widest mb-3">Causas Identificadas</h4>
              {CANCELLATION_CAUSES.map((cause, idx) => (
                <div key={idx} className="flex gap-3 items-start p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <i className="fa-solid fa-arrow-right text-accent-green mt-1 text-[10px]"></i>
                  <span className="text-[11px] text-white font-bold leading-snug">{cause}</span>
                </div>
              ))}
            </div>
            <i className="fa-solid fa-circle-nodes absolute -bottom-10 -right-10 text-white/5 text-[200px] pointer-events-none"></i>
          </div>
        </div>

        {/* Strategic Actions */}
        <div className="lg:col-span-2 space-y-8">
          {RECOMMENDATIONS.map((rec, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative group overflow-hidden">
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${rec.category === 'R&S' ? 'bg-brand-vibrant/10 text-brand-vibrant' : 'bg-accent-green/20 text-brand-deep'}`}>
                  <i className={`fa-solid ${rec.category === 'R&S' ? 'fa-people-group' : 'fa-handshake'} text-lg`}></i>
                </div>
                <div>
                  <h3 className="text-sm font-black text-brand-deep uppercase tracking-widest">{rec.title}</h3>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mt-0.5">Plano de Ação METARH</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {rec.points.map((point, pIdx) => (
                  <div key={pIdx} className="group p-5 rounded-2xl border border-slate-50 bg-slate-50/40 hover:bg-white hover:border-brand-vibrant/20 hover:shadow-xl hover:shadow-brand-deep/5 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[10px] font-black text-slate-400 group-hover:text-brand-vibrant group-hover:border-brand-vibrant/50 group-hover:scale-110 transition-all">
                        {pIdx + 1}
                      </span>
                      <p className="text-sm text-slate-600 leading-relaxed font-bold tracking-tight">{point}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Final Vision */}
          <div className="bg-brand-vibrant p-8 rounded-3xl text-white shadow-xl shadow-brand-vibrant/20 flex flex-col md:flex-row items-center gap-8 border border-white/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="flex-1 relative z-10">
              <h3 className="text-xl font-black mb-3 flex items-center gap-2 uppercase tracking-tighter">
                <i className="fa-solid fa-bullseye text-accent-yellow"></i>
                Metas para 2026
              </h3>
              <p className="text-white/90 text-sm leading-relaxed mb-6 font-bold tracking-tight">
                Nosso objetivo é reduzir o SLA de vagas complexas em <strong className="text-accent-green underline">15%</strong> através de <strong className="text-white">Bancos de Talentos Preventivos</strong>.
              </p>
              <div className="flex gap-4">
                <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20">
                  <span className="block text-[10px] uppercase font-black text-white/60 tracking-widest">SLA Alvo</span>
                  <span className="text-lg font-black tracking-tighter text-accent-green">-15% redução</span>
                </div>
                <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/20">
                  <span className="block text-[10px] uppercase font-black text-white/60 tracking-widest">Assertividade</span>
                  <span className="text-lg font-black tracking-tighter">85% Alvo</span>
                </div>
              </div>
            </div>
            <div className="w-32 h-32 flex-shrink-0 bg-brand-deep/20 rounded-full flex items-center justify-center border border-white/20 group relative z-10">
              <i className="fa-solid fa-chart-line text-5xl text-accent-green group-hover:scale-110 transition-transform"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
