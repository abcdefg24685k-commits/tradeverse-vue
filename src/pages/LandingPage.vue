<script setup>
import { RouterLink } from 'vue-router'
import { TrendingUp, Shield, Zap, Globe, Users, Award, ChevronRight, Star, Check } from '@lucide/vue'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js'
import AppButton from '../components/AppButton.vue'
import AppCard from '../components/AppCard.vue'
import { marketData } from '../data/mockData.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

const heroChartData = {
  labels: Array.from({ length: 50 }, (_, i) => i),
  datasets: [{
    data: Array.from({ length: 50 }, (_, i) => 64000 + Math.sin(i / 5) * 2000 + Math.random() * 500),
    borderColor: '#06b6d4', borderWidth: 2, fill: true,
    backgroundColor: 'rgba(6,182,212,0.1)', tension: 0.4, pointRadius: 0,
  }]
}
const heroChartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: '#0f1420', borderColor: 'rgba(148,163,184,0.15)', borderWidth: 1, bodyColor: '#e8eaed' } },
  scales: { x: { display: false }, y: { display: false } }
}

const features = [
  { icon: Shield, color: 'text-primary', title: 'Bank-Level Security', desc: 'Your funds are protected with multi-layer security, 2FA, and cold storage for crypto assets.' },
  { icon: Zap, color: 'text-accent', title: 'Lightning Fast Execution', desc: 'Execute trades in milliseconds with our advanced matching engine and direct market access.' },
  { icon: Globe, color: 'text-primary', title: '1000+ Markets', desc: 'Trade Forex, Crypto, Stocks, Commodities, and Indices all in one platform.' },
  { icon: Users, color: 'text-accent', title: 'Copy Trading', desc: 'Follow and copy successful traders automatically. Learn while you earn.' },
  { icon: Award, color: 'text-primary', title: 'Regulated & Licensed', desc: 'Fully regulated by tier-1 financial authorities. Your capital is segregated and protected.' },
  { icon: TrendingUp, color: 'text-accent', title: 'Advanced Analytics', desc: 'Professional charts, 100+ indicators, and real-time market data for informed decisions.' },
]

const plans = [
  { name: 'Demo', price: 'Free', desc: 'Practice with virtual funds', features: ['$100,000 virtual funds', 'All markets access', 'Real-time data', 'Educational resources'], variant: 'outline', popular: false },
  { name: 'Standard', price: '$100', desc: 'Minimum deposit', features: ['Up to 1:100 leverage', '0.1 pip spreads', 'No commissions', '24/7 support'], variant: 'primary', popular: true },
  { name: 'Pro', price: '$10,000', desc: 'Minimum deposit', features: ['Up to 1:500 leverage', '0 pip spreads', 'Priority execution', 'Dedicated account manager'], variant: 'outline', popular: false },
]
</script>

<template>
  <div class="min-h-screen bg-background">
    <!-- Header -->
    <header class="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <TrendingUp class="w-5 h-5 text-primary-foreground" />
            </div>
            <span class="text-xl font-bold" style="background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
              TradeVerse
            </span>
          </div>
          <nav class="hidden md:flex items-center gap-8">
            <a v-for="link in ['Features', 'Markets', 'About']" :key="link" :href="`#${link.toLowerCase()}`" class="text-sm text-muted-foreground hover:text-foreground transition-colors">{{ link }}</a>
            <RouterLink to="/login"><AppButton variant="ghost" size="sm">Login</AppButton></RouterLink>
            <RouterLink to="/register"><AppButton variant="primary" size="sm">Get Started</AppButton></RouterLink>
          </nav>
        </div>
      </div>
    </header>

    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-8">
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Star class="w-4 h-4 text-primary fill-primary" />
              <span class="text-sm text-primary">Trusted by 2M+ traders worldwide</span>
            </div>
            <h1 class="text-5xl lg:text-6xl font-bold leading-tight">
              Trade Global Markets with
              <span style="background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;"> Confidence</span>
            </h1>
            <p class="text-xl text-muted-foreground">Access 1000+ markets including Forex, Crypto, Stocks, and Commodities. Trade with leverage, advanced charts, and institutional-grade execution.</p>
            <div class="flex flex-col sm:flex-row gap-4">
              <RouterLink to="/register"><AppButton size="lg" class="w-full sm:w-auto">Start Trading <ChevronRight class="w-5 h-5" /></AppButton></RouterLink>
              <RouterLink to="/register"><AppButton variant="outline" size="lg" class="w-full sm:w-auto">Open Demo Account</AppButton></RouterLink>
            </div>
            <div class="flex items-center gap-8 pt-4">
              <div><div class="text-3xl font-bold text-primary">$45B+</div><div class="text-sm text-muted-foreground">Daily Volume</div></div>
              <div><div class="text-3xl font-bold text-accent">0.01s</div><div class="text-sm text-muted-foreground">Avg Execution</div></div>
              <div><div class="text-3xl font-bold text-primary">24/7</div><div class="text-sm text-muted-foreground">Support</div></div>
            </div>
          </div>
          <AppCard glass class="p-6">
            <div class="space-y-4">
              <div class="flex items-center justify-between">
                <div>
                  <div class="text-sm text-muted-foreground">BTC/USD</div>
                  <div class="text-3xl font-bold">$64,250.50</div>
                  <div class="text-sm text-accent">+3.42%</div>
                </div>
                <div class="text-right">
                  <div class="text-sm text-muted-foreground">24h Volume</div>
                  <div class="text-lg font-bold">$24.5B</div>
                </div>
              </div>
              <div class="h-64"><Line :data="heroChartData" :options="heroChartOptions" /></div>
            </div>
          </AppCard>
        </div>
      </div>
    </section>

    <!-- Market Ticker -->
    <section class="border-y border-border bg-card/50 py-4">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center gap-8 overflow-x-auto">
          <div v-for="market in marketData.slice(0, 6)" :key="market.symbol" class="flex items-center gap-3 min-w-fit">
            <div class="text-sm font-medium">{{ market.symbol }}</div>
            <div class="text-sm">${{ market.price.toLocaleString() }}</div>
            <div :class="['text-sm', market.change24h > 0 ? 'price-up' : 'price-down']">
              {{ market.change24h > 0 ? '+' : '' }}{{ market.change24h }}%
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold mb-4">Why Choose TradeVerse</h2>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">Professional trading platform built for both beginners and experienced traders</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AppCard v-for="f in features" :key="f.title" glass>
            <component :is="f.icon" :class="`w-12 h-12 ${f.color} mb-4`" />
            <h3 class="text-xl font-bold mb-2">{{ f.title }}</h3>
            <p class="text-muted-foreground">{{ f.desc }}</p>
          </AppCard>
        </div>
      </div>
    </section>

    <!-- Statistics -->
    <section class="py-20 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-8 text-center">
          <div v-for="stat in [{ v: '2M+', c: 'text-primary', l: 'Active Traders' }, { v: '$45B+', c: 'text-accent', l: 'Daily Trading Volume' }, { v: '150+', c: 'text-primary', l: 'Countries Supported' }, { v: '99.9%', c: 'text-accent', l: 'Uptime' }]" :key="stat.l">
            <div :class="`text-4xl font-bold ${stat.c} mb-2`">{{ stat.v }}</div>
            <div class="text-muted-foreground">{{ stat.l }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold mb-4">Choose Your Account</h2>
          <p class="text-xl text-muted-foreground">Start with demo or go live</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div v-for="plan in plans" :key="plan.name" class="relative">
            <AppCard :gradient="plan.popular" :class="plan.popular ? 'border-2 border-primary' : ''">
              <div v-if="plan.popular" class="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm">Most Popular</div>
              <div class="text-center space-y-4">
                <h3 class="text-2xl font-bold">{{ plan.name }}</h3>
                <div class="text-5xl font-bold">{{ plan.price }}</div>
                <p class="text-muted-foreground">{{ plan.desc }}</p>
                <ul class="space-y-3 text-left">
                  <li v-for="feat in plan.features" :key="feat" class="flex items-center gap-2">
                    <Check class="w-5 h-5 text-accent" /><span>{{ feat }}</span>
                  </li>
                </ul>
                <RouterLink to="/register" class="block">
                  <AppButton :variant="plan.variant" class="w-full">{{ plan.popular ? 'Start Trading' : 'Get Started' }}</AppButton>
                </RouterLink>
              </div>
            </AppCard>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-border bg-card/50 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div class="flex items-center gap-2 mb-4">
              <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <TrendingUp class="w-5 h-5 text-primary-foreground" />
              </div>
              <span class="text-xl font-bold">TradeVerse</span>
            </div>
            <p class="text-sm text-muted-foreground">Professional trading platform for global markets. Trade with confidence.</p>
          </div>
          <div v-for="col in [
            { title: 'Products', links: ['Trading Platform', 'Mobile App', 'API', 'Copy Trading'] },
            { title: 'Company', links: ['About Us', 'Careers', 'Legal', 'Privacy'] },
            { title: 'Support', links: ['Help Center', 'Contact Us', 'Trading Guide', 'FAQ'] },
          ]" :key="col.title">
            <h4 class="font-bold mb-4">{{ col.title }}</h4>
            <ul class="space-y-2 text-sm text-muted-foreground">
              <li v-for="link in col.links" :key="link"><a href="#" class="hover:text-foreground">{{ link }}</a></li>
            </ul>
          </div>
        </div>
        <div class="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2026 TradeVerse. All rights reserved. Trading involves risk. Past performance is not indicative of future results.</p>
        </div>
      </div>
    </footer>
  </div>
</template>
