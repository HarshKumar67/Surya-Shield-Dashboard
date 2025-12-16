export interface LiveMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: number; // percentage change
  optimal: boolean;
}

export interface ThermalDataPoint {
  time: string;
  solarInput: number;
  indoorTemp: number;
  outdoorTemp: number;
  pcmStorage: number;
}

export interface SavingsData {
  day: string;
  amount: number; // in Rupees
}

export interface MonthlyData {
  month: string;
  kwh: number;
}

export interface MaintenanceStatus {
  pcmMeltPercentage: number;
  cycleCount: number;
  glassHealth: 'Good' | 'Warning' | 'Attention';
  lastServiceDate: string;
}