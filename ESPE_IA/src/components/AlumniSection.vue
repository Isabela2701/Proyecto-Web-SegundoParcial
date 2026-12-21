<script setup>
import { ArrowRight } from '@lucide/vue'
import AppPicture from './AppPicture.vue'
import { media } from '../assets/media'
import { alumniCards } from '../data/content'
</script>

<template>
  <section id="alumni" class="relative isolate overflow-hidden bg-green-900 py-16 text-white md:py-24">
    <div
      class="pointer-events-none absolute -right-24 top-10 -z-10 h-80 w-80 rounded-full border-[28px] border-green-800/60"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-80 w-80 rounded-full border-[28px] border-green-800/50"
      aria-hidden="true"
    ></div>

    <div class="container-page">
      <div class="mx-auto max-w-2xl text-center" v-reveal>
        <p class="eyebrow justify-center text-green-200">Comunidad ESPE</p>
        <h2 class="mt-3 text-[clamp(1.7rem,3.4vw,2.3rem)] font-extrabold leading-tight tracking-tight">
          Historias de éxito <span class="text-green-300">Alumni ESPE</span>
        </h2>
        <p class="mt-3 text-base leading-relaxed text-green-50/90">
          Nuestros egresados transforman su entorno con innovación, liderazgo y compromiso social.
        </p>
      </div>

      <div class="mt-10 grid items-stretch gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="(alumni, index) in alumniCards"
          :key="alumni.name"
          v-reveal="{ delay: index * 80 }"
          class="card card-hover group flex flex-col overflow-hidden"
        >
          <div class="image-zoom aspect-[4/5] overflow-hidden bg-green-100">
            <AppPicture
              :img="media[alumni.imageKey]"
              :alt="alumni.alt"
              sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
              class="h-full w-full"
              img-class="h-full w-full object-cover object-[center_22%]"
            />
          </div>
          <div class="flex flex-1 flex-col p-5">
            <span class="text-4xl font-black leading-none text-green-200" aria-hidden="true">“</span>
            <h3 class="-mt-2 text-lg font-bold leading-snug text-ink-900">{{ alumni.name }}</h3>
            <p class="mt-1 text-sm font-bold leading-snug text-green-700">{{ alumni.degree }}</p>
            <p class="mt-3 text-sm leading-relaxed text-ink-500">{{ alumni.quote }}</p>
          </div>
        </article>
      </div>

      <div class="mt-10 flex justify-center" v-reveal>
        <a
          href="https://www.espe.edu.ec/"
          target="_blank"
          rel="noopener"
          class="btn btn-white"
        >
          Conoce más historias Alumni
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
