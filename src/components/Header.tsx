import React from 'react';
import { Activity, Zap, TrendingUp, Users } from 'lucide-react';

interface HeaderProps {
  totalTransactions: number;
  totalWallets: number;
  totalVolume: number;
  activeTransactions: number;
}

export const Header: React.FC<HeaderProps> = ({
  totalTransactions,
  totalWallets,
  totalVolume,
  activeTransactions
}) => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-md border-b border-cyan-500/30 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Activity className="text-cyan-400" size={28} />
            <h1 className="text-2xl font-bold text-white">
              Blockchain Visualizer
            </h1>
          </div>
          <div className="h-6 w-px bg-cyan-500/30 mx-2" />
          <div className="text-sm text-cyan-300">
            Real-time Transaction Network
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          {/* Stats */}
          <div className="flex items-center gap-1 text-sm">
            <Users className="text-cyan-400" size={16} />
            <span className="text-gray-300">{totalWallets}</span>
            <span className="text-gray-500">Wallets</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm">
            <Activity className="text-green-400" size={16} />
            <span className="text-gray-300">{totalTransactions}</span>
            <span className="text-gray-500">Transactions</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm">
            <TrendingUp className="text-purple-400" size={16} />
            <span className="text-gray-300">{totalVolume.toFixed(2)}</span>
            <span className="text-gray-500">BTC</span>
          </div>
          
          <div className="flex items-center gap-1 text-sm">
            <Zap className="text-yellow-400" size={16} />
            <span className="text-gray-300">{activeTransactions}</span>
            <span className="text-gray-500">Pending</span>
          </div>
          
          {/* Live indicator */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm font-medium">LIVE</span>
          </div>
        </div>
      </div>
    </header>
  );
};