import React from 'react';

const PeriodSelector = ({ selectedPeriod, onPeriodSelect }) => {
  const periods = [
    { key: '24h', label: '24H' },
    { key: '7d', label: '7D' },
    { key: '30d', label: '30D' },
  ];

  return (
    <div className="flex bg-dark-surface rounded-app-md p-1 border border-gray-700">
      {periods.map((period) => (
        <button
          key={period.key}
          onClick={() => onPeriodSelect(period.key)}
          className={`px-4 py-2 text-sm font-medium rounded-app-sm transition-all duration-150 ${
            selectedPeriod === period.key
              ? 'bg-purple-accent text-white shadow-sm'
              : 'text-dark-text-secondary hover:text-dark-text'
          }`}
        >
          {period.label}
        </button>
      ))}
    </div>
  );
};

export default PeriodSelector;