<script setup>
import { ref, computed } from 'vue'
import { TrendingUp, Users, Award, Shield, Search } from '@lucide/vue'
import Navbar from '../components/Navbar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'
import { topTraders } from '../data/mockData.js'

const selectedTrader = ref(null)
const searchQuery = ref('')

const filteredTraders = computed(() =>
  topTraders.filter(t => t.name.toLowerCase().includes(searchQuery.value.toLowerCase()))
)
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Copy Trading</h1>
        <p class="text-muted-foreground">Follow successful traders and automatically copy their trades</p>
      </div>

      <div class="grid md:grid-cols-4 gap-6 mb-8">
        <AppCard v-for="stat in [
          { label: 'Active Traders', value: '1,247', icon: Users, color: 'primary' },
          { label: 'Avg. ROI', value: '+42.3%', icon: TrendingUp, color: 'accent', valueClass: 'text-accent' },
          { label: 'Total Copiers', value: '28,450', icon: Award, color: 'primary' },
          { label: 'Success Rate', value: '76.8%', icon: Shield, color: 'accent' },
        ]" :key="stat.label" glass>
          <div class="flex items-center gap-3">
            <div :class="`w-12 h-12 rounded-lg bg-${stat.color}/20 flex items-center justify-center`">
              <component :is="stat.icon" :class="`w-6 h-6 text-${stat.color}`" />
            </div>
            <div>
              <p class="text-sm text-muted-foreground">{{ stat.label }}</p>
              <h3 :class="['text-2xl font-bold', stat.valueClass]">{{ stat.value }}</h3>
            </div>
          </div>
        </AppCard>
      </div>

      <div class="mb-6 relative">
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input v-model="searchQuery" type="text" placeholder="Search traders..."
          class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AppCard v-for="trader in filteredTraders" :key="trader.id" glass class="hover:border-primary/50 transition-all cursor-pointer">
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center gap-3">
              <div class="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl font-bold">
                {{ trader.avatar }}
              </div>
              <div>
                <h3 class="font-bold text-lg">{{ trader.name }}</h3>
                <p class="text-sm text-muted-foreground">{{ trader.followers.toLocaleString() }} followers</p>
              </div>
            </div>
            <div :class="['px-2 py-1 rounded text-xs', trader.riskScore <= 3 ? 'bg-accent/20 text-accent' : trader.riskScore <= 6 ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive']">
              Risk {{ trader.riskScore }}/10
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4 mb-4">
            <div class="p-3 bg-secondary/30 rounded-lg">
              <p class="text-xs text-muted-foreground mb-1">ROI</p>
              <p class="font-bold text-accent text-lg">+{{ trader.roi }}%</p>
            </div>
            <div class="p-3 bg-secondary/30 rounded-lg">
              <p class="text-xs text-muted-foreground mb-1">Win Rate</p>
              <p class="font-bold text-lg">{{ trader.winRate }}%</p>
            </div>
            <div class="p-3 bg-secondary/30 rounded-lg">
              <p class="text-xs text-muted-foreground mb-1">Total Profit</p>
              <p class="font-bold text-sm">${{ (trader.totalProfit / 1000).toFixed(0) }}K</p>
            </div>
            <div class="p-3 bg-secondary/30 rounded-lg">
              <p class="text-xs text-muted-foreground mb-1">Copiers</p>
              <p class="font-bold text-sm">{{ trader.copiers.toLocaleString() }}</p>
            </div>
          </div>

          <div class="mb-4 p-3 bg-secondary/30 rounded-lg">
            <div class="flex justify-between text-sm mb-2">
              <span class="text-muted-foreground">Total Trades</span>
              <span class="font-medium">{{ trader.totalTrades.toLocaleString() }}</span>
            </div>
            <div class="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-primary to-accent" :style="{ width: `${trader.winRate}%` }" />
            </div>
          </div>

          <div class="flex gap-2">
            <AppButton variant="primary" class="flex-1" @click="selectedTrader = trader.id">Copy Trader</AppButton>
            <AppButton variant="outline">View Profile</AppButton>
          </div>
        </AppCard>
      </div>

      <!-- Modal -->
      <div v-if="selectedTrader" class="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <AppCard glass class="max-w-md w-full">
          <h3 class="text-2xl font-bold mb-4">Copy This Trader</h3>
          <p class="text-muted-foreground mb-6">Set your copy trading parameters</p>
          <div class="space-y-4 mb-6">
            <div>
              <label class="block text-sm font-medium mb-2">Investment Amount</label>
              <input type="number" placeholder="1000"
                class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
              <p class="text-xs text-muted-foreground mt-1">Minimum: $100</p>
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Stop Loss (%)</label>
              <input type="number" placeholder="10"
                class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Take Profit (%)</label>
              <input type="number" placeholder="50"
                class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
            </div>
          </div>
          <div class="flex gap-3">
            <AppButton variant="outline" class="flex-1" @click="selectedTrader = null">Cancel</AppButton>
            <AppButton variant="primary" class="flex-1" @click="selectedTrader = null">Start Copying</AppButton>
          </div>
        </AppCard>
      </div>
    </div>
  </div>
</template>
