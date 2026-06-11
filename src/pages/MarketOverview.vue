<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Search, TrendingUp, TrendingDown, Star } from '@lucide/vue'
import Navbar from '../components/Navbar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'
import { marketData } from '../data/mockData.js'

const activeCategory = ref('all')
const searchQuery = ref('')

const categories = [
  { id: 'all', label: 'All Markets' },
  { id: 'crypto', label: 'Cryptocurrency' },
  { id: 'forex', label: 'Forex' },
  { id: 'stocks', label: 'Stocks' },
  { id: 'commodities', label: 'Commodities' },
  { id: 'indices', label: 'Indices' },
]

const filteredMarkets = computed(() =>
  marketData.filter(m => {
    const matchesCategory = activeCategory.value === 'all' || m.category === activeCategory.value
    const matchesSearch = m.symbol.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                          m.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesSearch
  })
)

const topGainers = computed(() => [...marketData].sort((a, b) => b.change24h - a.change24h).slice(0, 5))
const topLosers = computed(() => [...marketData].sort((a, b) => a.change24h - b.change24h).slice(0, 5))
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Market Overview</h1>
        <p class="text-muted-foreground">Real-time market data across 1000+ instruments</p>
      </div>

      <div class="flex flex-col md:flex-row gap-4 mb-6">
        <div class="flex-1 relative">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input v-model="searchQuery" type="text" placeholder="Search markets..."
            class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
        </div>
        <div class="flex gap-2 overflow-x-auto">
          <button v-for="cat in categories" :key="cat.id" @click="activeCategory = cat.id"
            :class="['px-4 py-2.5 rounded-lg whitespace-nowrap transition-colors', activeCategory === cat.id ? 'bg-primary text-primary-foreground' : 'bg-secondary/50 hover:bg-secondary']">
            {{ cat.label }}
          </button>
        </div>
      </div>

      <div class="grid md:grid-cols-2 gap-6 mb-8">
        <AppCard glass>
          <div class="flex items-center gap-2 mb-4">
            <TrendingUp class="w-5 h-5 text-accent" />
            <h3 class="text-xl font-bold">Top Gainers</h3>
          </div>
          <div class="space-y-2">
            <RouterLink v-for="market in topGainers" :key="market.symbol" to="/trade"
              class="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/30 transition-colors">
              <div>
                <div class="font-bold">{{ market.symbol }}</div>
                <div class="text-sm text-muted-foreground">{{ market.name }}</div>
              </div>
              <div class="text-right">
                <div class="font-bold">${{ market.price.toLocaleString() }}</div>
                <div class="text-sm price-up">+{{ market.change24h }}%</div>
              </div>
            </RouterLink>
          </div>
        </AppCard>

        <AppCard glass>
          <div class="flex items-center gap-2 mb-4">
            <TrendingDown class="w-5 h-5 text-destructive" />
            <h3 class="text-xl font-bold">Top Losers</h3>
          </div>
          <div class="space-y-2">
            <RouterLink v-for="market in topLosers" :key="market.symbol" to="/trade"
              class="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/30 transition-colors">
              <div>
                <div class="font-bold">{{ market.symbol }}</div>
                <div class="text-sm text-muted-foreground">{{ market.name }}</div>
              </div>
              <div class="text-right">
                <div class="font-bold">${{ market.price.toLocaleString() }}</div>
                <div class="text-sm price-down">{{ market.change24h }}%</div>
              </div>
            </RouterLink>
          </div>
        </AppCard>
      </div>

      <AppCard glass>
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-border">
                <th class="text-left py-4 px-4 text-sm font-medium text-muted-foreground"><Star class="w-4 h-4" /></th>
                <th class="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Symbol</th>
                <th class="text-left py-4 px-4 text-sm font-medium text-muted-foreground">Name</th>
                <th class="text-right py-4 px-4 text-sm font-medium text-muted-foreground">Price</th>
                <th class="text-right py-4 px-4 text-sm font-medium text-muted-foreground">24h Change</th>
                <th class="text-right py-4 px-4 text-sm font-medium text-muted-foreground">24h High</th>
                <th class="text-right py-4 px-4 text-sm font-medium text-muted-foreground">24h Low</th>
                <th class="text-right py-4 px-4 text-sm font-medium text-muted-foreground">Volume</th>
                <th class="text-right py-4 px-4 text-sm font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="market in filteredMarkets" :key="market.symbol" class="border-b border-border/50 hover:bg-secondary/20 transition-colors">
                <td class="py-4 px-4">
                  <button class="text-muted-foreground hover:text-primary transition-colors"><Star class="w-4 h-4" /></button>
                </td>
                <td class="py-4 px-4">
                  <div class="font-bold">{{ market.symbol }}</div>
                  <div class="text-xs text-muted-foreground capitalize">{{ market.category }}</div>
                </td>
                <td class="py-4 px-4 text-muted-foreground">{{ market.name }}</td>
                <td class="py-4 px-4 text-right font-medium">${{ market.price.toLocaleString() }}</td>
                <td :class="['py-4 px-4 text-right font-medium', market.change24h > 0 ? 'price-up' : 'price-down']">
                  {{ market.change24h > 0 ? '+' : '' }}{{ market.change24h }}%
                </td>
                <td class="py-4 px-4 text-right text-muted-foreground">${{ market.high24h.toLocaleString() }}</td>
                <td class="py-4 px-4 text-right text-muted-foreground">${{ market.low24h.toLocaleString() }}</td>
                <td class="py-4 px-4 text-right text-muted-foreground">{{ market.volume }}</td>
                <td class="py-4 px-4 text-right">
                  <RouterLink to="/trade"><AppButton variant="primary" size="sm">Trade</AppButton></RouterLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </AppCard>
    </div>
  </div>
</template>
