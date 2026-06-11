<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { TrendingUp, Mail, ArrowLeft } from '@lucide/vue'
import AppButton from '../components/AppButton.vue'
import AppCard from '../components/AppCard.vue'

const email = ref('')
const submitted = ref(false)

function handleSubmit() {
  submitted.value = true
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
        <h1 class="text-3xl font-bold mb-2">Reset Password</h1>
        <p class="text-muted-foreground">
          {{ submitted ? 'Check your email for reset instructions' : 'Enter your email to receive a password reset link' }}
        </p>
      </div>

      <AppCard glass>
        <form v-if="!submitted" @submit.prevent="handleSubmit" class="space-y-6">
          <div>
            <label class="block text-sm font-medium mb-2">Email Address</label>
            <div class="relative">
              <Mail class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input v-model="email" type="email" placeholder="your@email.com" required
                class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
            </div>
          </div>
          <AppButton type="submit" class="w-full" size="lg">Send Reset Link</AppButton>
        </form>

        <div v-else class="text-center space-y-6">
          <div class="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto">
            <Mail class="w-8 h-8 text-accent" />
          </div>
          <div>
            <p class="text-muted-foreground mb-4">
              We've sent a password reset link to <span class="text-foreground font-medium">{{ email }}</span>
            </p>
            <p class="text-sm text-muted-foreground">
              Didn't receive the email? Check your spam folder or
              <button @click="submitted = false" class="text-primary hover:underline">try again</button>
            </p>
          </div>
        </div>
      </AppCard>

      <RouterLink to="/login" class="flex items-center justify-center gap-2 mt-6 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft class="w-4 h-4" />
        Back to login
      </RouterLink>
    </div>
  </div>
</template>
