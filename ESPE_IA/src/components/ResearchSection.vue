<script setup>
import { FlaskConical, Users, Microscope, ArrowRight } from '@lucide/vue'
import AppPicture from './AppPicture.vue'
import { media } from '../assets/media'
import { researchCards } from '../data/content'

const cardIcons = [FlaskConical, Users, Microscope]
</script>

<template>
  <section id="investigacion" class="bg-white py-16 md:py-24">
    <div class="container-page">
      <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between" v-reveal>
        <div class="max-w-2xl">
          <p class="eyebrow">Investigación e innovación</p>
          <h2 class="mt-3 text-[clamp(1.7rem,3.4vw,2.3rem)] font-extrabold leading-tight tracking-tight">
            Generamos conocimiento que
            <span class="text-green-700">transforma</span>
          </h2>
          <p class="mt-3 text-base leading-relaxed text-ink-500">
            Generamos conocimiento que transforma la sociedad ecuatoriana y la región.
          </p>
        </div>
        <a
          href="https://www.espe.edu.ec/"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-xl px-2 text-sm font-bold text-green-700 transition-colors hover:text-green-800 md:self-auto"
        >
          Conoce la investigación ESPE
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div class="research-layout mt-10 grid gap-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        <article
          class="research-feature group relative isolate flex min-h-[390px] flex-col justify-end overflow-hidden rounded-3xl bg-green-950 p-6 text-white shadow-card sm:min-h-[470px] sm:p-8"
          v-reveal
        >
          <AppPicture
            :img="media[researchCards[0].imageKey]"
            :alt="researchCards[0].alt"
            sizes="(min-width: 1024px) 54vw, 100vw"
            class="absolute inset-0 -z-20 h-full w-full"
            img-class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div class="absolute inset-0 -z-10 bg-gradient-to-t from-green-950 via-green-950/55 to-green-950/5" aria-hidden="true"></div>
          <div class="relative max-w-xl">
            <span class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-green-950/40 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-green-100 backdrop-blur-sm">
              <FlaskConical class="h-4 w-4" aria-hidden="true" />
              Investigación ESPE
            </span>
            <h3 class="mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)] font-extrabold leading-tight tracking-tight text-white">
              {{ researchCards[0].title }}
            </h3>
            <p class="mt-3 max-w-lg text-sm leading-relaxed text-green-50/90 sm:text-base">
              {{ researchCards[0].description }}
            </p>
            <a
              href="https://www.espe.edu.ec/"
              target="_blank"
              rel="noopener"
              class="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-4 font-bold text-green-800 transition-colors hover:bg-green-50"
            >
              {{ researchCards[0].linkLabel }}
              <ArrowRight class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </article>

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <article
            v-for="(card, index) in researchCards.slice(1)"
            :key="card.title"
            v-reveal="{ delay: (index + 1) * 90 }"
            class="card card-hover group flex min-h-[210px] flex-col overflow-hidden focus-within:ring-2 focus-within:ring-green-700 focus-within:ring-offset-2 sm:min-h-0 lg:flex-row"
          >
            <div class="image-zoom aspect-[16/9] overflow-hidden bg-green-100 sm:aspect-[4/3] lg:aspect-auto lg:w-[38%] lg:shrink-0">
              <AppPicture
                :img="media[card.imageKey]"
                :alt="card.alt"
                sizes="(min-width: 1024px) 18vw, (min-width: 640px) 50vw, 100vw"
                class="h-full w-full"
              />
            </div>
            <div class="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
              <span class="icon-badge h-10 w-10 rounded-xl">
                <component :is="cardIcons[index + 1]" class="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <h3 class="mt-3 text-lg font-bold leading-snug text-ink-900">{{ card.title }}</h3>
              <p class="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{{ card.description }}</p>
              <a
                href="https://www.espe.edu.ec/"
                target="_blank"
                rel="noopener"
                class="mt-3 inline-flex min-h-10 items-center gap-1.5 self-start text-sm font-bold text-green-700 transition-colors hover:text-green-800"
              >
                {{ card.linkLabel }}
                <ArrowRight class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
