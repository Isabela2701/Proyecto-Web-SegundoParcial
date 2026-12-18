<script setup>
import AnimatedNumber from './AnimatedNumber.vue'
import { metrics } from '../data/content'
</script>

<template>
  <section class="border-y border-green-100 bg-green-50/70 py-12 md:py-14" aria-label="Indicadores institucionales">
    <div class="container-page">
      <dl class="grid grid-cols-2 gap-x-4 gap-y-8 text-center lg:grid-cols-4">
        <div
          v-for="(metric, index) in metrics"
          :key="metric.label"
          v-reveal="{ delay: index * 80 }"
          class="flex flex-col-reverse items-center gap-2 lg:border-l lg:border-green-200 lg:first:border-l-0"
        >
          <dt class="text-sm font-medium text-ink-500">{{ metric.label }}</dt>
          <dd class="text-[clamp(2.1rem,4.2vw,3rem)] font-extrabold leading-none tracking-tight text-green-800">
            <AnimatedNumber v-if="metric.value" :value="metric.value" :suffix="metric.suffix" />
            <span v-else>{{ metric.text }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
