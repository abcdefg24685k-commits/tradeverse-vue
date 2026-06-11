<script setup>
defineProps({
  glass: { type: Boolean, default: false },
  gradient: { type: Boolean, default: false }
})
</script>

<template>
  <div
    :class="[
      'rounded-xl p-6',
      glass ? 'glass-card' : gradient ? 'gradient-border' : 'bg-card border border-border'
    ]"
  >
    <slot />
  </div>
</template>
