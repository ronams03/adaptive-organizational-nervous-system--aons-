
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CULTURAL_PULSE_DATA } from '../constants';

const CulturalPulseChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <LineChart
          data={CULTURAL_PULSE_DATA}
          margin={{
            top: 5, right: 30, left: -10, bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 246, 255, 0.1)" />
          <XAxis dataKey="time" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" domain={[60, 100]} />
          <Tooltip 
            contentStyle={{ 
                backgroundColor: 'rgba(10, 10, 26, 0.8)', 
                borderColor: '#8A2BE2',
                color: '#e2e8f0'
            }} 
          />
          <Legend wrapperStyle={{ color: '#e2e8f0' }} />
          <Line type="monotone" dataKey="morale" stroke="#00f6ff" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
          <Line type="monotone" dataKey="productivity" stroke="#8A2BE2" strokeWidth={2} />
          <Line type="monotone" dataKey="collaboration" stroke="#34d399" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CulturalPulseChart;
