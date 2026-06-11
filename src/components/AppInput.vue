<script setup>
defineProps({
  label: { type: String, default: '' },
  error: { type: String, default: '' },
  modelValue: { type: String, default: '' }
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="w-full">
    <label v-if="label" class="block mb-2 text-sm text-foreground/80">{{ label }}</label>
    <input
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :class="[
        'w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-lg text-foreground',
        'placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50',
        'focus:border-primary transition-all'
      ]"
      v-bind="$attrs"
    />
    <p v-if="error" class="mt-1.5 text-sm text-destructive">{{ error }}</p>
  </div>
</template>
