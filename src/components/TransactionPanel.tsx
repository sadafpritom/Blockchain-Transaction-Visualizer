import React from 'react';
import { X, Hash, Clock, DollarSign, Zap, Copy, ExternalLink, ArrowRight, Wallet } from 'lucide-react';
import { Transaction, Wallet as WalletType } from '../types';

interface TransactionPanelProps {
  transaction: Transaction;
  fromWallet: WalletType;
  toWallet: WalletType;
  onClose: () => void;
}

export const TransactionPanel: React.FC<TransactionPanelProps> = ({
  transaction,
  fromWallet,
  toWallet,
  onClose
}) => {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const formatHash = (hash: string) => {
    return `${hash.slice(0, 8)}...${hash.slice(-8)}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'pending': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case 'failed': return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  const getWalletTypeColor = (type: string) => {
    switch (type) {
      case 'personal': return 'text-cyan-400 bg-cyan-500/10';
      case 'exchange': return 'text-green-400 bg-green-500/10';
      case 'contract': return 'text-purple-400 bg-purple-500/10';
      case 'mining': return 'text-orange-400 bg-orange-500/10';
      default: return 'text-gray-400 bg-gray-500/10';
    }
  };

  return (
    <div className="fixed right-4 top-24 bottom-4 z-30 w-96 bg-gray-900/95 backdrop-blur-xl border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
        <div className="flex items-center gap-2">
          <Hash className="text-cyan-400" size={18} />
          <h3 className="text-white font-semibold">Transaction Details</h3>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-gray-700/50 rounded"
        >
          <X size={18} />
        </button>
      </div>

      <div className="p-4 overflow-y-auto max-h-[calc(100vh-200px)] space-y-6">
        {/* Status Badge */}
        <div className="flex items-center justify-center">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full border ${getStatusColor(transaction.status)}`}>
            {transaction.status === 'pending' && <Zap size={14} className="animate-pulse" />}
            <span className="font-medium capitalize">{transaction.status}</span>
          </div>
        </div>

        {/* Amount */}
        <div className="text-center">
          <div className="text-3xl font-bold text-cyan-400 mb-1">
            {transaction.amount.toFixed(8)} BTC
          </div>
          <div className="text-sm text-gray-400">
            Fee: {transaction.fee.toFixed(8)} BTC
          </div>
        </div>

        {/* Transaction Flow */}
        <div className="bg-gray-800/30 rounded-lg p-4">
          <div className="flex items-center justify-between">
            {/* From Wallet */}
            <div className="flex-1">
              <div className="text-xs text-gray-400 mb-2">FROM</div>
              <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${getWalletTypeColor(fromWallet.type)}`}>
                <Wallet size={14} />
                <span className="font-medium text-sm">{fromWallet.type}</span>
              </div>
              <div className="mt-2">
                <div className="text-sm font-medium text-white truncate">
                  {fromWallet.label || 'Unknown Wallet'}
                </div>
                <div className="text-xs text-gray-400 font-mono">
                  {formatHash(fromWallet.address)}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Balance: {fromWallet.balance.toFixed(4)} BTC
                </div>
              </div>
            </div>

            {/* Arrow */}
            <div className="px-4">
              <ArrowRight className="text-cyan-400" size={20} />
            </div>

            {/* To Wallet */}
            <div className="flex-1">
              <div className="text-xs text-gray-400 mb-2 text-right">TO</div>
              <div className="flex justify-end">
                <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${getWalletTypeColor(toWallet.type)}`}>
                  <Wallet size={14} />
                  <span className="font-medium text-sm">{toWallet.type}</span>
                </div>
              </div>
              <div className="mt-2 text-right">
                <div className="text-sm font-medium text-white truncate">
                  {toWallet.label || 'Unknown Wallet'}
                </div>
                <div className="text-xs text-gray-400 font-mono">
                  {formatHash(toWallet.address)}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Balance: {toWallet.balance.toFixed(4)} BTC
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Details */}
        <div className="space-y-4">
          <div className="bg-gray-800/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 text-sm">Transaction Hash</span>
              <div className="flex gap-2">
                <button
                  onClick={() => copyToClipboard(transaction.hash)}
                  className="text-gray-400 hover:text-cyan-400 transition-colors p-1 hover:bg-gray-700/50 rounded"
                  title="Copy hash"
                >
                  <Copy size={14} />
                </button>
                <button
                  className="text-gray-400 hover:text-cyan-400 transition-colors p-1 hover:bg-gray-700/50 rounded"
                  title="View on explorer"
                >
                  <ExternalLink size={14} />
                </button>
              </div>
            </div>
            <div className="bg-gray-900/50 rounded px-3 py-2 font-mono text-xs text-cyan-300 break-all">
              {transaction.hash}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <Clock className="text-gray-400" size={14} />
                <span className="text-gray-300 text-sm">Timestamp</span>
              </div>
              <div className="text-white text-sm font-medium">
                {formatDate(transaction.timestamp)}
              </div>
            </div>

            <div className="bg-gray-800/30 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="text-gray-400" size={14} />
                <span className="text-gray-300 text-sm">Network Fee</span>
              </div>
              <div className="text-white text-sm font-medium font-mono">
                {transaction.fee.toFixed(8)} BTC
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/30 text-cyan-400 py-2 px-4 rounded-lg transition-all duration-200 text-sm font-medium">
            View on Explorer
          </button>
          <button className="flex-1 bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600/30 text-gray-300 py-2 px-4 rounded-lg transition-all duration-200 text-sm font-medium">
            Share Transaction
          </button>
        </div>
      </div>
    </div>
  );
};