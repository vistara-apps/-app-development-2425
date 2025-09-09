import React, { useState } from 'react';
import { Bell, BellOff, Wallet } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const AlertConfig = ({ selectedChain, currentGasPrice }) => {
  const [alertEnabled, setAlertEnabled] = useState(false);
  const [threshold, setThreshold] = useState(20);
  const [isPaid, setIsPaid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    if (isPaid) return;
    
    setIsLoading(true);
    try {
      await createSession();
      setIsPaid(true);
      setAlertEnabled(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleAlert = () => {
    if (!isPaid) {
      handlePayment();
    } else {
      setAlertEnabled(!alertEnabled);
    }
  };

  return (
    <div className="bg-dark-surface rounded-app-lg p-6 border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-dark-text">Gas Price Alerts</h3>
        {isPaid && (
          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
            Premium
          </span>
        )}
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-app-md">
          <div className="flex items-center gap-3">
            {alertEnabled ? (
              <Bell className="w-5 h-5 text-purple-accent" />
            ) : (
              <BellOff className="w-5 h-5 text-gray-500" />
            )}
            <div>
              <p className="text-dark-text font-medium">Price Alert</p>
              <p className="text-sm text-dark-text-secondary">
                Get notified when gas drops below {threshold} gwei
              </p>
            </div>
          </div>
          
          <button
            onClick={handleToggleAlert}
            disabled={isLoading}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
              alertEnabled ? 'bg-purple-accent' : 'bg-gray-600'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                alertEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {!isPaid && (
          <div className="p-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-app-md border border-purple-500/30">
            <div className="flex items-center gap-3 mb-3">
              <Wallet className="w-5 h-5 text-purple-accent" />
              <span className="text-dark-text font-medium">Premium Feature</span>
            </div>
            <p className="text-sm text-dark-text-secondary mb-3">
              Enable gas price alerts for just $0.001. Get notified when prices drop below your threshold.
            </p>
            <button
              onClick={handlePayment}
              disabled={isLoading}
              className="w-full bg-purple-accent hover:bg-purple-600 text-white font-medium py-2 px-4 rounded-app-md transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processing...' : 'Unlock Alerts - $0.001'}
            </button>
          </div>
        )}

        {isPaid && (
          <div className="space-y-3">
            <label className="block text-sm font-medium text-dark-text">
              Alert Threshold: {threshold} gwei
            </label>
            <input
              type="range"
              min="1"
              max="100"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #8B5CF6 0%, #8B5CF6 ${threshold}%, #374151 ${threshold}%, #374151 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-dark-text-secondary">
              <span>1 gwei</span>
              <span>100 gwei</span>
            </div>
            
            {currentGasPrice && currentGasPrice.average < threshold && alertEnabled && (
              <div className="p-3 bg-green-500/20 text-green-400 rounded-app-md text-sm">
                🎉 Great time to transact! Current average gas is {currentGasPrice.average} gwei
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertConfig;