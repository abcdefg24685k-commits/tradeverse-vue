<script setup>
import { RouterLink } from 'vue-router'
import { TrendingUp, Home } from '@lucide/vue'
import AppButton from '../components/AppButton.vue'
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-accent/10">
    <div class="text-center max-w-md">
      <RouterLink to="/" class="inline-flex items-center gap-2 mb-8">
        <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <TrendingUp class="w-7 h-7 text-primary-foreground" />
        </div>
        <span class="text-2xl font-bold" style="background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
          TradeVerse
        </span>
      </RouterLink>

      <div class="mb-8">
        <h1 class="text-9xl font-bold mb-4" style="background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
          404
        </h1>
        <h2 class="text-3xl font-bold mb-3">Page Not Found</h2>
        <p class="text-muted-foreground">The page you're looking for doesn't exist or has been moved.</p>
      </div>

      <div class="flex flex-col sm:flex-row gap-3 justify-center">
        <RouterLink to="/">
          <AppButton variant="primary" size="lg">
            <Home class="w-4 h-4" />
            Go Home
          </AppButton>
        </RouterLink>
        <RouterLink to="/dashboard">
          <AppButton variant="outline" size="lg">Go to Dashboard</AppButton>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
