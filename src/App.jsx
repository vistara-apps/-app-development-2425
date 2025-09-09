import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ChainSelector from './components/ChainSelector';
import GasPriceDisplay from './components/GasPriceDisplay';
import Chart from './components/Chart';
import AlertConfig from './components/AlertConfig';
import PeriodSelector from './components/PeriodSelector';
import { fetchGasPrices, fetchHistoricalGasPrices, getCryptoPrice, chains } from './services/gasApi';
import { RefreshCw } from 'lucide-react';

function App() {
  const [selectedChain, setSelectedChain] = useState('ethereum');
  const [selectedPeriod, setSelectedPeriod] = useState('24h');
  const [gasData, setGasData] = useState(null);
  const [historicalData, setHistoricalData] = useState([]);
  const [cryptoPrice, setCryptoPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  const loadGasData = async (chainKey, showRefreshing = false) => {
    if (showRefreshing) setIsRefreshing(true);
    
    try {
      const chain = chains[chainKey];
      const [gasPrice, historical, price] = await Promise.all([
        fetchGasPrices(chain.id),
        fetchHistoricalGasPrices(chain.id, selectedPeriod),
        getCryptoPrice(chain.symbol)
      ]);
      
      setGasData(gasPrice);
      setHistoricalData(historical);
      setCryptoPrice(price);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('Failed to load gas data:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadGasData(selectedChain);
  }, [selectedChain, selectedPeriod]);

  const handleRefresh = () => {
    loadGasData(selectedChain, true);
  };

  const handleChainSelect = (chainKey) => {
    setSelectedChain(chainKey);
    setIsLoading(true);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <ChainSelector 
            selectedChain={selectedChain} 
            onChainSelect={handleChainSelect}
          />
          
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 bg-dark-surface text-dark-text rounded-app-md border border-gray-700 hover:border-purple-accent transition-all duration-150 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            
            {lastUpdate && (
              <span className="text-xs text-dark-text-secondary">
                Updated {lastUpdate.toLocaleTimeString()}
              </span>
            )}
          </div>
        </div>

        {/* Gas Price Cards */}
        <section>
          <h2 className="text-xl font-bold text-dark-text mb-4">
            Current Gas Prices - {chains[selectedChain]?.name}
          </h2>
          <GasPriceDisplay 
            gasData={gasData} 
            cryptoPrice={cryptoPrice}
            isLoading={isLoading}
          />
        </section>

        {/* Chart Section */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-dark-text mb-2 sm:mb-0">Historical Trends</h2>
            <PeriodSelector 
              selectedPeriod={selectedPeriod}
              onPeriodSelect={setSelectedPeriod}
            />
          </div>
          <Chart data={historicalData} period={selectedPeriod} />
        </section>

        {/* Alerts Section */}
        <section>
          <AlertConfig 
            selectedChain={selectedChain}
            currentGasPrice={gasData}
          />
        </section>

        {/* Strategy Tips */}
        <section className="bg-dark-surface rounded-app-lg p-6 border border-gray-700">
          <h3 className="text-lg font-bold text-dark-text mb-4">💡 Transaction Strategy Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-medium text-dark-text">When to Transact:</h4>
              <ul className="text-dark-text-secondary space-y-1">
                <li>• Weekends typically have lower gas fees</li>
                <li>• Early morning (UTC) often cheaper</li>
                <li>• Avoid major DeFi events and NFT drops</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-dark-text">Gas Price Guide:</h4>
              <ul className="text-dark-text-secondary space-y-1">
                <li>• Low: Non-urgent transactions</li>
                <li>• Standard: Regular DeFi interactions</li>
                <li>• Fast: Time-sensitive trades</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;