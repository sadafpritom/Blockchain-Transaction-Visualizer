export interface Wallet {
  id: string;
  address: string;
  balance: number;
  type: 'exchange' | 'personal' | 'contract' | 'mining';
  label?: string;
}

export interface Transaction {
  id: string;
  from: string;
  to: string;
  amount: number;
  timestamp: number;
  hash: string;
  fee: number;
  status: 'confirmed' | 'pending' | 'failed';
}

export interface GraphNode {
  id: string;
  wallet: Wallet;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  connections: number;
}

export interface GraphEdge {
  id: string;
  transaction: Transaction;
  source: GraphNode;
  target: GraphNode;
  strength: number;
}

export interface FilterState {
  minAmount: number;
  maxAmount: number;
  walletTypes: string[];
  showPending: boolean;
}