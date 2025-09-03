import React from 'react';
import type { GeminiResponse } from '../types';

interface AonsResponsePanelProps {
    response: GeminiResponse | null;
    isLoading: boolean;
    error: string | null;
}

const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
    </div>
);

// Fix: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const Section: React.FC<{ title: string; children: React.ReactNode; icon: React.ReactElement }> = ({ title, children, icon }) => (
    <div>
        <h4 className="text-lg font-semibold text-brand-secondary flex items-center mb-2">
            {icon}
            <span className="ml-2">{title}</span>
        </h4>
        <div className="pl-8 text-slate-300">
            {children}
        </div>
    </div>
);

const ReflexIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);
const WorkflowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
    </svg>
);
const CultureIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
);

const AonsResponsePanel: React.FC<AonsResponsePanelProps> = ({ response, isLoading, error }) => {
    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (error) {
        return <div className="mt-6 p-4 bg-red-900/50 border border-red-500/50 text-red-300 rounded-md">{error}</div>;
    }

    if (!response) {
        return null;
    }

    return (
        <div className="mt-6 p-6 border-t border-brand-secondary/30 space-y-6">
            <Section title="Immediate Reflexes" icon={<ReflexIcon />}>
                <ul className="list-disc list-inside space-y-2">
                    {response.immediateReflexes.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </Section>
            <Section title="Workflow Adaptations" icon={<WorkflowIcon />}>
                <ul className="list-disc list-inside space-y-2">
                    {response.workflowAdaptations.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            </Section>
            <Section title="Predicted Cultural Impact" icon={<CultureIcon />}>
                <p>{response.culturalImpact}</p>
            </Section>
        </div>
    );
};

export default AonsResponsePanel;