<script setup>
import { useRouter, RouterLink } from 'vue-router'
import { TrendingUp, Mail, CheckCircle } from '@lucide/vue'
import AppButton from '../components/AppButton.vue'
import AppCard from '../components/AppCard.vue'

const router = useRouter()
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-accent/10">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <RouterLink to="/" class="inline-flex items-center gap-2 mb-4">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <TrendingUp class="w-7 h-7 text-primary-foreground" />
          </div>
          <span class="text-2xl font-bold" style="background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
            TradeVerse
          </span>
        </RouterLink>
      </div>

      <AppCard glass>
        <div class="text-center space-y-6">
          <div class="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto">
            <Mail class="w-10 h-10 text-accent" />
          </div>
          <div>
            <h1 class="text-2xl font-bold mb-2">Verify Your Email</h1>
            <p class="text-muted-foreground">
              We've sent a verification link to your email address.
              Please check your inbox and click the link to verify your account.
            </p>
          </div>

          <div class="space-y-3 pt-4">
            <div v-for="step in [
              { title: 'Check your inbox', desc: 'Look for an email from TradeVerse' },
              { title: 'Click the verification link', desc: 'This will activate your account' },
              { title: 'Start trading', desc: 'Access your dashboard and begin' }
            ]" :key="step.title" class="flex items-center gap-3 p-3 bg-secondary/30 rounded-lg text-left">
              <CheckCircle class="w-5 h-5 text-accent flex-shrink-0" />
              <div class="text-sm">
                <div class="font-medium">{{ step.title }}</div>
                <div class="text-muted-foreground">{{ step.desc }}</div>
              </div>
            </div>
          </div>

          <div class="pt-4">
            <p class="text-sm text-muted-foreground mb-4">Didn't receive the email?</p>
            <div class="flex gap-3">
              <AppButton variant="outline" class="flex-1">Resend Email</AppButton>
              <AppButton variant="primary" class="flex-1" @click="router.push('/dashboard')">Continue</AppButton>
            </div>
          </div>
        </div>
      </AppCard>

      <div class="mt-6 p-4 bg-secondary/30 border border-border rounded-lg">
        <p class="text-xs text-muted-foreground text-center">Having trouble? Contact our support team at support@tradeverse.com</p>
      </div>
    </div>
  </div>
</template>
