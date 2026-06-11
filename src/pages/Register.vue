<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { TrendingUp, Mail, Lock, User, Phone } from '@lucide/vue'
import AppButton from '../components/AppButton.vue'
import AppCard from '../components/AppCard.vue'

const router = useRouter()

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

function handleSubmit() {
  router.push('/verify-email')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/10 via-background to-accent/10">
    <div class="w-full max-w-2xl">

      <!-- Header -->
      <div class="text-center mb-8">
        <RouterLink to="/" class="inline-flex items-center gap-2 mb-4">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <TrendingUp class="w-7 h-7 text-primary-foreground" />
          </div>
          <span class="text-2xl font-bold" style="background: linear-gradient(to right, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
            TradeVerse
          </span>
        </RouterLink>
        <h1 class="text-3xl font-bold mb-2">Create Your Account</h1>
        <p class="text-muted-foreground">Start trading in minutes</p>
      </div>

      <!-- Form Card -->
      <AppCard glass>
        <form @submit.prevent="handleSubmit" class="space-y-6">

          <!-- Name Row -->
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">First Name</label>
              <div class="relative">
                <User class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  v-model="formData.firstName"
                  type="text"
                  placeholder="John"
                  required
                  class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Last Name</label>
              <div class="relative">
                <User class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  v-model="formData.lastName"
                  type="text"
                  placeholder="Doe"
                  required
                  class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
            </div>
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-medium mb-2">Email Address</label>
            <div class="relative">
              <Mail class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                v-model="formData.email"
                type="email"
                placeholder="your@email.com"
                required
                class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
          </div>

          <!-- Phone -->
          <div>
            <label class="block text-sm font-medium mb-2">Phone Number</label>
            <div class="relative">
              <Phone class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                v-model="formData.phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                required
                class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
          </div>

          <!-- Password Row -->
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">Password</label>
              <div class="relative">
                <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  v-model="formData.password"
                  type="password"
                  placeholder="••••••••"
                  required
                  class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Confirm Password</label>
              <div class="relative">
                <Lock class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  v-model="formData.confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  required
                  class="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                />
              </div>
            </div>
          </div>

          <!-- Agreements -->
          <div class="space-y-3">
            <label class="flex items-start gap-2">
              <input
                type="checkbox"
                required
                class="mt-1 w-4 h-4 rounded border-border bg-secondary/50 text-primary focus:ring-primary/50"
              />
              <span class="text-sm text-muted-foreground">
                I agree to the
                <a href="#" class="text-primary hover:underline">Terms of Service</a>
                and
                <a href="#" class="text-primary hover:underline">Privacy Policy</a>
              </span>
            </label>
            <label class="flex items-start gap-2">
              <input
                type="checkbox"
                required
                class="mt-1 w-4 h-4 rounded border-border bg-secondary/50 text-primary focus:ring-primary/50"
              />
              <span class="text-sm text-muted-foreground">
                I acknowledge the risks involved in trading and that I may lose my entire investment
              </span>
            </label>
          </div>

          <AppButton type="submit" size="lg" class="w-full">
            Create Account
          </AppButton>

        </form>
      </AppCard>

      <p class="text-center mt-6 text-sm text-muted-foreground">
        Already have an account?
        <RouterLink to="/login" class="text-primary hover:underline">Sign in</RouterLink>
      </p>

    </div>
  </div>
</template>
