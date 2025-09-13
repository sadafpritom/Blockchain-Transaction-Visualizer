import React, { useRef, useEffect, useState, useCallback } from 'react';
import { GraphNode, GraphEdge, Transaction, Wallet, FilterState } from '../types';
import { ForceSimulation } from '../utils/forceSimulation';
import { TransactionPanel } from './TransactionPanel';

interface GraphProps {
  wallets: Wallet[];
  transactions: Transaction[];
  filters: FilterState;
  className?: string;
}

export const Graph: React.FC<GraphProps> = ({ wallets, transactions, filters, className = '' }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [edges, setEdges] = useState<GraphEdge[]>([]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [hoveredEdge, setHoveredEdge] = useState<string | null>(null);
  const [selectedTransaction, setSelectedTransaction] = useState<{
    transaction: Transaction;
    fromWallet: Wallet;
    toWallet: Wallet;
  } | null>(null);
  const simulationRef = useRef<ForceSimulation | null>(null);
  const animationRef = useRef<number>();

  // Initialize and update dimensions
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions({ width: rect.width, height: rect.height });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Filter transactions based on filters
  const filteredTransactions = transactions.filter(tx => {
    if (!filters.showPending && tx.status === 'pending') return false;
    if (tx.amount < filters.minAmount) return false;
    if (tx.amount > filters.maxAmount) return false;
    
    const fromWallet = wallets.find(w => w.id === tx.from);
    const toWallet = wallets.find(w => w.id === tx.to);
    
    if (!fromWallet || !toWallet) return false;
    
    if (filters.walletTypes.length > 0) {
      return filters.walletTypes.includes(fromWallet.type) || 
             filters.walletTypes.includes(toWallet.type);
    }
    
    return true;
  });

  // Get connected wallets from filtered transactions
  const connectedWalletIds = new Set<string>();
  filteredTransactions.forEach(tx => {
    connectedWalletIds.add(tx.from);
    connectedWalletIds.add(tx.to);
  });

  const filteredWallets = wallets.filter(wallet => 
    connectedWalletIds.has(wallet.id)
  );

  // Create nodes and edges
  useEffect(() => {
    const newNodes: GraphNode[] = filteredWallets.map(wallet => {
      const connections = filteredTransactions.filter(
        tx => tx.from === wallet.id || tx.to === wallet.id
      ).length;
      
      // Find existing node to preserve position if it exists
      const existingNode = nodes.find(n => n.id === wallet.id);
      
      return {
        id: wallet.id,
        wallet,
        x: existingNode?.x ?? Math.random() * (dimensions.width - 200) + 100,
        y: existingNode?.y ?? Math.random() * (dimensions.height - 200) + 100,
        vx: existingNode?.vx ?? 0,
        vy: existingNode?.vy ?? 0,
        radius: Math.max(15, Math.min(30, Math.log(wallet.balance + 1) * 5)),
        connections
      };
    });

    const newEdges: GraphEdge[] = filteredTransactions.map(transaction => {
      const source = newNodes.find(n => n.id === transaction.from)!;
      const target = newNodes.find(n => n.id === transaction.to)!;
      
      return {
        id: transaction.id,
        transaction,
        source,
        target,
        strength: Math.min(0.5, transaction.amount / 200)
      };
    });

    setNodes(newNodes);
    setEdges(newEdges);
  }, [filteredWallets, filteredTransactions, dimensions, nodes]);

  // Animation loop
  const animate = useCallback(() => {
    if (simulationRef.current && simulationRef.current.getAlpha() > 0.005) {
      simulationRef.current.tick();
      setNodes(prevNodes => [...prevNodes]); // Trigger re-render
    }
    animationRef.current = requestAnimationFrame(animate);
  }, []);

  // Initialize force simulation
  useEffect(() => {
    if (nodes.length > 0 && edges.length > 0) {
      simulationRef.current = new ForceSimulation(dimensions.width, dimensions.height)
        .setNodes(nodes)
        .setEdges(edges);
      
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      animationRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [nodes, edges, dimensions, animate]);

  const getWalletTypeColor = (type: string) => {
    switch (type) {
      case 'personal': return '#00FFFF';
      case 'exchange': return '#00FF41';
      case 'contract': return '#9945FF';
      case 'mining': return '#FF6B35';
      default: return '#888888';
    }
  };

  const getTransactionColor = (transaction: Transaction) => {
    switch (transaction.status) {
      case 'confirmed': return '#00FF41';
      case 'pending': return '#FFD700';
      case 'failed': return '#FF4444';
      default: return '#888888';
    }
  };

  const handleEdgeClick = (edge: GraphEdge) => {
    const fromWallet = wallets.find(w => w.id === edge.transaction.from)!;
    const toWallet = wallets.find(w => w.id === edge.transaction.to)!;
    
    setSelectedTransaction({
      transaction: edge.transaction,
      fromWallet,
      toWallet
    });
  };

  if (nodes.length === 0) {
    return (
      <div className={`flex items-center justify-center h-full text-gray-400 ${className}`}>
        <div className="text-center">
          <div className="text-6xl text-cyan-400/30 mb-4">⟁</div>
          <div className="text-xl text-white mb-2">No Data to Display</div>
          <div className="text-gray-500">Adjust your filters to see transactions</div>
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`w-full h-full relative overflow-hidden ${className}`}>
      <svg
        ref={svgRef}
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        {/* Gradient Definitions */}
        <defs>
          <radialGradient id="nodeGradient" cx="0.3" cy="0.3">
            <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <radialGradient id="edgeGradient" cx="0%" cy="0%">
            <stop offset="0%" stopColor="rgba(0,255,255,0.8)" />
            <stop offset="100%" stopColor="rgba(0,255,255,0.2)" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {edges.map(edge => (
          <g 
            key={edge.id}
            onMouseEnter={() => setHoveredEdge(edge.id)}
            onMouseLeave={() => setHoveredEdge(null)}
          >
            <line
              x1={edge.source.x}
              y1={edge.source.y}
              x2={edge.target.x}
              y2={edge.target.y}
              stroke={getTransactionColor(edge.transaction)}
              strokeWidth={hoveredEdge === edge.id ? 
                Math.max(3, Math.min(8, edge.transaction.amount / 50)) : 
                Math.max(1, Math.min(4, edge.transaction.amount / 100))
              }
              strokeOpacity={hoveredEdge === edge.id ? 1 : 0.6}
              className="cursor-pointer transition-all duration-300"
              onClick={() => handleEdgeClick(edge)}
              filter={hoveredEdge === edge.id ? "url(#glow)" : undefined}
            />
            
            {hoveredEdge === edge.id && (
              <>
            {/* Transaction amount label */}
            <text
              x={(edge.source.x + edge.target.x) / 2}
              y={(edge.source.y + edge.target.y) / 2}
              fill={getTransactionColor(edge.transaction)}
              fontSize="10"
              textAnchor="middle"
              className="pointer-events-none select-none font-mono font-bold"
              opacity={1}
            >
              {edge.transaction.amount.toFixed(2)}
            </text>
                
                {/* Status indicator */}
                <circle
                  cx={(edge.source.x + edge.target.x) / 2}
                  cy={(edge.source.y + edge.target.y) / 2 + 15}
                  r="3"
                  fill={getTransactionColor(edge.transaction)}
                  className="pointer-events-none"
                >
                  {edge.transaction.status === 'pending' && (
                    <animate attributeName="opacity" values="0.3;1;0.3" dur="1s" repeatCount="indefinite" />
                  )}
                </circle>
              </>
            )}
          </g>
        ))}

        {/* Nodes */}
        {nodes.map(node => (
          <g
            key={node.id}
            transform={`translate(${node.x}, ${node.y}) ${hoveredNode === node.id ? 'scale(1.1)' : 'scale(1)'}`}
            className="cursor-pointer"
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          >
            {/* Node glow effect */}
            <circle
              r={node.radius + (hoveredNode === node.id ? 8 : 3)}
              fill={getWalletTypeColor(node.wallet.type)}
              opacity={0.15}
              filter={hoveredNode === node.id ? "url(#glow)" : undefined}
              className="transition-all duration-200"
            />
            
            {/* Node main circle */}
            <circle
              r={node.radius}
              fill={getWalletTypeColor(node.wallet.type)}
              fillOpacity={0.8}
              stroke={getWalletTypeColor(node.wallet.type)}
              strokeWidth="2"
              className="transition-all duration-200"
            />
            
            {/* Node inner gradient */}
            <circle
              r={node.radius * 0.7}
              fill="url(#nodeGradient)"
            />
            
            {/* Connection count indicator */}
            {node.connections > 0 && (
              <circle
                r="8"
                cx={node.radius - 5}
                cy={-node.radius + 5}
                fill="rgba(0,255,255,0.8)"
                className="text-xs"
              />
            )}
            
            {/* Node label */}
            <text
              y={node.radius + 15}
              fill="white"
              fontSize="10"
              textAnchor="middle"
              className="pointer-events-none select-none font-medium"
            >
              {node.wallet.label || `Wallet ${node.id}`}
            </text>
            
            {hoveredNode === node.id && (
              <>
                {/* Balance */}
                <text
                  y={node.radius + 27}
                  fill="#00FFFF"
                  fontSize="9"
                  textAnchor="middle"
                  className="pointer-events-none select-none font-mono font-bold"
                >
                  {node.wallet.balance.toFixed(4)} BTC
                </text>
                
                {/* Connection count */}
                <text
                  y={node.radius + 38}
                  fill="#888"
                  fontSize="8"
                  textAnchor="middle"
                  className="pointer-events-none select-none"
                >
                  {node.connections} connections
                </text>
              </>
            )}
          </g>
        ))}
      </svg>

      {/* Transaction Details Panel */}
      {selectedTransaction && (
        <TransactionPanel
          {...selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
        />
      )}

      {/* Interactive Legend */}
      <div className="absolute bottom-4 right-4 bg-gray-900/90 backdrop-blur-md border border-cyan-500/30 rounded-lg p-4 max-w-xs">
        <div className="text-white text-sm font-semibold mb-2">Wallet Types</div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { type: 'personal', label: 'Personal' },
            { type: 'exchange', label: 'Exchange' },
            { type: 'contract', label: 'Contract' },
            { type: 'mining', label: 'Mining' }
          ].map(({ type, label }) => (
            <div key={type} className="flex items-center gap-2 text-xs p-1 rounded hover:bg-gray-800/50 transition-colors">
              <div
                className="w-3 h-3 rounded-full shadow-lg"
                style={{ backgroundColor: getWalletTypeColor(type) }}
              />
              <span className="text-gray-300">{label}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-3 pt-3 border-t border-gray-700/50">
          <div className="text-white text-sm font-semibold mb-2">Transaction Status</div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="text-gray-300">Confirmed</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse" />
              <span className="text-gray-300">Pending</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};