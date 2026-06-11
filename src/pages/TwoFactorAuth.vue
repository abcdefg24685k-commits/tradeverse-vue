<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { TrendingUp, Shield } from '@lucide/vue'
import AppButton from '../components/AppButton.vue'
import AppCard from '../components/AppCard.vue'

const router = useRouter()
const code = ref(['', '', '', '', '', ''])

function handleChange(index, value) {
  if (value.length <= 1 && /^\d*$/.test(value)) {
    code.value[index] = value
    if (value && index < 5) {
      document.getElementById(`code-${index + 1}`)?.focus()
    }
  }
}

function handleSubmit() {
  router.push('/dashboard')
}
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
        <div class="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
          <Shield class="w-8 h-8 text-primary" />
        </div>
        <h1 class="text-3xl font-bold mb-2">Two-Factor Authentication</h1>
        <p class="text-muted-foreground">Enter the 6-digit code from your authenticator app</p>
      </div>

      <AppCard glass>
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <div class="flex gap-2 justify-center">
            <input
              v-for="(digit, index) in code"
              :key="index"
              :id="`code-${index}`"
              type="text"
              inputmode="numeric"
              maxlength="1"
              :value="digit"
              @input="handleChange(index, $event.target.value)"
              required
              class="w-12 h-14 text-center text-2xl font-bold bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
            />
          </div>
          <AppButton type="submit" class="w-full" size="lg">Verify</AppButton>
          <div class="text-center">
            <button type="button" class="text-sm text-primary hover:underline">Didn't receive the code? Send again</button>
          </div>
        </form>
      </AppCard>

      <div class="mt-6 p-4 bg-secondary/30 border border-border rounded-lg">
        <p class="text-xs text-muted-foreground text-center">For security reasons, this code expires in 5 minutes</p>
      </div>
    </div>
  </div>
</template>
