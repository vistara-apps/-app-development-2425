import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dark-surface border border-gray-700 rounded-app-md p-3 shadow-dark-card">
        <p className="text-dark-text-secondary text-xs mb-1">{label}</p>
        {payload.map((entry) => (
          <p key={entry.dataKey} className="text-dark-text text-sm font-medium">
            <span style={{ color: entry.color }}>{entry.name}: </span>
            {entry.value} gwei
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Chart = ({ data, period }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-dark-surface rounded-app-lg p-6 h-80 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-accent mx-auto mb-3"></div>
          <p className="text-dark-text-secondary">Loading chart data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-surface rounded-app-lg p-6 border border-gray-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-dark-text mb-2 sm:mb-0">Gas Price Trends</h3>
        <div className="text-sm text-dark-text-secondary">
          Last {period === '24h' ? '24 hours' : period === '7d' ? '7 days' : '30 days'}
        </div>
      </div>
      
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="time" 
              stroke="#9CA3AF"
              fontSize={12}
              tick={{ fill: '#9CA3AF' }}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
              tick={{ fill: '#9CA3AF' }}
              label={{ value: 'Gas Price (gwei)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#9CA3AF' } }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="low" 
              stroke="#10B981" 
              strokeWidth={2}
              name="Low"
              dot={false}
              activeDot={{ r: 4, stroke: '#10B981', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="average" 
              stroke="#3B82F6" 
              strokeWidth={2}
              name="Average"
              dot={false}
              activeDot={{ r: 4, stroke: '#3B82F6', strokeWidth: 2 }}
            />
            <Line 
              type="monotone" 
              dataKey="high" 
              stroke="#EF4444" 
              strokeWidth={2}
              name="High"
              dot={false}
              activeDot={{ r: 4, stroke: '#EF4444', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Chart;