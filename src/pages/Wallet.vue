<script setup>
import { ref } from 'vue'
import { ArrowUpRight, ArrowDownLeft, RefreshCw, CreditCard, Building, Wallet as WalletIcon } from '@lucide/vue'
import Navbar from '../components/Navbar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'
import { recentTransactions } from '../data/mockData.js'

const activeTab = ref('deposit')
const amount = ref('')
const selectedMethod = ref('bank')

const paymentMethods = [
  { id: 'bank', name: 'Bank Transfer', icon: Building, fee: 'Free', time: '1-3 days' },
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, fee: '2.5%', time: 'Instant' },
  { id: 'crypto', name: 'Cryptocurrency', icon: WalletIcon, fee: 'Network fee', time: '10-30 min' },
]

const buttonLabel = { deposit: 'Deposit Funds', withdraw: 'Withdraw Funds', transfer: 'Transfer' }
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Wallet Management</h1>
        <p class="text-muted-foreground">Manage your funds and transactions</p>
      </div>

      <div class="grid md:grid-cols-3 gap-6 mb-8">
        <AppCard glass class="gradient-border">
          <div class="flex items-start justify-between mb-4">
            <div>
              <p class="text-sm text-muted-foreground mb-1">Total Balance</p>
              <h3 class="text-3xl font-bold">$87,452.50</h3>
            </div>
            <div class="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <WalletIcon class="w-6 h-6 text-primary" />
            </div>
          </div>
          <div class="flex gap-2">
            <AppButton variant="primary" size="sm" class="flex-1" @click="activeTab = 'deposit'">
              <ArrowDownLeft class="w-4 h-4" /> Deposit
            </AppButton>
            <AppButton variant="outline" size="sm" class="flex-1" @click="activeTab = 'withdraw'">
              <ArrowUpRight class="w-4 h-4" /> Withdraw
            </AppButton>
          </div>
        </AppCard>

        <AppCard glass>
          <p class="text-sm text-muted-foreground mb-1">Available</p>
          <h3 class="text-3xl font-bold text-accent">$45,320.00</h3>
          <p class="text-sm text-muted-foreground mt-2">For trading</p>
        </AppCard>

        <AppCard glass>
          <p class="text-sm text-muted-foreground mb-1">In Positions</p>
          <h3 class="text-3xl font-bold">$42,132.50</h3>
          <p class="text-sm text-muted-foreground mt-2">Locked in trades</p>
        </AppCard>
      </div>

      <div class="grid lg:grid-cols-2 gap-8">
        <AppCard glass>
          <div class="flex gap-2 mb-6">
            <button v-for="tab in ['deposit', 'withdraw', 'transfer']" :key="tab" @click="activeTab = tab"
              :class="['flex-1 py-3 rounded-lg font-medium transition-colors capitalize', activeTab === tab ? (tab === 'deposit' ? 'bg-accent text-accent-foreground' : 'bg-primary text-primary-foreground') : 'bg-secondary/50 hover:bg-secondary']">
              <component :is="tab === 'deposit' ? ArrowDownLeft : tab === 'withdraw' ? ArrowUpRight : RefreshCw" class="w-4 h-4 inline mr-2" />
              {{ tab }}
            </button>
          </div>

          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium mb-2">Payment Method</label>
              <div class="space-y-2">
                <button v-for="method in paymentMethods" :key="method.id" @click="selectedMethod = method.id"
                  :class="['w-full p-4 rounded-lg border transition-colors text-left', selectedMethod === method.id ? 'border-primary bg-primary/10' : 'border-border bg-secondary/30 hover:bg-secondary/50']">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <component :is="method.icon" class="w-5 h-5" />
                      <div>
                        <div class="font-medium">{{ method.name }}</div>
                        <div class="text-xs text-muted-foreground">Fee: {{ method.fee }} • {{ method.time }}</div>
                      </div>
                    </div>
                    <div :class="['w-4 h-4 rounded-full border-2', selectedMethod === method.id ? 'border-primary bg-primary' : 'border-border']" />
                  </div>
                </button>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium mb-2">Amount (USD)</label>
              <input v-model="amount" type="number" placeholder="0.00"
                class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
              <div class="flex gap-2 mt-2">
                <button v-for="preset in ['100', '500', '1000', '5000']" :key="preset" @click="amount = preset"
                  class="flex-1 py-2 text-sm rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                  ${{ preset }}
                </button>
              </div>
            </div>

            <template v-if="activeTab === 'withdraw'">
              <div>
                <label class="block text-sm font-medium mb-2">Bank Account</label>
                <select class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>Chase Bank - ****1234</option>
                  <option>Wells Fargo - ****5678</option>
                  <option>Add new account</option>
                </select>
              </div>
              <div class="p-4 bg-secondary/30 rounded-lg">
                <div class="flex justify-between mb-2">
                  <span class="text-sm text-muted-foreground">Withdrawal Amount</span>
                  <span class="font-medium">${{ amount || '0.00' }}</span>
                </div>
                <div class="flex justify-between mb-2">
                  <span class="text-sm text-muted-foreground">Fee</span>
                  <span class="font-medium">$0.00</span>
                </div>
                <div class="flex justify-between pt-2 border-t border-border">
                  <span class="font-medium">You will receive</span>
                  <span class="font-bold">${{ amount || '0.00' }}</span>
                </div>
              </div>
            </template>

            <AppButton class="w-full" size="lg">{{ buttonLabel[activeTab] }}</AppButton>
          </div>
        </AppCard>

        <AppCard glass>
          <h3 class="text-xl font-bold mb-6">Recent Transactions</h3>
          <div class="space-y-3">
            <div v-for="tx in recentTransactions" :key="tx.id" class="p-4 rounded-lg bg-secondary/30 border border-border">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-3">
                  <div :class="['w-10 h-10 rounded-lg flex items-center justify-center', tx.type === 'deposit' ? 'bg-accent/20' : tx.type === 'withdrawal' ? 'bg-primary/20' : 'bg-secondary']">
                    <ArrowDownLeft v-if="tx.type === 'deposit'" class="w-5 h-5 text-accent" />
                    <ArrowUpRight v-else-if="tx.type === 'withdrawal'" class="w-5 h-5 text-primary" />
                    <RefreshCw v-else class="w-5 h-5" />
                  </div>
                  <div>
                    <div class="font-medium capitalize">{{ tx.type }}</div>
                    <div class="text-sm text-muted-foreground">{{ tx.description }}</div>
                  </div>
                </div>
                <div class="text-right">
                  <div :class="['font-bold', tx.amount > 0 ? 'price-up' : 'price-down']">
                    {{ tx.amount > 0 ? '+' : '' }}${{ Math.abs(tx.amount).toLocaleString() }}
                  </div>
                  <div :class="['text-xs px-2 py-0.5 rounded inline-block', tx.status === 'completed' ? 'bg-accent/20 text-accent' : tx.status === 'pending' ? 'bg-primary/20 text-primary' : 'bg-destructive/20 text-destructive']">
                    {{ tx.status }}
                  </div>
                </div>
              </div>
              <div class="text-xs text-muted-foreground">{{ new Date(tx.timestamp).toLocaleString() }}</div>
            </div>
          </div>
        </AppCard>
      </div>
    </div>
  </div>
</template>
