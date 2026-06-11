<script setup>
import { ref } from 'vue'
import { CheckCircle, Upload, User, MapPin, FileText, Camera } from '@lucide/vue'
import Navbar from '../components/Navbar.vue'
import AppCard from '../components/AppCard.vue'
import AppButton from '../components/AppButton.vue'

const currentStep = ref(1)
const formData = ref({ idType: '', idNumber: '', address: '', city: '', country: '', postalCode: '' })

const steps = [
  { id: 1, name: 'Personal Info', icon: User },
  { id: 2, name: 'ID Verification', icon: FileText },
  { id: 3, name: 'Selfie', icon: Camera },
  { id: 4, name: 'Address Proof', icon: MapPin },
]
</script>

<template>
  <div class="min-h-screen bg-background">
    <Navbar />
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold mb-2">KYC Verification</h1>
        <p class="text-muted-foreground">Verify your identity to unlock full trading features</p>
      </div>

      <!-- Steps -->
      <div class="mb-8">
        <div class="flex items-center justify-between mb-4">
          <template v-for="(step, index) in steps" :key="step.id">
            <div :class="['flex flex-col items-center', index < steps.length - 1 ? 'w-full' : '']">
              <div :class="['w-12 h-12 rounded-full flex items-center justify-center mb-2', currentStep > step.id ? 'bg-accent text-accent-foreground' : currentStep === step.id ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground']">
                <CheckCircle v-if="currentStep > step.id" class="w-6 h-6" />
                <component :is="step.icon" v-else class="w-6 h-6" />
              </div>
              <span :class="['text-sm text-center', currentStep === step.id ? 'text-foreground font-medium' : 'text-muted-foreground']">{{ step.name }}</span>
            </div>
            <div v-if="index < steps.length - 1" :class="['h-1 flex-1 mx-2 mt-6 rounded', currentStep > step.id ? 'bg-accent' : 'bg-secondary']" />
          </template>
        </div>
      </div>

      <AppCard glass>
        <!-- Step 1 -->
        <div v-if="currentStep === 1" class="space-y-6">
          <div>
            <h3 class="text-xl font-bold mb-2">Personal Information</h3>
            <p class="text-sm text-muted-foreground">Please provide your personal details</p>
          </div>
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">First Name</label>
              <input type="text" placeholder="John" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Last Name</label>
              <input type="text" placeholder="Doe" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">Date of Birth</label>
            <input type="date" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">Nationality</label>
            <select class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all">
              <option>Select country</option>
              <option>United States</option>
              <option>United Kingdom</option>
              <option>Canada</option>
              <option>Australia</option>
            </select>
          </div>
        </div>

        <!-- Step 2 -->
        <div v-if="currentStep === 2" class="space-y-6">
          <div>
            <h3 class="text-xl font-bold mb-2">ID Verification</h3>
            <p class="text-sm text-muted-foreground">Upload a valid government-issued ID</p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">ID Type</label>
            <select v-model="formData.idType" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all">
              <option value="">Select ID type</option>
              <option value="passport">Passport</option>
              <option value="drivers">Driver's License</option>
              <option value="national">National ID</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">ID Number</label>
            <input v-model="formData.idNumber" type="text" placeholder="Enter your ID number" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
          </div>
          <div v-for="label in ['Upload ID (Front)', 'Upload ID (Back)']" :key="label">
            <label class="block text-sm font-medium mb-2">{{ label }}</label>
            <div class="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <Upload class="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p class="font-medium mb-1">Click to upload or drag and drop</p>
              <p class="text-sm text-muted-foreground">PNG, JPG up to 10MB</p>
            </div>
          </div>
        </div>

        <!-- Step 3 -->
        <div v-if="currentStep === 3" class="space-y-6">
          <div>
            <h3 class="text-xl font-bold mb-2">Selfie Verification</h3>
            <p class="text-sm text-muted-foreground">Take a selfie holding your ID document</p>
          </div>
          <div class="bg-secondary/30 rounded-lg p-6">
            <h4 class="font-medium mb-4">Instructions:</h4>
            <ul class="space-y-2 text-sm text-muted-foreground">
              <li v-for="tip in ['Hold your ID next to your face', 'Make sure your face and ID are clearly visible', 'Ensure good lighting', 'Remove glasses and hat']" :key="tip" class="flex items-start gap-2">
                <CheckCircle class="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span>{{ tip }}</span>
              </li>
            </ul>
          </div>
          <div class="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer">
            <Camera class="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <p class="font-medium mb-1">Take Selfie</p>
            <p class="text-sm text-muted-foreground">Or upload from your device</p>
          </div>
        </div>

        <!-- Step 4 -->
        <div v-if="currentStep === 4" class="space-y-6">
          <div>
            <h3 class="text-xl font-bold mb-2">Address Verification</h3>
            <p class="text-sm text-muted-foreground">Provide proof of your residential address</p>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">Street Address</label>
            <input v-model="formData.address" type="text" placeholder="123 Main Street" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
          </div>
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">City</label>
              <input v-model="formData.city" type="text" placeholder="New York" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Postal Code</label>
              <input v-model="formData.postalCode" type="text" placeholder="10001" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">Country</label>
            <select v-model="formData.country" class="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all">
              <option value="">Select country</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium mb-2">Upload Proof of Address</label>
            <p class="text-sm text-muted-foreground mb-3">Utility bill, bank statement (not older than 3 months)</p>
            <div class="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <Upload class="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p class="font-medium mb-1">Click to upload or drag and drop</p>
              <p class="text-sm text-muted-foreground">PDF, PNG, JPG up to 10MB</p>
            </div>
          </div>
        </div>

        <div class="flex gap-3 mt-8 pt-6 border-t border-border">
          <AppButton v-if="currentStep > 1" variant="outline" @click="currentStep--">Back</AppButton>
          <AppButton class="ml-auto" @click="currentStep < 4 && currentStep++">
            {{ currentStep === 4 ? 'Submit for Review' : 'Continue' }}
          </AppButton>
        </div>
      </AppCard>

      <div class="mt-6 p-4 bg-secondary/30 border border-border rounded-lg">
        <h4 class="font-medium mb-2">Why do we need this?</h4>
        <p class="text-sm text-muted-foreground">KYC (Know Your Customer) verification is required by financial regulations to prevent fraud and money laundering. Your information is encrypted and stored securely.</p>
      </div>
    </div>
  </div>
</template>
