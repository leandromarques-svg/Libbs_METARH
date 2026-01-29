
import { GeneralMetrics, SalaryTierData, Recommendation, SwotItem, StrategicHighlight } from './types';

export const METRICS: GeneralMetrics = {
  totalWorked: 74,
  closed: 53,
  cancelled: 14,
  conversionRate: 71.62,
  cancellationRate: 18.91,
  avgSlaDays: 5.9,
  withinSlaPercent: 54,
  outsideSlaPercent: 46
};

export const SALARY_TIERS: SalaryTierData[] = [
  {
    range: 'R$ 1.000 a 4.999',
    total: 22,
    closed: 15,
    cancelled: 1,
    waiting: 6,
    avgSla: 6.3,
    targetSla: 5,
    avgCandidates: 10
  },
  {
    range: 'R$ 5.000 a 7.999',
    total: 31,
    closed: 24,
    cancelled: 6,
    waiting: 1,
    avgSla: 7.36,
    targetSla: 7,
    avgCandidates: 7.63
  },
  {
    range: 'R$ 8.999 ou acima',
    total: 21,
    closed: 14,
    cancelled: 7,
    waiting: 0,
    avgSla: 11.7,
    targetSla: 10,
    avgCandidates: 4.87
  }
];

export const STRATEGIC_HIGHLIGHTS: StrategicHighlight[] = [
  {
    title: 'Consolidação da Operação',
    description: 'Aumento na maturidade do processo seletivo e maior entendimento da cultura Libbs.',
    icon: 'fa-rocket'
  },
  {
    title: 'Especialização em Hunting',
    description: 'Domínio de canais específicos para perfis de alta senioridade e complexidade técnica.',
    icon: 'fa-bullseye'
  },
  {
    title: 'Agilidade Operacional',
    description: 'Manutenção de SLA médio abaixo de 6 dias para a primeira shortlist na maioria das faixas.',
    icon: 'fa-bolt'
  }
];

export const SWOT_ANALYSIS: SwotItem[] = [
  {
    type: 'strength',
    label: 'Forças',
    items: [
      'Domínio do perfil cultural da Libbs',
      'Processo ágil na triagem inicial',
      'Baixa rotatividade do time de R&S dedicado',
      'Qualidade técnica dos candidatos apresentados'
    ]
  },
  {
    type: 'weakness',
    label: 'Fraquezas',
    items: [
      'Dificuldade em vagas de nicho com SLA apertado',
      'Dependência de ferramentas externas para hunting massivo',
      'Gargalos em momentos de pico de volume de vagas'
    ]
  },
  {
    type: 'opportunity',
    label: 'Oportunidades',
    items: [
      'Implementação de Inteligência Artificial para triagem inicial',
      'Refinamento do briefing digital antecipado',
      'Criação de Banco de Talentos preventivo para vagas recorrentes'
    ]
  },
  {
    type: 'threat',
    label: 'Ameaças',
    items: [
      'Aquecimento agressivo do mercado farmacêutico concorrente',
      'Inflação salarial superior à grade atual em cargos técnicos',
      'Escassez de talentos em regiões específicas'
    ]
  }
];

export const RECOMMENDATIONS: Recommendation[] = [
  {
    category: 'R&S',
    title: 'Para o Time de Recrutamento & Seleção (Interno)',
    points: [
      'Gestão mais ativa dos SLAs por tipo de vaga, focando em alertas preventivos.',
      'Sinalização antecipada de riscos de prazo em vagas críticas ou de hunting.',
      'Checkpoints estruturados nos primeiros 3 dias úteis do processo.',
      'Comunicação formal via sistema sempre que a complexidade impactar o prazo.',
      'Aprofundamento técnico prévio sobre as áreas solicitantes da Libbs.'
    ]
  },
  {
    category: 'Client',
    title: 'Para a Libbs Farmacêutica (Gestores)',
    points: [
      'Maior estabilidade de briefing: evitar mudanças de perfil após o início do hunting.',
      'Redução de cancelamentos tardios para otimizar o tempo das equipes.',
      'Alinhamento mais claro entre perfil, senioridade e a faixa salarial praticada.',
      'Feedback mais ágil (ideal 48h) após o envio da primeira shortlist.',
      'Disponibilidade de agenda para entrevistas iniciais.'
    ]
  }
];

export const CANCELLATION_CAUSES = [
  'Mudanças de cenário interno do cliente (Reestruturação)',
  'Reavaliação de estrutura e decisão de não contratação por budget',
  'Ajustes ou redefinições de escopo ao longo do processo (Briefing volátil)',
  'Expectativas desalinhadas entre Perfil x Salário x Mercado'
];
