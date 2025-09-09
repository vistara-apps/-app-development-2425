import React from 'react';
import { TrendingUp, TrendingDown, Clock } from 'lucide-react';

const GasPriceDisplay = ({ gasData, cryptoPrice, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-dark-surface rounded-app-lg p-6 h-32">
            <div className="h-4 bg-gray-700 rounded w-3/4 mb-3"></div>
            <div className="h-8 bg-gray-700 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!gasData) return null;

  const formatUSD = (gwei) => {
    const ethCost = (gwei * 21000 * 1e-9) * cryptoPrice;
    return ethCost.toFixed(2);
  };

  const getPriorityLevel = (price) => {
    if (price <= gasData.low) return { label: 'Low', color: 'text-green-400', icon: TrendingDown };
    if (price <= gasData.average) return { label: 'Medium', color: 'text-yellow-400', icon: Clock };
    return { label: 'High', color: 'text-red-400', icon: TrendingUp };
  };

  const cards = [
    {
      title: 'Slow (Low Priority)',
      gwei: gasData.low,
      time: '> 2 min',
      priority: getPriorityLevel(gasData.low),
      gradient: 'from-green-500/20 to-emerald-500/20',
    },
    {
      title: 'Standard',
      gwei: gasData.average,
      time: '~ 1 min',
      priority: getPriorityLevel(gasData.average),
      gradient: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      title: 'Fast',
      gwei: gasData.high,
      time: '< 30 sec',
      priority: getPriorityLevel(gasData.high),
      gradient: 'from-purple-500/20 to-pink-500/20',
    },
    {
      title: 'Recommended',
      gwei: gasData.median,
      time: '~ 45 sec',
      priority: getPriorityLevel(gasData.median),
      gradient: 'from-orange-500/20 to-red-500/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const IconComponent = card.priority.icon;
        return (
          <div
            key={index}
            className={`bg-gradient-to-br ${card.gradient} backdrop-blur-sm border border-gray-700 rounded-app-lg p-6 hover:scale-[1.02] transition-all duration-250 animate-fade-in`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-dark-text-secondary">{card.title}</h3>
              <IconComponent className={`w-4 h-4 ${card.priority.color}`} />
            </div>
            
            <div className="mb-2">
              <span className="text-2xl font-bold text-dark-text">{card.gwei}</span>
              <span className="text-sm text-dark-text-secondary ml-1">gwei</span>
            </div>
            
            <div className="text-xs text-dark-text-secondary mb-1">
              ~${formatUSD(card.gwei)} USD
            </div>
            
            <div className={`text-xs font-medium ${card.priority.color}`}>
              {card.time} • {card.priority.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default GasPriceDisplay;