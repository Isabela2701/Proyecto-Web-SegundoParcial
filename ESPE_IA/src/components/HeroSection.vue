<script setup>
import { MapPin, ArrowRight, Play, ChevronDown } from '@lucide/vue'
import AppPicture from './AppPicture.vue'
import { media } from '../assets/media'
</script>

<template>
  <section
    id="inicio"
    class="relative isolate flex min-h-[clamp(480px,64vw,600px)] items-end overflow-hidden bg-green-950 md:items-center"
    aria-label="Campus Matriz Sangolquí"
  >
    <div class="absolute inset-0 -z-20">
      <AppPicture
        :img="media.hero"
        alt="Vista aérea de la matriz de la ESPE en Sangolquí"
        sizes="100vw"
        eager
        class="hero-zoom h-full w-full"
        img-class="h-full w-full object-cover object-[center_48%]"
      />
    </div>
    <div
      class="absolute inset-0 -z-10 bg-gradient-to-r from-green-950/90 via-green-950/55 to-green-950/10"
      aria-hidden="true"
    ></div>
    <div
      class="absolute inset-0 -z-10 bg-gradient-to-t from-green-950/80 via-transparent to-transparent md:hidden"
      aria-hidden="true"
    ></div>

    <div class="container-page relative z-10 py-10 md:py-16">
      <div class="hero-copy max-w-[440px] rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
        <p class="eyebrow">
          <MapPin class="h-4 w-4" aria-hidden="true" />
          Campus Matriz
        </p>
        <h1
          class="mt-3 text-[clamp(2rem,5vw,2.6rem)] font-extrabold leading-[1.05] tracking-tight text-ink-900"
        >
          Matriz
          <span class="block text-green-700">Sangolquí</span>
        </h1>
        <p class="mt-3 text-[15px] leading-relaxed text-ink-500">
          Universidad de las Fuerzas Armadas ESPE. Formamos profesionales íntegros con excelencia
          académica, investigación e impacto social.
        </p>
        <div class="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="#buscador" class="btn btn-primary flex-1">
            Explorar matriz
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="https://www.espe.edu.ec/"
            target="_blank"
            rel="noopener"
            class="btn btn-outline flex-1"
          >
            <Play class="h-4 w-4" aria-hidden="true" />
            Tour virtual 360°
          </a>
        </div>
      </div>
    </div>

    <a
      href="#buscador"
      class="absolute bottom-4 left-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 place-items-center rounded-full border-2 border-green-700 bg-white/95 text-green-700 shadow-lg transition-colors hover:bg-green-50 md:grid"
      aria-label="Bajar a la oferta académica"
    >
      <ChevronDown class="float-soft h-5 w-5" aria-hidden="true" />
    </a>
  </section>
</template>
