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

      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <article
          v-for="(card, index) in researchCards"
          :key="card.title"
          v-reveal="{ delay: index * 90 }"
          class="card card-hover group flex flex-col overflow-hidden focus-within:ring-2 focus-within:ring-green-700 focus-within:ring-offset-2"
        >
          <div class="image-zoom aspect-[16/10] overflow-hidden bg-green-100">
            <AppPicture
              :img="media[card.imageKey]"
              :alt="card.alt"
              sizes="(min-width: 768px) 33vw, 100vw"
              class="h-full w-full"
            />
          </div>
          <div class="flex flex-1 flex-col p-6">
            <span class="icon-badge">
              <component :is="cardIcons[index]" class="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 class="mt-4 text-xl font-bold leading-snug text-ink-900">{{ card.title }}</h3>
            <p class="mt-2 flex-1 text-[15px] leading-relaxed text-ink-500">{{ card.description }}</p>
            <a
              href="https://www.espe.edu.ec/"
              target="_blank"
              rel="noopener"
              class="mt-5 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-bold text-green-700 transition-colors hover:text-green-800"
            >
              {{ card.linkLabel }}
              <ArrowRight
                class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
