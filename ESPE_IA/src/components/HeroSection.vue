<script setup>
import { MapPin, ArrowRight, BookOpen, Microscope, Users, ChevronDown } from '@lucide/vue'
import AppPicture from './AppPicture.vue'
import { media } from '../assets/media'
</script>

<template>
  <section
    id="inicio"
    class="hero-section relative isolate flex min-h-[clamp(520px,58vw,680px)] items-end overflow-hidden bg-green-950 md:items-center"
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
      class="hero-wash absolute inset-0 -z-10 bg-gradient-to-r from-green-950/90 via-green-950/48 to-green-950/5"
      aria-hidden="true"
    ></div>
    <div
      class="absolute inset-0 -z-10 bg-gradient-to-t from-green-950/80 via-transparent to-transparent md:hidden"
      aria-hidden="true"
    ></div>

    <div class="container-page relative z-10 py-10 md:py-16">
      <div class="hero-copy max-w-[560px] rounded-[1.75rem] border border-green-100 bg-white p-6 shadow-2xl sm:p-9 lg:p-10">
        <p class="eyebrow hero-location">
          <MapPin class="h-4 w-4" aria-hidden="true" />
          Universidad de las Fuerzas Armadas · Campus Matriz
        </p>
        <h1
          class="mt-4 max-w-[12ch] text-[clamp(2.55rem,5.8vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-ink-900"
        >
          Innovación para la
          <span class="block text-green-700">excelencia.</span>
        </h1>
        <p class="mt-4 max-w-[48ch] text-[15px] leading-7 text-ink-500 sm:text-base">
          Formación de calidad, investigación e impacto social para impulsar el desarrollo del país.
        </p>
        <ul class="hero-pillars mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3" aria-label="Pilares de la ESPE">
          <li class="flex min-h-10 items-center gap-2 rounded-xl bg-green-50 px-3 text-xs font-bold text-green-800">
            <BookOpen class="h-4 w-4 shrink-0" aria-hidden="true" />
            Formación
          </li>
          <li class="flex min-h-10 items-center gap-2 rounded-xl bg-green-50 px-3 text-xs font-bold text-green-800">
            <Microscope class="h-4 w-4 shrink-0" aria-hidden="true" />
            Investigación
          </li>
          <li class="flex min-h-10 items-center gap-2 rounded-xl bg-green-50 px-3 text-xs font-bold text-green-800">
            <Users class="h-4 w-4 shrink-0" aria-hidden="true" />
            Comunidad
          </li>
        </ul>
        <div class="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href="#buscador" class="btn btn-primary flex-1">
            Explorar oferta académica
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href="#academico"
            class="btn btn-outline flex-1"
          >
            Conoce la ESPE
          </a>
        </div>
      </div>
    </div>

    <div class="hero-coordinate absolute bottom-7 right-[max(2rem,calc((100vw-1200px)/2))] z-10 hidden max-w-[17rem] rounded-2xl border border-white/25 bg-green-950/60 p-4 text-white shadow-xl backdrop-blur-md lg:block">
      <p class="text-[10px] font-extrabold uppercase tracking-[0.18em] text-green-200">Campus Matriz</p>
      <p class="mt-1 text-sm font-bold">Sangolquí · Ecuador</p>
      <p class="mt-2 text-xs leading-relaxed text-green-50/90">Un espacio para aprender, investigar y servir.</p>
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
