
export enum AlertLevel {
  Info = 'INFO',
  Warning = 'WARNING',
  Critical = 'CRITICAL',
}

export interface Alert {
  id: string;
  level: AlertLevel;
  title: string;
  description: string;
  timestamp: string;
}

export interface CulturalPulseDataPoint {
  time: string;
  morale: number;
  productivity: number;
  collaboration: number;
}

export interface GeminiResponse {
  immediateReflexes: string[];
  workflowAdaptations: string[];
  culturalImpact: string;
}

export interface OrgNode {
  id: string;
  label: string;
  cx: number;
  cy: number;
  size: number;
}
