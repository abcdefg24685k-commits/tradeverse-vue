<script setup>
import { ref, computed } from 'vue'
import { TrendingUp, TrendingDown, Activity } from '@lucide/vue'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import Navbar from '../components/Navbar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'
import { chartData, openPositions, marketData } from '../data/mockData.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

const selectedPair = ref('BTC/USD')
const orderType = ref('market')
const tradeType = ref('buy')
const amount = ref('')
const price = ref('')
const timeframe = ref('1H')

const currentMarket = computed(() => marketData.find(m => m.symbol === selectedPair.value) || marketData[0])

const priceChartData = computed(() => ({
  labels: chartData.slice(-50).map((_, i) => i),
  datasets: [{
    label: 'Price',
    data: chartData.slice(-50).map(d => d.price),
    borderColor: '#06b6d4',
    borderWidth: 2,
    pointRadius: 0,
    tension: 0.1,
  }]
}))

const chartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false, backgroundColor: '#0f1420', borderColor: 'rgba(148,163,184,0.15)', borderWidth: 1, bodyColor: '#e8eaed' } },
  scales: {
    x: { display: false },
    y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { color: '#94a3b8', callback: v => `$${v.toLocaleString()}` } }
  }
}

const orderBookAsks = computed(() => Array.from({ length: 8 }, (_, i) => ({
  price: currentMarket.value.price + (8 - i) * 10,
  amount: (Math.random() * 2).toFixed(4)
})))
const orderBookBids = computed(() => Array.from({ length: 8 }, (_, i) => ({
  price: currentMarket.value.price - (i + 1) * 10,
  amount: (Math.random() * 2).toFixed(4)
})))
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <div class="h-[calc(100vh-4rem)] flex flex-col overflow-hidden">
      <!-- Top Bar -->
      <div class="border-b border-border bg-card/50 px-4 py-3">
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex items-center gap-3">
            <select v-model="selectedPair" class="px-3 py-2 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
              <option v-for="m in marketData.slice(0, 10)" :key="m.symbol" :value="m.symbol">{{ m.symbol }}</option>
            </select>
            <div>
              <div class="text-2xl font-bold">${{ currentMarket.price.toLocaleString() }}</div>
              <div :class="['text-sm', currentMarket.change24h > 0 ? 'price-up' : 'price-down']">
                {{ currentMarket.change24h > 0 ? '+' : '' }}{{ currentMarket.change24h }}%
              </div>
            </div>
          </div>
          <div class="flex-1 grid grid-cols-4 gap-4 text-sm">
            <div><div class="text-muted-foreground">24h High</div><div class="font-medium">${{ currentMarket.high24h.toLocaleString() }}</div></div>
            <div><div class="text-muted-foreground">24h Low</div><div class="font-medium">${{ currentMarket.low24h.toLocaleString() }}</div></div>
            <div><div class="text-muted-foreground">24h Volume</div><div class="font-medium">{{ currentMarket.volume }}</div></div>
            <div><div class="text-muted-foreground">Market</div><div class="font-medium capitalize">{{ currentMarket.category }}</div></div>
          </div>
        </div>
      </div>

      <div class="flex-1 grid lg:grid-cols-[1fr,320px] gap-4 p-4 overflow-hidden">
        <!-- Chart + Positions -->
        <div class="flex flex-col gap-4 overflow-hidden">
          <AppCard glass class="flex-1 min-h-0">
            <div class="flex items-center justify-between mb-4">
              <div class="flex gap-2">
                <button v-for="tf in ['1M','5M','15M','1H','4H','1D','1W']" :key="tf" @click="timeframe = tf"
                  :class="['px-3 py-1.5 text-sm rounded-lg transition-colors', timeframe === tf ? 'bg-primary text-primary-foreground' : 'bg-secondary/50 hover:bg-secondary']">
                  {{ tf }}
                </button>
              </div>
              <AppButton variant="outline" size="sm"><Activity class="w-4 h-4" /> Indicators</AppButton>
            </div>
            <div class="h-[400px]"><Line :data="priceChartData" :options="chartOptions" /></div>
          </AppCard>

          <AppCard glass class="max-h-64 overflow-auto">
            <h3 class="text-lg font-bold mb-4">Open Positions</h3>
            <div class="space-y-2">
              <div v-for="position in openPositions" :key="position.id" class="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <div class="flex items-center gap-4">
                  <div>
                    <div class="font-bold">{{ position.symbol }}</div>
                    <div class="text-sm text-muted-foreground">
                      <span :class="position.type === 'long' ? 'text-accent' : 'text-destructive'">{{ position.type === 'long' ? 'Long' : 'Short' }}</span>
                      x{{ position.leverage }}
                    </div>
                  </div>
                  <div class="text-sm">
                    <div class="text-muted-foreground">Entry: ${{ position.entryPrice.toLocaleString() }}</div>
                    <div>Current: ${{ position.currentPrice.toLocaleString() }}</div>
                  </div>
                </div>
                <div class="text-right">
                  <div :class="['font-bold', position.pnl > 0 ? 'price-up' : 'price-down']">{{ position.pnl > 0 ? '+' : '' }}${{ position.pnl.toLocaleString() }}</div>
                  <div :class="['text-sm', position.pnl > 0 ? 'price-up' : 'price-down']">{{ position.pnl > 0 ? '+' : '' }}{{ position.pnlPercent }}%</div>
                </div>
                <AppButton variant="danger" size="sm">Close</AppButton>
              </div>
            </div>
          </AppCard>
        </div>

        <!-- Trading Panel -->
        <div class="flex flex-col gap-4 overflow-auto">
          <AppCard glass>
            <h3 class="text-lg font-bold mb-4">Place Order</h3>
            <div class="grid grid-cols-2 gap-2 mb-4">
              <button @click="tradeType = 'buy'" :class="['py-3 rounded-lg font-medium transition-colors', tradeType === 'buy' ? 'bg-accent text-accent-foreground' : 'bg-secondary/50 hover:bg-secondary']">
                <TrendingUp class="w-4 h-4 inline mr-2" /> Buy / Long
              </button>
              <button @click="tradeType = 'sell'" :class="['py-3 rounded-lg font-medium transition-colors', tradeType === 'sell' ? 'bg-destructive text-destructive-foreground' : 'bg-secondary/50 hover:bg-secondary']">
                <TrendingDown class="w-4 h-4 inline mr-2" /> Sell / Short
              </button>
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium mb-2">Order Type</label>
              <div class="grid grid-cols-3 gap-2">
                <button v-for="type in ['market','limit','stop']" :key="type" @click="orderType = type"
                  :class="['py-2 px-3 rounded-lg text-sm font-medium transition-colors capitalize', orderType === type ? 'bg-primary text-primary-foreground' : 'bg-secondary/50 hover:bg-secondary']">
                  {{ type }}
                </button>
              </div>
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium mb-2">Amount</label>
              <input v-model="amount" type="number" placeholder="0.00" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
              <div class="flex gap-2 mt-2">
                <button v-for="p in ['25%','50%','75%','100%']" :key="p" class="flex-1 py-1.5 text-xs rounded bg-secondary/50 hover:bg-secondary transition-colors">{{ p }}</button>
              </div>
            </div>

            <div v-if="orderType !== 'market'" class="mb-4">
              <label class="block text-sm font-medium mb-2">Price</label>
              <input v-model="price" type="number" placeholder="0.00" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium mb-2">Leverage: 10x</label>
              <input type="range" min="1" max="100" value="10" class="w-full" />
              <div class="flex justify-between text-xs text-muted-foreground mt-1"><span>1x</span><span>100x</span></div>
            </div>

            <div class="mb-4 p-3 bg-secondary/30 rounded-lg">
              <div class="flex justify-between mb-1"><span class="text-sm text-muted-foreground">Total</span><span class="font-medium">$0.00</span></div>
              <div class="flex justify-between"><span class="text-sm text-muted-foreground">Available</span><span class="font-medium">$45,320.00</span></div>
            </div>

            <AppButton class="w-full" size="lg" :variant="tradeType === 'buy' ? 'primary' : 'danger'">
              {{ tradeType === 'buy' ? 'Buy' : 'Sell' }} {{ selectedPair }}
            </AppButton>
          </AppCard>

          <!-- Order Book -->
          <AppCard glass class="flex-1">
            <h3 class="text-lg font-bold mb-4">Order Book</h3>
            <div class="space-y-1">
              <div v-for="(ask, i) in orderBookAsks" :key="`ask-${i}`" class="flex justify-between text-sm py-1 hover:bg-destructive/10 cursor-pointer">
                <span class="price-down">${{ ask.price.toLocaleString() }}</span>
                <span class="text-muted-foreground">{{ ask.amount }}</span>
              </div>
              <div class="py-2 text-center font-bold text-primary border-y border-border">${{ currentMarket.price.toLocaleString() }}</div>
              <div v-for="(bid, i) in orderBookBids" :key="`bid-${i}`" class="flex justify-between text-sm py-1 hover:bg-accent/10 cursor-pointer">
                <span class="price-up">${{ bid.price.toLocaleString() }}</span>
                <span class="text-muted-foreground">{{ bid.amount }}</span>
              </div>
            </div>
          </AppCard>
        </div>
      </div>
    </div>
  </div>
</template>
