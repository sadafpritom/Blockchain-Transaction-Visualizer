import { Wallet, Transaction } from '../types';

export const mockWallets: Wallet[] = [
  {
    id: '1',
    address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    balance: 50.25,
    type: 'personal',
    label: 'Genesis Wallet'
  },
  {
    id: '2',
    address: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy',
    balance: 1247.89,
    type: 'exchange',
    label: 'Binance Hot Wallet'
  },
  {
    id: '3',
    address: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
    balance: 892.45,
    type: 'mining',
    label: 'Mining Pool'
  },
  {
    id: '4',
    address: '3FupnwPENs8cqXVzE9K8T6nLpLr6LcwNJX',
    balance: 23.67,
    type: 'personal',
    label: 'DeFi Trader'
  },
  {
    id: '5',
    address: '1F1tAaz5x1HUXrCNLbtMDqcw6o5GNn4xqX',
    balance: 567.12,
    type: 'contract',
    label: 'Smart Contract'
  },
  {
    id: '6',
    address: '1cMh228HTCiwS8ZsaakH8A8wze1JR5ZsP',
    balance: 34.89,
    type: 'personal',
    label: 'HODL Wallet'
  },
  {
    id: '7',
    address: '1HLoD9E4SDFFPDiYfNYnkBLQ85Y51J3Zb1',
    balance: 789.34,
    type: 'exchange',
    label: 'Coinbase Pro'
  },
  {
    id: '8',
    address: '1P5ZEDWTKTFGxQjZphgWPQUpe554WKDfHQ',
    balance: 156.78,
    type: 'personal',
    label: 'Lightning Node'
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: 'tx1',
    from: '1',
    to: '2',
    amount: 5.25,
    timestamp: Date.now() - 3600000,
    hash: '0x1f2e3d4c5b6a7980e1f2e3d4c5b6a798',
    fee: 0.0001,
    status: 'confirmed'
  },
  {
    id: 'tx2',
    from: '2',
    to: '3',
    amount: 150.75,
    timestamp: Date.now() - 1800000,
    hash: '0x2e3d4c5b6a79801f2e3d4c5b6a798012',
    fee: 0.0005,
    status: 'confirmed'
  },
  {
    id: 'tx3',
    from: '3',
    to: '4',
    amount: 12.33,
    timestamp: Date.now() - 900000,
    hash: '0x3d4c5b6a79801f2e3d4c5b6a79801234',
    fee: 0.0002,
    status: 'confirmed'
  },
  {
    id: 'tx4',
    from: '4',
    to: '5',
    amount: 78.99,
    timestamp: Date.now() - 450000,
    hash: '0x4c5b6a79801f2e3d4c5b6a798012345',
    fee: 0.0003,
    status: 'pending'
  },
  {
    id: 'tx5',
    from: '5',
    to: '6',
    amount: 23.45,
    timestamp: Date.now() - 300000,
    hash: '0x5b6a79801f2e3d4c5b6a7980123456',
    fee: 0.0001,
    status: 'confirmed'
  },
  {
    id: 'tx6',
    from: '6',
    to: '7',
    amount: 234.56,
    timestamp: Date.now() - 150000,
    hash: '0x6a79801f2e3d4c5b6a79801234567',
    fee: 0.0008,
    status: 'confirmed'
  },
  {
    id: 'tx7',
    from: '7',
    to: '8',
    amount: 45.67,
    timestamp: Date.now() - 75000,
    hash: '0x79801f2e3d4c5b6a798012345678',
    fee: 0.0002,
    status: 'pending'
  },
  {
    id: 'tx8',
    from: '8',
    to: '1',
    amount: 89.12,
    timestamp: Date.now() - 30000,
    hash: '0x801f2e3d4c5b6a79801234567890',
    fee: 0.0004,
    status: 'confirmed'
  },
  {
    id: 'tx9',
    from: '1',
    to: '7',
    amount: 456.78,
    timestamp: Date.now() - 15000,
    hash: '0x1f2e3d4c5b6a79801234567890ab',
    fee: 0.0012,
    status: 'confirmed'
  },
  {
    id: 'tx10',
    from: '3',
    to: '8',
    amount: 67.89,
    timestamp: Date.now() - 7500,
    hash: '0x2e3d4c5b6a79801234567890abcd',
    fee: 0.0003,
    status: 'pending'
  }
];