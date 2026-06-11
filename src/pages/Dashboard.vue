<script setup>
import { RouterLink } from 'vue-router'
import { TrendingUp, DollarSign, ArrowUpRight, Plus, Minus } from '@lucide/vue'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js'
import Navbar from '../components/Navbar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'
import { openPositions, recentTransactions, marketData, portfolioHistory } from '../data/mockData.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const totalBalance = 87452.50
const totalPnl = 16910.00
const totalPnlPercent = 23.92
const availableBalance = 45320.00

const portfolioChartData = {
  labels: portfolioHistory.map(d => d.date.split('-')[2]),
  datasets: [{
    label: 'Balance',
    data: portfolioHistory.map(d => d.balance),
    borderColor: '#06b6d4',
    borderWidth: 2,
    fill: true,
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
    tension: 0.4,
    pointRadius: 0,
  }]
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } },
  scales: {
    x: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8' } },
    y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8', callback: v => `$${(v/1000).toFixed(0)}K` } }
  }
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold mb-2">Portfolio Dashboard</h1>
          <p class="text-muted-foreground">Track your trading performance and manage your positions</p>
        </div>
        <div class="flex gap-3 mt-4 md:mt-0">
          <RouterLink to="/wallet"><AppButton variant="outline"><Plus class="w-4 h-4" /> Deposit</AppButton></RouterLink>
          <RouterLink to="/trade"><AppButton variant="primary"><TrendingUp class="w-4 h-4" /> Start Trading</AppButton></RouterLink>
        </div>
      </div>

      <!-- Balance Cards -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AppCard glass class="gradient-border">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm text-muted-foreground mb-1">Total Balance</p>
              <h3 class="text-3xl font-bold mb-1">${{ totalBalance.toLocaleString() }}</h3>
              <div class="flex items-center gap-1 text-sm text-accent">
                <TrendingUp class="w-4 h-4" /><span>+{{ totalPnlPercent }}%</span>
              </div>
            </div>
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <DollarSign class="w-6 h-6 text-primary" />
            </div>
          </div>
        </AppCard>

        <AppCard glass>
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm text-muted-foreground mb-1">Total P&L</p>
              <h3 class="text-3xl font-bold mb-1 text-accent">+${{ totalPnl.toLocaleString() }}</h3>
              <p class="text-sm text-muted-foreground">This month</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
              <ArrowUpRight class="w-6 h-6 text-accent" />
            </div>
          </div>
        </AppCard>

        <AppCard glass>
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm text-muted-foreground mb-1">Available Balance</p>
              <h3 class="text-3xl font-bold mb-1">${{ availableBalance.toLocaleString() }}</h3>
              <p class="text-sm text-muted-foreground">For trading</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <DollarSign class="w-6 h-6 text-primary" />
            </div>
          </div>
        </AppCard>

        <AppCard glass>
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm text-muted-foreground mb-1">Open Positions</p>
              <h3 class="text-3xl font-bold mb-1">{{ openPositions.length }}</h3>
              <p class="text-sm text-muted-foreground">Active trades</p>
            </div>
            <div class="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
              <TrendingUp class="w-6 h-6 text-accent" />
            </div>
          </div>
        </AppCard>
      </div>

      <div class="grid lg:grid-cols-3 gap-6 mb-8">
        <!-- Chart -->
        <AppCard glass class="lg:col-span-2">
          <div class="flex items-center justify-between mb-6">
            <div>
              <h3 class="text-xl font-bold">Portfolio Performance</h3>
              <p class="text-sm text-muted-foreground">Last 30 days</p>
            </div>
            <div class="flex gap-2">
              <button class="px-3 py-1.5 text-sm rounded-lg bg-primary/20 text-primary">30D</button>
              <button class="px-3 py-1.5 text-sm rounded-lg hover:bg-secondary/50">7D</button>
              <button class="px-3 py-1.5 text-sm rounded-lg hover:bg-secondary/50">24H</button>
            </div>
          </div>
          <div class="h-80">
            <Line :data="portfolioChartData" :options="chartOptions" />
          </div>
        </AppCard>

        <!-- Quick Actions -->
        <AppCard glass>
          <h3 class="text-xl font-bold mb-6">Quick Actions</h3>
          <div class="space-y-3">
            <RouterLink to="/wallet">
              <button class="w-full flex items-center justify-between p-4 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/20 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"><Plus class="w-5 h-5 text-primary" /></div>
                  <div class="text-left"><div class="font-medium">Deposit Funds</div><div class="text-sm text-muted-foreground">Add money to trade</div></div>
                </div>
                <ArrowUpRight class="w-5 h-5 text-primary" />
              </button>
            </RouterLink>
            <RouterLink to="/wallet">
              <button class="w-full flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center"><Minus class="w-5 h-5 text-foreground" /></div>
                  <div class="text-left"><div class="font-medium">Withdraw Funds</div><div class="text-sm text-muted-foreground">Transfer to bank</div></div>
                </div>
                <ArrowUpRight class="w-5 h-5" />
              </button>
            </RouterLink>
            <RouterLink to="/kyc">
              <button class="w-full flex items-center justify-between p-4 rounded-lg bg-accent/10 hover:bg-accent/20 border border-accent/20 transition-colors">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center"><TrendingUp class="w-5 h-5 text-accent" /></div>
                  <div class="text-left"><div class="font-medium">Complete KYC</div><div class="text-sm text-muted-foreground">Verify your account</div></div>
                </div>
                <ArrowUpRight class="w-5 h-5 text-accent" />
              </button>
            </RouterLink>
          </div>
        </AppCard>
      </div>

      <div class="grid lg:grid-cols-2 gap-6 mb-8">
        <!-- Open Positions -->
        <AppCard glass>
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold">Open Positions</h3>
            <RouterLink to="/trade"><AppButton variant="outline" size="sm">View All</AppButton></RouterLink>
          </div>
          <div class="space-y-3">
            <div v-for="position in openPositions" :key="position.id" class="p-4 rounded-lg bg-secondary/30 border border-border">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2">
                  <span class="font-bold">{{ position.symbol }}</span>
                  <span :class="['px-2 py-0.5 rounded text-xs', position.type === 'long' ? 'bg-accent/20 text-accent' : 'bg-destructive/20 text-destructive']">
                    {{ position.type.toUpperCase() }}
                  </span>
                </div>
                <div :class="['text-right', position.pnl > 0 ? 'price-up' : 'price-down']">
                  <div class="font-bold">{{ position.pnl > 0 ? '+' : '' }}${{ position.pnl.toLocaleString() }}</div>
                  <div class="text-sm">{{ position.pnl > 0 ? '+' : '' }}{{ position.pnlPercent }}%</div>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-4 text-sm">
                <div><div class="text-muted-foreground">Entry</div><div class="font-medium">${{ position.entryPrice.toLocaleString() }}</div></div>
                <div><div class="text-muted-foreground">Current</div><div class="font-medium">${{ position.currentPrice.toLocaleString() }}</div></div>
                <div><div class="text-muted-foreground">Qty</div><div class="font-medium">{{ position.quantity }}</div></div>
              </div>
            </div>
          </div>
        </AppCard>

        <!-- Market Watchlist -->
        <AppCard glass>
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold">Market Watchlist</h3>
            <RouterLink to="/markets"><AppButton variant="outline" size="sm">View All</AppButton></RouterLink>
          </div>
          <div class="space-y-2">
            <RouterLink v-for="market in marketData.slice(0, 6)" :key="market.symbol" to="/trade"
              class="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/30 transition-colors">
              <div>
                <div class="font-bold">{{ market.symbol }}</div>
                <div class="text-sm text-muted-foreground">{{ market.name }}</div>
              </div>
              <div class="text-right">
                <div class="font-bold">${{ market.price.toLocaleString() }}</div>
                <div :class="['text-sm', market.change24h > 0 ? 'price-up' : 'price-down']">
                  {{ market.change24h > 0 ? '+' : '' }}{{ market.change24h }}%
                </div>
              </div>
            </RouterLink>
          </div>
        </AppCard>
      </div>

      <!-- Transactions Table -->
      <AppCard glass>
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-bold">Recent Transactions</h3>
          <RouterLink to="/wallet"><AppButton variant="outline" size="sm">View All</AppButton></RouterLink>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-border">
                <th class="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
                <th class="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Description</th>
                <th class="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                <th class="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                <th class="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="tx in recentTransactions" :key="tx.id" class="border-b border-border/50">
                <td class="py-3 px-4">
                  <span :class="['px-2 py-1 rounded text-xs capitalize', tx.type === 'deposit' ? 'bg-accent/20 text-accent' : tx.type === 'withdrawal' ? 'bg-primary/20 text-primary' : 'bg-secondary text-foreground']">
                    {{ tx.type }}
                  </span>
                </td>
                <td class="py-3 px-4">{{ tx.description }}</td>
                <td class="py-3 px-4">
                  <span :class="tx.amount > 0 ? 'price-up' : 'price-down'">
                    {{ tx.amount > 0 ? '+' : '' }}${{ Math.abs(tx.amount).toLocaleString() }} {{ tx.currency }}
                  </span>
                </td>
                <td class="py-3 px-4">
                  <span :class="['px-2 py-1 rounded text-xs capitalize', tx.status === 'completed' ? 'bg-accent/20 text-accent' : tx.status === 'pending' ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive']">
                    {{ tx.status }}
                  </span>
                </td>
                <td class="py-3 px-4 text-sm text-muted-foreground">{{ new Date(tx.timestamp).toLocaleDateString() }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </AppCard>
    </div>
  </div>
</template>
