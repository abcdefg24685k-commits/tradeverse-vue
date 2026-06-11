import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('../pages/LandingPage.vue') },
  { path: '/login', component: () => import('../pages/Login.vue') },
  { path: '/register', component: () => import('../pages/Register.vue') },
  { path: '/forgot-password', component: () => import('../pages/ForgotPassword.vue') },
  { path: '/2fa', component: () => import('../pages/TwoFactorAuth.vue') },
  { path: '/verify-email', component: () => import('../pages/EmailVerification.vue') },
  { path: '/dashboard', component: () => import('../pages/Dashboard.vue') },
  { path: '/trade', component: () => import('../pages/TradingTerminal.vue') },
  { path: '/markets', component: () => import('../pages/MarketOverview.vue') },
  { path: '/wallet', component: () => import('../pages/Wallet.vue') },
  { path: '/kyc', component: () => import('../pages/KYC.vue') },
  { path: '/copy-trading', component: () => import('../pages/CopyTrading.vue') },
  { path: '/analytics', component: () => import('../pages/Analytics.vue') },
  { path: '/profile', component: () => import('../pages/Profile.vue') },
  { path: '/:pathMatch(.*)*', component: () => import('../pages/NotFound.vue') },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
