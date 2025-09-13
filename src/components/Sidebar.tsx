import React, { useState } from 'react';
import { Filter, Settings, BarChart3, Wallet, ArrowUpDown, Eye, EyeOff, ChevronLeft, ChevronRight } from 'lucide-react';
import { FilterState, Wallet as WalletType, Transaction } from '../types';

interface SidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  wallets: WalletType[];
  transactions: Transaction[];
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  filters,
  onFiltersChange,
  wallets,
  transactions,
  isCollapsed,
  onToggleCollapse
}) => {
  const [activeTab, setActiveTab] = useState<'filters' | 'stats'>('filters');

  const walletTypeOptions = [
    { value: 'personal', label: 'Personal', color: 'bg-cyan-400', count: wallets.filter(w => w.type === 'personal').length },
    { value: 'exchange', label: 'Exchange', color: 'bg-green-400', count: wallets.filter(w => w.type === 'exchange').length },
    { value: 'contract', label: 'Contract', color: 'bg-purple-400', count: wallets.filter(w => w.type === 'contract').length },
    { value: 'mining', label: 'Mining', color: 'bg-orange-400', count: wallets.filter(w => w.type === 'mining').length }
  ];

  const handleWalletTypeToggle = (type: string) => {
    const newTypes = filters.walletTypes.includes(type)
      ? filters.walletTypes.filter(t => t !== type)
      : [...filters.walletTypes, type];
    
    onFiltersChange({ ...filters, walletTypes: newTypes });
  };

  const totalVolume = transactions.reduce((sum, tx) => sum + tx.amount, 0);
  const avgTransaction = totalVolume / transactions.length;
  const pendingCount = transactions.filter(tx => tx.status === 'pending').length;

  if (isCollapsed) {
    return (
      <div className="fixed left-4 top-24 z-30">
        <button
          onClick={onToggleCollapse}
          className="bg-gray-900/90 backdrop-blur-md border border-cyan-500/30 rounded-lg p-3 text-cyan-400 hover:bg-gray-800/90 transition-all duration-300 hover:scale-105"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed left-4 top-24 bottom-4 z-30 w-80 bg-gray-900/95 backdrop-blur-xl border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          <h3 className="text-white font-semibold">Control Panel</h3>
        </div>
        <button
          onClick={onToggleCollapse}
          className="text-gray-400 hover:text-cyan-400 transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-700/50">
        <button
          onClick={() => setActiveTab('filters')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-all ${
            activeTab === 'filters'
              ? 'text-cyan-400 bg-cyan-500/10 border-b-2 border-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Filter size={16} />
          Filters
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-all ${
            activeTab === 'stats'
              ? 'text-cyan-400 bg-cyan-500/10 border-b-2 border-cyan-400'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <BarChart3 size={16} />
          Stats
        </button>
      </div>

      <div className="p-4 overflow-y-auto max-h-[calc(100vh-200px)]">
        {activeTab === 'filters' ? (
          <div className="space-y-6">
            {/* Amount Range */}
            <div>
              <label className="block text-cyan-300 text-sm font-medium mb-3">
                Transaction Amount (BTC)
              </label>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Min</label>
                    <input
                      type="number"
                      placeholder="0"
                      value={filters.minAmount || ''}
                      onChange={(e) => onFiltersChange({
                        ...filters,
                        minAmount: parseFloat(e.target.value) || 0
                      })}
                      className="w-full bg-gray-800/50 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Max</label>
                    <input
                      type="number"
                      placeholder="∞"
                      value={filters.maxAmount === Infinity ? '' : filters.maxAmount || ''}
                      onChange={(e) => onFiltersChange({
                        ...filters,
                        maxAmount: parseFloat(e.target.value) || Infinity
                      })}
                      className="w-full bg-gray-800/50 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
                    />
                  </div>
                </div>
                <div className="text-xs text-gray-500">
                  Range: {filters.minAmount.toFixed(2)} - {filters.maxAmount === Infinity ? '∞' : filters.maxAmount.toFixed(2)} BTC
                </div>
              </div>
            </div>

            {/* Wallet Types */}
            <div>
              <label className="block text-cyan-300 text-sm font-medium mb-3">
                Wallet Types
              </label>
              <div className="space-y-2">
                {walletTypeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleWalletTypeToggle(option.value)}
                    className={`flex items-center justify-between w-full p-3 rounded-lg text-sm transition-all duration-200 ${
                      filters.walletTypes.includes(option.value)
                        ? 'bg-gray-700/50 border border-cyan-400/50 shadow-lg'
                        : 'bg-gray-800/30 border border-gray-600/50 hover:bg-gray-700/30 hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${option.color}`} />
                      <span className="text-white font-medium">{option.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400">{option.count}</span>
                      {filters.walletTypes.includes(option.value) ? (
                        <Eye className="text-cyan-400" size={14} />
                      ) : (
                        <EyeOff className="text-gray-500" size={14} />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Show Pending Toggle */}
            <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="text-yellow-400" size={16} />
                <span className="text-white text-sm font-medium">Show Pending</span>
              </div>
              <button
                onClick={() => onFiltersChange({ ...filters, showPending: !filters.showPending })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${
                  filters.showPending ? 'bg-cyan-500' : 'bg-gray-600'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                    filters.showPending ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Network Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Wallet className="text-cyan-400" size={16} />
                  <span className="text-xs text-gray-400">Wallets</span>
                </div>
                <div className="text-xl font-bold text-white">{wallets.length}</div>
              </div>
              <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <ArrowUpDown className="text-green-400" size={16} />
                  <span className="text-xs text-gray-400">Transactions</span>
                </div>
                <div className="text-xl font-bold text-white">{transactions.length}</div>
              </div>
            </div>

            {/* Volume Stats */}
            <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-lg p-4">
              <h4 className="text-white font-medium mb-3">Volume Analysis</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Total Volume</span>
                  <span className="text-purple-400 font-mono">{totalVolume.toFixed(2)} BTC</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Avg Transaction</span>
                  <span className="text-purple-400 font-mono">{avgTransaction.toFixed(4)} BTC</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Pending</span>
                  <span className="text-yellow-400 font-mono">{pendingCount}</span>
                </div>
              </div>
            </div>

            {/* Wallet Distribution */}
            <div className="bg-gray-800/30 border border-gray-600/30 rounded-lg p-4">
              <h4 className="text-white font-medium mb-3">Wallet Distribution</h4>
              <div className="space-y-2">
                {walletTypeOptions.map((option) => (
                  <div key={option.value} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${option.color}`} />
                      <span className="text-gray-300 text-sm">{option.label}</span>
                    </div>
                    <span className="text-gray-400 text-sm">{option.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};