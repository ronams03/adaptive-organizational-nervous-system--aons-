
import type { Alert, CulturalPulseDataPoint, OrgNode } from './types';
import { AlertLevel } from './types';

export const INITIAL_ALERTS: Alert[] = [
  {
    id: '1',
    level: AlertLevel.Info,
    title: 'Innovation Spike Detected',
    description: 'R&D and Marketing teams show a 40% increase in cross-functional collaboration.',
    timestamp: '2m ago',
  },
  {
    id: '2',
    level: AlertLevel.Warning,
    title: 'Potential Burnout Risk',
    description: 'Sentiment analysis indicates high stress levels in the Engineering department.',
    timestamp: '15m ago',
  },
  {
    id: '3',
    level: AlertLevel.Critical,
    title: 'Supply Chain Anomaly',
    description: 'Predictive models flag a 75% probability of disruption in the APAC supply chain.',
    timestamp: '32m ago',
  },
];

export const CULTURAL_PULSE_DATA: CulturalPulseDataPoint[] = [
  { time: '12:00', morale: 82, productivity: 90, collaboration: 75 },
  { time: '13:00', morale: 85, productivity: 92, collaboration: 80 },
  { time: '14:00', morale: 83, productivity: 88, collaboration: 78 },
  { time: '15:00', morale: 79, productivity: 85, collaboration: 72 },
  { time: '16:00', morale: 81, productivity: 89, collaboration: 76 },
  { time: '17:00', morale: 84, productivity: 91, collaboration: 81 },
  { time: '18:00', morale: 86, productivity: 94, collaboration: 85 },
];

export const ORG_NODES: OrgNode[] = [
    { id: 'core', label: 'AONS Core', cx: 50, cy: 50, size: 12 },
    { id: 'rnd', label: 'R&D', cx: 20, cy: 30, size: 8 },
    { id: 'mktg', label: 'Marketing', cx: 35, cy: 75, size: 8 },
    { id: 'sales', label: 'Sales', cx: 65, cy: 75, size: 8 },
    { id: 'eng', label: 'Engineering', cx: 80, cy: 30, size: 8 },
    { id: 'hr', label: 'HR', cx: 50, cy: 15, size: 7 },
    { id: 'ops', label: 'Operations', cx: 70, cy: 55, size: 7 },
];

export const ORG_LINKS = [
    { source: 'core', target: 'rnd' },
    { source: 'core', target: 'mktg' },
    { source: 'core', target: 'sales' },
    { source: 'core', target: 'eng' },
    { source: 'core', target: 'hr' },
    { source: 'core', target: 'ops' },
    { source: 'rnd', target: 'eng' },
    { source: 'rnd', target: 'mktg' },
    { source: 'mktg', target: 'sales' },
    { source: 'eng', target: 'ops' },
];
