export const marketData = [
  { symbol: 'BTC/USD', name: 'Bitcoin', price: 64250.50, change24h: 3.42, volume: '$24.5B', high24h: 65100, low24h: 62800, category: 'crypto' },
  { symbol: 'ETH/USD', name: 'Ethereum', price: 3425.75, change24h: 5.21, volume: '$15.2B', high24h: 3480, low24h: 3250, category: 'crypto' },
  { symbol: 'EUR/USD', name: 'Euro Dollar', price: 1.0856, change24h: -0.15, volume: '$89.3B', high24h: 1.0892, low24h: 1.0841, category: 'forex' },
  { symbol: 'GBP/USD', name: 'Pound Dollar', price: 1.2642, change24h: 0.32, volume: '$45.7B', high24h: 1.2678, low24h: 1.2601, category: 'forex' },
  { symbol: 'XAU/USD', name: 'Gold', price: 2025.40, change24h: 1.23, volume: '$125.8B', high24h: 2035, low24h: 2010, category: 'commodities' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 178.25, change24h: 2.14, volume: '$52.4B', high24h: 180.50, low24h: 176.20, category: 'stocks' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.68, change24h: -1.87, volume: '$38.9B', high24h: 252.30, low24h: 244.10, category: 'stocks' },
  { symbol: 'SPX', name: 'S&P 500', price: 5127.79, change24h: 0.68, volume: '$285.3B', high24h: 5142, low24h: 5098, category: 'indices' },
  { symbol: 'SOL/USD', name: 'Solana', price: 142.85, change24h: 8.92, volume: '$4.2B', high24h: 148, low24h: 131, category: 'crypto' },
  { symbol: 'BNB/USD', name: 'Binance Coin', price: 582.30, change24h: 4.15, volume: '$2.8B', high24h: 595, low24h: 558, category: 'crypto' },
  { symbol: 'USD/JPY', name: 'Dollar Yen', price: 149.85, change24h: 0.42, volume: '$78.2B', high24h: 150.20, low24h: 149.30, category: 'forex' },
  { symbol: 'WTI', name: 'Crude Oil', price: 78.45, change24h: -2.31, volume: '$95.6B', high24h: 80.80, low24h: 77.90, category: 'commodities' },
]

export const openPositions = [
  { id: '1', symbol: 'BTC/USD', type: 'long', entryPrice: 62500, currentPrice: 64250.50, quantity: 0.5, leverage: 10, pnl: 8752.50, pnlPercent: 14.0, timestamp: '2026-06-01T10:30:00Z' },
  { id: '2', symbol: 'ETH/USD', type: 'long', entryPrice: 3250, currentPrice: 3425.75, quantity: 2, leverage: 5, pnl: 1757.50, pnlPercent: 5.41, timestamp: '2026-06-01T14:20:00Z' },
  { id: '3', symbol: 'EUR/USD', type: 'short', entryPrice: 1.0920, currentPrice: 1.0856, quantity: 50000, leverage: 20, pnl: 6400, pnlPercent: 11.73, timestamp: '2026-06-02T08:15:00Z' },
]

export const recentTransactions = [
  { id: '1', type: 'deposit', amount: 10000, currency: 'USD', status: 'completed', timestamp: '2026-06-01T09:00:00Z', description: 'Bank Transfer' },
  { id: '2', type: 'trade', amount: -5250, currency: 'USD', status: 'completed', timestamp: '2026-06-01T10:30:00Z', description: 'Buy BTC/USD' },
  { id: '3', type: 'trade', amount: 2450, currency: 'USD', status: 'completed', timestamp: '2026-06-01T16:45:00Z', description: 'Sell EUR/USD' },
  { id: '4', type: 'withdrawal', amount: 3000, currency: 'USD', status: 'pending', timestamp: '2026-06-02T11:20:00Z', description: 'Bank Transfer' },
  { id: '5', type: 'deposit', amount: 5000, currency: 'USD', status: 'completed', timestamp: '2026-06-02T13:30:00Z', description: 'Credit Card' },
]

export const topTraders = [
  { id: '1', name: 'Alex Chen', avatar: 'AC', roi: 156.4, totalProfit: 245680, winRate: 78.5, followers: 12450, riskScore: 6, copiers: 3420, totalTrades: 1247 },
  { id: '2', name: 'Sarah Williams', avatar: 'SW', roi: 142.8, totalProfit: 198340, winRate: 82.1, followers: 10230, riskScore: 4, copiers: 2890, totalTrades: 892 },
  { id: '3', name: 'Michael Zhang', avatar: 'MZ', roi: 128.6, totalProfit: 176520, winRate: 75.3, followers: 8970, riskScore: 7, copiers: 2340, totalTrades: 1534 },
  { id: '4', name: 'Emma Johnson', avatar: 'EJ', roi: 118.2, totalProfit: 152890, winRate: 79.8, followers: 7650, riskScore: 5, copiers: 1980, totalTrades: 967 },
  { id: '5', name: 'David Park', avatar: 'DP', roi: 105.4, totalProfit: 134560, winRate: 73.2, followers: 6420, riskScore: 8, copiers: 1560, totalTrades: 1789 },
]

export const chartData = Array.from({ length: 100 }, (_, i) => ({
  time: Date.now() - (100 - i) * 60000,
  price: 64000 + i * 5 + Math.sin(i / 5) * 2000 + Math.random() * 500,
  volume: Math.random() * 1000000 + 500000,
}))

export const portfolioHistory = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(2026, 4, i + 1).toISOString().split('T')[0],
  balance: 50000 + Math.random() * 20000 + i * 500,
  profit: Math.random() * 2000 - 500,
}))
