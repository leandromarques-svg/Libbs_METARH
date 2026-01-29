
export interface SalaryTierData {
  range: string;
  total: number;
  closed: number;
  cancelled: number;
  waiting: number;
  avgSla: number;
  targetSla: number;
  avgCandidates: number;
}

export interface GeneralMetrics {
  totalWorked: number;
  closed: number;
  cancelled: number;
  conversionRate: number;
  cancellationRate: number;
  avgSlaDays: number;
  withinSlaPercent: number;
  outsideSlaPercent: number;
}

export interface Recommendation {
  category: 'R&S' | 'Client';
  title: string;
  points: string[];
}

export interface SwotItem {
  type: 'strength' | 'weakness' | 'opportunity' | 'threat';
  label: string;
  items: string[];
}

export interface StrategicHighlight {
  title: string;
  description: string;
  icon: string;
}
