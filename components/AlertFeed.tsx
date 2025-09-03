
import React from 'react';
import type { Alert } from '../types';
import { AlertLevel } from '../types';

interface AlertFeedProps {
  alerts: Alert[];
}

const alertStyles = {
  [AlertLevel.Info]: {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    borderColor: 'border-blue-500/50',
  },
  [AlertLevel.Warning]: {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    borderColor: 'border-yellow-500/50',
  },
  [AlertLevel.Critical]: {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    borderColor: 'border-red-500/50',
  },
};

const AlertItem: React.FC<{ alert: Alert }> = ({ alert }) => {
  const styles = alertStyles[alert.level];
  return (
    <div className={`flex items-start p-3 border-l-4 ${styles.borderColor} bg-slate-800/50 rounded-r-md`}>
      <div className="flex-shrink-0">{styles.icon}</div>
      <div className="ml-3">
        <p className="text-sm font-bold text-slate-100">{alert.title}</p>
        <p className="text-sm text-slate-400 mt-1">{alert.description}</p>
        <p className="text-xs text-slate-500 mt-1">{alert.timestamp}</p>
      </div>
    </div>
  );
};


const AlertFeed: React.FC<AlertFeedProps> = ({ alerts }) => {
  return (
    <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
      {alerts.map((alert) => (
        <AlertItem key={alert.id} alert={alert} />
      ))}
    </div>
  );
};

export default AlertFeed;
