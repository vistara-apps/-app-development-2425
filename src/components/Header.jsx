import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, Bell } from 'lucide-react';

const Header = () => {
  return (
    <header className="w-full bg-dark-bg border-b border-gray-800 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-accent rounded-app-md">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-dark-text">GasWise</h1>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2 text-dark-text-secondary hover:text-dark-text transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;