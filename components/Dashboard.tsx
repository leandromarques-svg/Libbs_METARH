
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, ComposedChart, Line
} from 'recharts';
import { METRICS, SALARY_TIERS } from '../constants';

const PIE_COLORS = ['#9f04d4', '#470082', '#c9f545'];

const Dashboard: React.FC = () => {
  const pieData = [
    { name: 'Fechadas', value: METRICS.closed },
    { name: 'Canceladas', value: METRICS.cancelled },
    { name: 'Em Aberto/Aguardando', value: METRICS.totalWorked - METRICS.closed - METRICS.cancelled }
  ];

  const slaData = [
    { name: 'Dentro do SLA', value: METRICS.withinSlaPercent },
    { name: 'Fora do SLA', value: METRICS.outsideSlaPercent },
  ];

  const barData = SALARY_TIERS.map(tier => ({
    faixa: tier.range,
    'Vagas Totais': tier.total,
    'SLA Médio (Dias)': tier.avgSla,
    'SLA Alvo (Dias)': tier.targetSla,
    'Cands/Vaga': tier.avgCandidates
  }));

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard 
          title="Vagas Trabalhadas" 
          value={METRICS.totalWorked} 
          icon="fa-briefcase" 
          color="deep" 
          subtitle="Total no período 2025"
        />
        <MetricCard 
          title="Taxa de Conversão" 
          value={`${METRICS.conversionRate}%`} 
          icon="fa-chart-line" 
          color="vibrant" 
          subtitle="Aderência ao fechamento"
        />
        <MetricCard 
          title="Taxa de Cancelamento" 
          value={`${METRICS.cancellationRate}%`} 
          icon="fa-ban" 
          color="medium" 
          subtitle="Vagas descontinuadas"
        />
        <MetricCard 
          title="SLA Médio" 
          value={`${METRICS.avgSlaDays} dias`} 
          icon="fa-clock" 
          color="green" 
          subtitle="Envio da 1ª shortlist"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-bold text-brand-deep mb-6 uppercase tracking-wider">Status da Operação</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(71 0 130 / 0.1)' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-bold text-brand-deep mb-6 uppercase tracking-wider">Aderência ao SLA Geral</h3>
          <div className="h-64 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={slaData}
                  cx="50%"
                  cy="50%"
                  startAngle={180}
                  endAngle={0}
                  innerRadius={80}
                  outerRadius={105}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill="#c9f545" />
                  <Cell fill="#f1f5f9" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-10">
              <span className="text-4xl font-black text-brand-deep">{METRICS.withinSlaPercent}%</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Dentro do Prazo</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-bold text-brand-deep mb-8 uppercase tracking-wider">Volumetria vs Performance SLA</h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={barData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="faixa" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 12, fontWeight: 600}} 
                dy={15}
              />
              <YAxis 
                yAxisId="left" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 11}} 
                label={{ value: 'Volumetria de Vagas', angle: -90, position: 'insideLeft', offset: -10, fill: '#64748b', fontSize: 10, fontWeight: 700 }}
              />
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#64748b', fontSize: 11}} 
                label={{ value: 'Dias de SLA', angle: 90, position: 'insideRight', offset: -10, fill: '#64748b', fontSize: 10, fontWeight: 700 }}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(71 0 130 / 0.15)' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: '30px' }} />
              
              <Bar yAxisId="left" name="Vagas Totais" dataKey="Vagas Totais" fill="#6404bc" radius={[6, 6, 0, 0]} barSize={50} />
              
              <Line 
                yAxisId="right" 
                name="SLA Médio Real" 
                type="monotone" 
                dataKey="SLA Médio (Dias)" 
                stroke="#ff27f9" 
                strokeWidth={4} 
                dot={{ r: 7, fill: '#ff27f9', strokeWidth: 2, stroke: '#fff' }} 
                activeDot={{ r: 9 }}
              />
              
              <Line 
                yAxisId="right" 
                name="SLA Alvo (Goal)" 
                type="monotone" 
                dataKey="SLA Alvo (Dias)" 
                stroke="#c9f545" 
                strokeWidth={3} 
                strokeDasharray="8 5"
                dot={{ r: 4, fill: '#fff', stroke: '#c9f545', strokeWidth: 2 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-brand-deep/5">
          <h3 className="text-sm font-bold text-brand-deep uppercase tracking-wider">Detalhamento por Faixa Salarial</h3>
          <span className="text-[10px] bg-accent-green/20 text-brand-deep px-3 py-1.5 rounded-full font-black uppercase tracking-widest">DADOS CONSOLIDADOS</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-widest font-black">
                <th className="px-8 py-5">Faixa Salarial</th>
                <th className="px-8 py-5">Trabalhadas</th>
                <th className="px-8 py-5">Fechadas</th>
                <th className="px-8 py-5">Canceladas</th>
                <th className="px-8 py-5">Aberto</th>
                <th className="px-8 py-5">SLA Real</th>
                <th className="px-8 py-5">SLA Alvo</th>
                <th className="px-8 py-5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SALARY_TIERS.map((tier, idx) => {
                const isWithinSla = tier.avgSla <= tier.targetSla;
                return (
                  <tr key={idx} className="hover:bg-brand-deep/5 transition-colors group">
                    <td className="px-8 py-5 font-bold text-slate-800 text-sm">{tier.range}</td>
                    <td className="px-8 py-5 text-slate-600 text-sm font-medium">{tier.total}</td>
                    <td className="px-8 py-5 text-brand-vibrant font-black text-sm">{tier.closed}</td>
                    <td className="px-8 py-5 text-rose-500 text-sm font-medium">{tier.cancelled}</td>
                    <td className="px-8 py-5 text-accent-soft text-sm font-medium">{tier.waiting}</td>
                    <td className="px-8 py-5 font-black text-brand-deep text-sm">{tier.avgSla}d</td>
                    <td className="px-8 py-5 text-slate-400 text-sm font-bold">{tier.targetSla}d</td>
                    <td className="px-8 py-5 text-center">
                      {isWithinSla ? (
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent-green/20 text-brand-deep text-[10px] font-black uppercase tracking-widest">
                          <i className="fa-solid fa-check text-[8px]"></i> NO ALVO
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent-yellow/30 text-brand-deep text-[10px] font-black uppercase tracking-widest">
                          <i className="fa-solid fa-triangle-exclamation text-[8px]"></i> ACIMA
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ title: string, value: string | number, icon: string, color: string, subtitle: string }> = ({ title, value, icon, color, subtitle }) => {
  const colorClasses: Record<string, string> = {
    deep: 'bg-brand-deep/10 text-brand-deep',
    vibrant: 'bg-brand-vibrant/10 text-brand-vibrant',
    medium: 'bg-brand-medium/10 text-brand-medium',
    green: 'bg-accent-green/10 text-brand-deep',
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-brand-vibrant/30 transition-all group">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${colorClasses[color]} group-hover:scale-110 transition-transform`}>
          <i className={`fa-solid ${icon} text-xl`}></i>
        </div>
        <span className="text-3xl font-black text-brand-deep tracking-tight">{value}</span>
      </div>
      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{title}</h4>
      <p className="text-[10px] text-slate-400 mt-1.5 font-bold opacity-80">{subtitle}</p>
    </div>
  );
};

export default Dashboard;
