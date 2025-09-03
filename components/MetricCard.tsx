
import React from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  trend: string;
  trendDirection?: 'up' | 'down';
}

const ArrowUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
    </svg>
);

const ArrowDownIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);


const MetricCard: React.FC<MetricCardProps> = ({ title, value, trend, trendDirection = 'up' }) => {
  const isUp = trendDirection === 'up';
  const trendColor = isUp ? 'text-green-400' : 'text-red-400';
  
  return (
    <div className="p-4 bg-brand-surface border border-blue-800/30 rounded-lg backdrop-blur-sm transform transition-all duration-300 hover:scale-105 hover:border-brand-primary/50">
      <h4 className="text-sm text-slate-400 font-medium">{title}</h4>
      <p className="text-3xl font-bold text-white mt-1">{value}</p>
      <div className={`flex items-center text-sm mt-2 ${trendColor}`}>
        {isUp ? <ArrowUpIcon /> : <ArrowDownIcon />}
        <span className="ml-1">{trend}</span>
      </div>
    </div>
  );
};

export default MetricCard;
