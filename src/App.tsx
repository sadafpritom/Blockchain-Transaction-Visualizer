import React, { useState, useMemo } from 'react';
import { Graph } from './components/Graph';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { mockWallets, mockTransactions } from './data/mockData';
import { FilterState } from './types';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    minAmount: 0,
    maxAmount: Infinity,
    walletTypes: ['personal', 'exchange', 'contract', 'mining'],
    showPending: true
  });

  const stats = useMemo(() => {
    const totalVolume = mockTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    const activeTransactions = mockTransactions.filter(tx => tx.status === 'pending').length;
    
    return {
      totalTransactions: mockTransactions.length,
      totalWallets: mockWallets.length,
      totalVolume,
      activeTransactions
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20 relative">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.05),transparent_50%)]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/3 rounded-full blur-3xl animate-float" />
        <div className="absolute top-3/4 right-1/4 w-64 h-64 bg-purple-500/3 rounded-full blur-3xl animate-float-delay" />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-green-500/3 rounded-full blur-3xl animate-float-slow" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>
      
      <Header {...stats} />
      
      <main className="relative h-[calc(100vh-80px)] overflow-hidden">
        <Sidebar 
          filters={filters} 
          onFiltersChange={setFilters}
          wallets={mockWallets}
          transactions={mockTransactions}
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        
        <Graph 
          wallets={mockWallets}
          transactions={mockTransactions}
          filters={filters}
          className={`transition-all duration-300 ${
            sidebarCollapsed ? 'ml-0' : 'ml-0'
          }`}
        />
      </main>
    </div>
  );
}

export default App;