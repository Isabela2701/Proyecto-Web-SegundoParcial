<script setup>
import { ShieldCheck } from '@lucide/vue'
import AppPicture from './AppPicture.vue'
import { media } from '../assets/media'
import { certifications } from '../data/content'
</script>

<template>
  <section class="bg-white py-14 md:py-20" aria-labelledby="certificaciones-title">
    <div class="container-page">
      <div class="mx-auto max-w-3xl text-center" v-reveal>
        <p class="eyebrow justify-center">
          <ShieldCheck class="h-4 w-4" aria-hidden="true" />
          Calidad institucional
        </p>
        <h2
          id="certificaciones-title"
          class="mt-3 text-[clamp(1.7rem,3.4vw,2.3rem)] font-extrabold leading-tight tracking-tight"
        >
          Certificaciones y <span class="text-green-700">acreditaciones</span>
        </h2>
        <p class="mt-3 text-base leading-relaxed text-ink-500">
          La ESPE garantiza estándares internacionales de calidad en sus procesos académicos y
          administrativos.
        </p>
      </div>

      <div
        class="mx-auto mt-8 max-w-5xl rounded-2xl border border-green-100 bg-green-50/40 p-4 sm:p-6"
        v-reveal="{ delay: 100 }"
      >
        <AppPicture
          :img="media[certifications.imageKey]"
          :alt="certifications.alt"
          sizes="(min-width: 1280px) 1024px, 100vw"
          class="block w-full"
          img-class="mx-auto h-auto w-full object-contain"
        />
      </div>
    </div>
  </section>
</template>
