// Mock gas price data service
export const chains = {
  ethereum: { id: 1, name: 'Ethereum', symbol: 'ETH' },
  polygon: { id: 137, name: 'Polygon', symbol: 'MATIC' },
  arbitrum: { id: 42161, name: 'Arbitrum', symbol: 'ETH' },
  optimism: { id: 10, name: 'Optimism', symbol: 'ETH' },
  base: { id: 8453, name: 'Base', symbol: 'ETH' },
};

// Generate realistic mock gas price data
const generateGasPrice = (base, variance = 5) => {
  const random = Math.random() * variance * 2 - variance;
  return Math.max(1, Math.round(base + random));
};

const generateHistoricalData = (basePrice, hours = 24) => {
  const data = [];
  const now = new Date();
  
  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      timestamp: time.toISOString(),
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      low: generateGasPrice(basePrice - 10, 8),
      average: generateGasPrice(basePrice, 10),
      high: generateGasPrice(basePrice + 15, 12),
      median: generateGasPrice(basePrice + 2, 8),
    });
  }
  
  return data;
};

export const fetchGasPrices = async (chainId) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const basePrices = {
    1: 25,     // Ethereum
    137: 45,   // Polygon
    42161: 1,  // Arbitrum
    10: 2,     // Optimism
    8453: 1,   // Base
  };
  
  const basePrice = basePrices[chainId] || 25;
  
  return {
    chainId,
    timestamp: new Date().toISOString(),
    low: generateGasPrice(basePrice - 8),
    average: generateGasPrice(basePrice),
    high: generateGasPrice(basePrice + 12),
    median: generateGasPrice(basePrice + 1),
    estimated_base_fee: generateGasPrice(basePrice - 3),
    priority_fee_high: generateGasPrice(3),
    priority_fee_low: generateGasPrice(1),
  };
};

export const fetchHistoricalGasPrices = async (chainId, period = '24h') => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const basePrices = {
    1: 25,
    137: 45,
    42161: 1,
    10: 2,
    8453: 1,
  };
  
  const basePrice = basePrices[chainId] || 25;
  const hours = period === '24h' ? 24 : period === '7d' ? 168 : 720;
  
  return generateHistoricalData(basePrice, hours);
};

export const getCryptoPrice = async (symbol) => {
  await new Promise(resolve => setTimeout(resolve, 200));
  
  const prices = {
    ETH: 2340,
    MATIC: 0.85,
  };
  
  return prices[symbol] || 2340;
};