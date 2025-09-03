
import React from 'react';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-bg bg-gradient-to-br from-[#0a0a1a] via-[#0b001a] to-[#1a0a1a] text-slate-200 font-sans">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      <div className="relative isolate min-h-screen">
        <main className="container mx-auto p-4 md:p-8">
          <Dashboard />
        </main>
      </div>
    </div>
  );
};

export default App;
