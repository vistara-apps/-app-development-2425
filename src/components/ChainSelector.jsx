import React from 'react';
import { ChevronDown } from 'lucide-react';
import { chains } from '../services/gasApi';

const ChainSelector = ({ selectedChain, onChainSelect }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full sm:w-48 px-4 py-3 bg-dark-surface text-dark-text rounded-app-md border border-gray-700 hover:border-purple-accent transition-all duration-150"
      >
        <span className="font-medium">{chains[selectedChain]?.name || 'Select Chain'}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-dark-surface border border-gray-700 rounded-app-md shadow-dark-card z-50 overflow-hidden animate-slide-up">
          {Object.entries(chains).map(([key, chain]) => (
            <button
              key={key}
              onClick={() => {
                onChainSelect(key);
                setIsOpen(false);
              }}
              className="w-full px-4 py-3 text-left text-dark-text hover:bg-gray-700 transition-colors duration-150 border-b border-gray-700 last:border-b-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{chain.name}</span>
                <span className="text-sm text-dark-text-secondary">{chain.symbol}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ChainSelector;