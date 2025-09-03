
import React, { useState, useCallback } from 'react';
import Header from './Header';
import MetricCard from './MetricCard';
import CulturalPulseChart from './CulturalPulseChart';
import AlertFeed from './AlertFeed';
import OrgNetwork from './OrgNetwork';
import AonsResponsePanel from './AonsResponsePanel';
import { generateAONSResponse } from '../services/geminiService';
import type { GeminiResponse } from '../types';
import { INITIAL_ALERTS } from '../constants';

const BrainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477a2 2 0 00-1.022.547m-4-11a2 2 0 00-1.806-.547l-2.387.477a6 6 0 00-3.86-.517l-.318-.158a6 6 0 01-3.86-.517L2.95 3.79a2 2 0 00-1.806-.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l2.387-.477a2 2 0 001.022-.547M4.5 9.5a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0zm15 0a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0z" />
    </svg>
);


const Dashboard: React.FC = () => {
    const [scenario, setScenario] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [aonsResponse, setAonsResponse] = useState<GeminiResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleScenarioSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!scenario.trim()) return;

        setIsLoading(true);
        setError(null);
        setAonsResponse(null);

        try {
            const response = await generateAONSResponse(scenario);
            if (response) {
                setAonsResponse(response);
            } else {
                setError('Failed to get a response from AONS. Please try again.');
            }
        } catch (err) {
            setError('An unexpected error occurred.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [scenario]);

  return (
    <div className="space-y-6">
      <Header />
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <MetricCard title="Cultural Morale" value="86%" trend="+2.1%" />
        <MetricCard title="Innovation Velocity" value="1.8x" trend="+0.2x" />
        <MetricCard title="Operational Efficiency" value="94%" trend="-0.5%" trendDirection="down" />
        <MetricCard title="System Integrity" value="99.8%" trend="+0.1%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
            <div className="p-4 bg-brand-surface border border-blue-800/30 rounded-lg backdrop-blur-sm">
                <h3 className="text-xl font-bold text-brand-primary mb-4">Organizational Network</h3>
                <OrgNetwork />
            </div>
             <div className="p-4 bg-brand-surface border border-blue-800/30 rounded-lg backdrop-blur-sm">
                <h3 className="text-xl font-bold text-brand-primary mb-4">Real-time Cultural Pulse (EKG)</h3>
                <CulturalPulseChart />
            </div>
        </div>
        <div className="lg:col-span-1 space-y-6">
             <div className="p-4 bg-brand-surface border border-blue-800/30 rounded-lg backdrop-blur-sm h-full">
                <h3 className="text-xl font-bold text-brand-primary mb-4">Alerts & Reflexes</h3>
                <AlertFeed alerts={INITIAL_ALERTS} />
            </div>
        </div>
      </div>
      
       <div className="p-6 bg-brand-surface border border-brand-secondary/50 rounded-lg backdrop-blur-sm shadow-2xl shadow-brand-secondary/10">
            <h3 className="text-2xl font-bold text-brand-primary mb-4 flex items-center">
                <BrainIcon />
                AONS Command Interface
            </h3>
            <p className="text-slate-400 mb-4">Input an organizational scenario to simulate an AONS response. Example: "Sudden market downturn in the EU sector" or "Key competitor launches a new product".</p>
            <form onSubmit={handleScenarioSubmit} className="flex flex-col sm:flex-row gap-4">
                <input
                    type="text"
                    value={scenario}
                    onChange={(e) => setScenario(e.target.value)}
                    placeholder="Describe a scenario..."
                    className="flex-grow bg-slate-900/50 border border-brand-secondary/50 rounded-md px-4 py-2 text-slate-200 focus:ring-2 focus:ring-brand-primary focus:outline-none transition-shadow"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    className="bg-brand-secondary hover:bg-violet-500 text-white font-bold py-2 px-6 rounded-md transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={isLoading}
                >
                    {isLoading ? 'Analyzing...' : 'Engage AONS'}
                </button>
            </form>
            <AonsResponsePanel response={aonsResponse} isLoading={isLoading} error={error} />
        </div>

    </div>
  );
};

export default Dashboard;
