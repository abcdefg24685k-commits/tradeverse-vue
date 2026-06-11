<script setup>
import { ref, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { LayoutDashboard, TrendingUp, BarChart3, Wallet, Users, Settings, Menu, X } from '@lucide/vue'
import AppButton from './AppButton.vue'

const route = useRoute()
const mobileMenuOpen = ref(false)

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/trade', label: 'Trade', icon: TrendingUp },
  { path: '/markets', label: 'Markets', icon: BarChart3 },
  { path: '/wallet', label: 'Wallet', icon: Wallet },
  { path: '/copy-trading', label: 'Copy Trading', icon: Users },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
]
</script>

<template>
  <nav class="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center gap-8">
          <RouterLink to="/dashboard" class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <TrendingUp class="w-5 h-5 text-primary-foreground" />
            </div>
            <span class="text-xl font-bold" style="background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
              TradeVerse
            </span>
          </RouterLink>

          <div class="hidden md:flex items-center gap-1">
            <RouterLink
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              :class="[
                'flex items-center gap-2 px-3 py-2 rounded-lg transition-colors',
                route.path === item.path
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
              ]"
            >
              <component :is="item.icon" class="w-4 h-4" />
              <span class="text-sm">{{ item.label }}</span>
            </RouterLink>
          </div>
        </div>

        <div class="hidden md:flex items-center gap-3">
          <RouterLink to="/profile">
            <AppButton variant="ghost" size="sm">
              <Settings class="w-4 h-4" />
            </AppButton>
          </RouterLink>
          <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-sm font-bold">
              JD
            </div>
            <div class="text-sm">
              <div class="font-medium">John Doe</div>
              <div class="text-xs text-muted-foreground">Pro Trader</div>
            </div>
          </div>
        </div>

        <button class="md:hidden" @click="mobileMenuOpen = !mobileMenuOpen">
          <X v-if="mobileMenuOpen" />
          <Menu v-else />
        </button>
      </div>
    </div>

    <div v-if="mobileMenuOpen" class="md:hidden border-t border-border">
      <div class="px-4 py-4 space-y-2">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          @click="mobileMenuOpen = false"
          :class="[
            'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
            route.path === item.path
              ? 'bg-primary/10 text-primary'
              : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
          ]"
        >
          <component :is="item.icon" class="w-5 h-5" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>
