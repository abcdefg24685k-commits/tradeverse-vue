<script setup>
import { ref } from 'vue'
import { User, Shield, Bell, CreditCard, Smartphone, Globe } from '@lucide/vue'
import Navbar from '../components/Navbar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'
import AppInput from '../components/AppInput.vue'

const activeTab = ref('personal')

const tabs = [
  { id: 'personal', label: 'Personal Info', icon: User },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'payment', label: 'Payment Methods', icon: CreditCard },
]

const notifications = [
  { key: 'trade', label: 'Trade Alerts', desc: 'Get notified about your open positions', defaultOn: true },
  { key: 'price', label: 'Price Alerts', desc: 'Market price movements and updates', defaultOn: true },
  { key: 'deposit', label: 'Deposit & Withdrawal', desc: 'Transaction confirmations and updates', defaultOn: true },
  { key: 'marketing', label: 'Marketing & Updates', desc: 'News, features, and promotional content', defaultOn: false },
]
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold mb-2">Account Settings</h1>
        <p class="text-muted-foreground">Manage your account preferences and security</p>
      </div>

      <div class="grid lg:grid-cols-[280px,1fr] gap-8">
        <!-- Sidebar -->
        <div>
          <AppCard glass>
            <div class="flex flex-col items-center mb-6">
              <div class="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold mb-3">JD</div>
              <h3 class="text-xl font-bold">John Doe</h3>
              <p class="text-sm text-muted-foreground">john.doe@email.com</p>
              <div class="mt-3 px-3 py-1 bg-accent/20 text-accent rounded-full text-sm">Verified Account</div>
            </div>
            <div class="space-y-2">
              <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id"
                :class="['w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors', activeTab === tab.id ? 'bg-primary text-primary-foreground' : 'hover:bg-secondary/50']">
                <component :is="tab.icon" class="w-5 h-5" />
                <span>{{ tab.label }}</span>
              </button>
            </div>
          </AppCard>
        </div>

        <!-- Content -->
        <AppCard glass>
          <!-- Personal Info -->
          <div v-if="activeTab === 'personal'" class="space-y-6">
            <div>
              <h3 class="text-2xl font-bold mb-2">Personal Information</h3>
              <p class="text-sm text-muted-foreground">Update your personal details</p>
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <AppInput label="First Name" model-value="John" />
              <AppInput label="Last Name" model-value="Doe" />
            </div>
            <AppInput label="Email Address" type="email" model-value="john.doe@email.com" />
            <AppInput label="Phone Number" type="tel" model-value="+1 (555) 123-4567" />
            <div class="grid md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium mb-2">Country</label>
                <select class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all">
                  <option>United States</option><option>United Kingdom</option><option>Canada</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium mb-2">Language</label>
                <select class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all">
                  <option>English</option><option>Spanish</option><option>French</option>
                </select>
              </div>
            </div>
            <div class="pt-4"><AppButton variant="primary">Save Changes</AppButton></div>
          </div>

          <!-- Security -->
          <div v-if="activeTab === 'security'" class="space-y-6">
            <div>
              <h3 class="text-2xl font-bold mb-2">Security Settings</h3>
              <p class="text-sm text-muted-foreground">Manage your account security</p>
            </div>
            <div class="space-y-4">
              <div v-for="item in [
                { icon: Shield, color: 'accent', title: 'Two-Factor Authentication', desc: 'Add an extra layer of security', checked: true },
                { icon: Smartphone, color: 'primary', title: 'SMS Notifications', desc: 'Receive alerts via SMS', checked: false }
              ]" :key="item.title" class="p-4 bg-secondary/30 rounded-lg">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <div :class="`w-12 h-12 rounded-lg bg-${item.color}/20 flex items-center justify-center`">
                      <component :is="item.icon" :class="`w-6 h-6 text-${item.color}`" />
                    </div>
                    <div>
                      <h4 class="font-medium">{{ item.title }}</h4>
                      <p class="text-sm text-muted-foreground">{{ item.desc }}</p>
                    </div>
                  </div>
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" class="sr-only peer" :checked="item.checked" />
                    <div class="w-11 h-6 bg-secondary peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>
            </div>
            <div>
              <h4 class="font-medium mb-4">Change Password</h4>
              <div class="space-y-4">
                <AppInput label="Current Password" type="password" placeholder="••••••••" />
                <AppInput label="New Password" type="password" placeholder="••••••••" />
                <AppInput label="Confirm New Password" type="password" placeholder="••••••••" />
              </div>
            </div>
            <div class="pt-4"><AppButton variant="primary">Update Security Settings</AppButton></div>
            <div class="pt-4 border-t border-border">
              <h4 class="font-medium mb-4">Active Sessions</h4>
              <div class="p-4 bg-secondary/30 rounded-lg">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <Globe class="w-5 h-5 text-muted-foreground" />
                    <div>
                      <div class="font-medium">Chrome on Windows</div>
                      <div class="text-sm text-muted-foreground">New York, USA • Current session</div>
                    </div>
                  </div>
                  <div class="px-3 py-1 bg-accent/20 text-accent rounded text-sm">Active</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Notifications -->
          <div v-if="activeTab === 'notifications'" class="space-y-6">
            <div>
              <h3 class="text-2xl font-bold mb-2">Notification Preferences</h3>
              <p class="text-sm text-muted-foreground">Choose what updates you want to receive</p>
            </div>
            <div class="space-y-4">
              <div v-for="notif in notifications" :key="notif.key" class="p-4 bg-secondary/30 rounded-lg">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-medium">{{ notif.label }}</h4>
                  <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" class="sr-only peer" :checked="notif.defaultOn" />
                    <div class="w-11 h-6 bg-secondary peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                <p class="text-sm text-muted-foreground">{{ notif.desc }}</p>
              </div>
            </div>
            <div class="pt-4"><AppButton variant="primary">Save Preferences</AppButton></div>
          </div>

          <!-- Payment Methods -->
          <div v-if="activeTab === 'payment'" class="space-y-6">
            <div>
              <h3 class="text-2xl font-bold mb-2">Payment Methods</h3>
              <p class="text-sm text-muted-foreground">Manage your linked payment methods</p>
            </div>
            <div class="space-y-3">
              <div class="p-4 bg-secondary/30 rounded-lg border-2 border-primary">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <CreditCard class="w-8 h-8 text-primary" />
                    <div>
                      <div class="font-medium">Visa ending in 1234</div>
                      <div class="text-sm text-muted-foreground">Expires 12/26</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <div class="px-3 py-1 bg-primary/20 text-primary rounded text-sm">Default</div>
                    <AppButton variant="outline" size="sm">Remove</AppButton>
                  </div>
                </div>
              </div>
              <div class="p-4 bg-secondary/30 rounded-lg">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <CreditCard class="w-8 h-8 text-muted-foreground" />
                    <div>
                      <div class="font-medium">Mastercard ending in 5678</div>
                      <div class="text-sm text-muted-foreground">Expires 09/27</div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2">
                    <AppButton variant="outline" size="sm">Set Default</AppButton>
                    <AppButton variant="outline" size="sm">Remove</AppButton>
                  </div>
                </div>
              </div>
            </div>
            <AppButton variant="primary">Add Payment Method</AppButton>
          </div>
        </AppCard>
      </div>
    </div>
  </div>
</template>
