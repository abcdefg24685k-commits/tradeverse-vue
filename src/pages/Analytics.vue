<script setup>
import { TrendingUp, TrendingDown, Activity, DollarSign } from '@lucide/vue'
import { Bar, Line, Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend } from 'chart.js'
import Navbar from '../components/Navbar.vue'
import AppCard from '../components/AppCard.vue'

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, ArcElement, Tooltip, Legend)

const monthlyData = [
  { month: 'Jan', profit: 4500, loss: 1200, trades: 45 },
  { month: 'Feb', profit: 5800, loss: 1800, trades: 52 },
  { month: 'Mar', profit: 6200, loss: 2100, trades: 48 },
  { month: 'Apr', profit: 7100, loss: 1500, trades: 56 },
  { month: 'May', profit: 8400, loss: 2400, trades: 61 },
  { month: 'Jun', profit: 9200, loss: 1900, trades: 58 },
]

const performanceMetrics = [
  { label: 'Total Trades', value: '320', change: '+12%', icon: Activity, trend: 'up' },
  { label: 'Win Rate', value: '68.5%', change: '+4.2%', icon: TrendingUp, trend: 'up' },
  { label: 'Avg. Profit', value: '$845', change: '+15%', icon: DollarSign, trend: 'up' },
  { label: 'Max Drawdown', value: '12.4%', change: '-2.1%', icon: TrendingDown, trend: 'down' },
]

const tooltipStyle = { backgroundColor: '#0f1420', borderColor: 'rgba(148,163,184,0.15)', borderWidth: 1, bodyColor: '#e8eaed', titleColor: '#e8eaed' }

const plChartData = {
  labels: monthlyData.map(d => d.month),
  datasets: [
    { label: 'Profit', data: monthlyData.map(d => d.profit), backgroundColor: '#10b981', borderRadius: 4 },
    { label: 'Loss', data: monthlyData.map(d => d.loss), backgroundColor: '#ef4444', borderRadius: 4 },
  ]
}

const allocationData = {
  labels: ['Crypto', 'Forex', 'Stocks', 'Commodities'],
  datasets: [{ data: [45, 30, 15, 10], backgroundColor: ['#06b6d4', '#10b981', '#8b5cf6', '#f59e0b'], borderWidth: 0 }]
}

const activityData = {
  labels: monthlyData.map(d => d.month),
  datasets: [{ label: 'Total Trades', data: monthlyData.map(d => d.trades), borderColor: '#06b6d4', borderWidth: 2, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#06b6d4' }]
}

const chartOpts = (yCallback) => ({
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#94a3b8' } }, tooltip: { callbacks: {}, ...tooltipStyle } },
  scales: {
    x: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8' } },
    y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8', ...(yCallback ? { callback: yCallback } : {}) } }
  }
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Trading Analytics</h1>
        <p class="text-muted-foreground">Comprehensive analysis of your trading performance</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <AppCard v-for="metric in performanceMetrics" :key="metric.label" glass>
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm text-muted-foreground mb-1">{{ metric.label }}</p>
              <h3 class="text-3xl font-bold mb-1">{{ metric.value }}</h3>
              <div :class="['flex items-center gap-1 text-sm', metric.trend === 'up' ? 'price-up' : 'price-down']">
                <TrendingUp v-if="metric.trend === 'up'" class="w-4 h-4" />
                <TrendingDown v-else class="w-4 h-4" />
                <span>{{ metric.change }}</span>
              </div>
            </div>
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <component :is="metric.icon" class="w-6 h-6 text-primary" />
            </div>
          </div>
        </AppCard>
      </div>

      <div class="grid lg:grid-cols-2 gap-6 mb-8">
        <AppCard glass>
          <h3 class="text-xl font-bold mb-6">Profit & Loss Overview</h3>
          <div class="h-80"><Bar :data="plChartData" :options="chartOpts()" /></div>
        </AppCard>
        <AppCard glass>
          <h3 class="text-xl font-bold mb-6">Asset Allocation</h3>
          <div class="h-80 flex items-center justify-center">
            <Doughnut :data="allocationData" :options="{ responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8' } }, tooltip: tooltipStyle } }" />
          </div>
        </AppCard>
      </div>

      <div class="grid lg:grid-cols-3 gap-6 mb-8">
        <AppCard glass class="lg:col-span-2">
          <h3 class="text-xl font-bold mb-6">Trading Activity</h3>
          <div class="h-80"><Line :data="activityData" :options="chartOpts()" /></div>
        </AppCard>
        <AppCard glass>
          <h3 class="text-xl font-bold mb-6">Key Statistics</h3>
          <div class="space-y-4">
            <div v-for="stat in [
              { label: 'Avg. Hold Time', value: '2.4 days', color: '' },
              { label: 'Profit Factor', value: '2.85', color: 'text-accent' },
              { label: 'Sharpe Ratio', value: '1.92', color: '' },
              { label: 'Recovery Factor', value: '3.45', color: 'text-accent' },
            ]" :key="stat.label" class="p-4 bg-secondary/30 rounded-lg">
              <div class="text-sm text-muted-foreground mb-1">{{ stat.label }}</div>
              <div :class="['text-2xl font-bold', stat.color]">{{ stat.value }}</div>
            </div>
          </div>
        </AppCard>
      </div>

      <AppCard glass>
        <h3 class="text-xl font-bold mb-6">Monthly Performance</h3>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-border">
                <th v-for="h in ['Month', 'Trades', 'Profit', 'Loss', 'Net P&L', 'ROI']" :key="h"
                  :class="['py-3 px-4 text-sm font-medium text-muted-foreground', h === 'Month' ? 'text-left' : 'text-right']">{{ h }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="data in monthlyData" :key="data.month" class="border-b border-border/50">
                <td class="py-3 px-4 font-medium">{{ data.month }} 2026</td>
                <td class="py-3 px-4 text-right">{{ data.trades }}</td>
                <td class="py-3 px-4 text-right price-up">+${{ data.profit.toLocaleString() }}</td>
                <td class="py-3 px-4 text-right price-down">-${{ data.loss.toLocaleString() }}</td>
                <td :class="['py-3 px-4 text-right font-bold', (data.profit - data.loss) > 0 ? 'price-up' : 'price-down']">
                  {{ (data.profit - data.loss) > 0 ? '+' : '' }}${{ (data.profit - data.loss).toLocaleString() }}
                </td>
                <td :class="['py-3 px-4 text-right font-bold', ((data.profit - data.loss) / 50000 * 100) > 0 ? 'price-up' : 'price-down']">
                  {{ ((data.profit - data.loss) / 50000 * 100).toFixed(2) }}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </AppCard>
    </div>
  </div>
</template>
