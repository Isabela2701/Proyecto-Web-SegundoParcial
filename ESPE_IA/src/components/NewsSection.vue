<script setup>
import { ArrowUpRight, CalendarDays } from '@lucide/vue'
import AppPicture from './AppPicture.vue'
import { media } from '../assets/media'
import { newsCards } from '../data/content'
</script>

<template>
  <section id="noticias" class="bg-white py-16 md:py-24">
    <div class="container-page">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" v-reveal>
        <div>
          <p class="eyebrow">Actualidad</p>
          <h2 class="mt-3 text-[clamp(1.7rem,3.4vw,2.3rem)] font-extrabold leading-tight tracking-tight">
            Noticias <span class="text-green-700">ESPE</span>
          </h2>
        </div>
        <a
          href="https://www.espe.edu.ec/"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded-xl px-2 text-sm font-bold text-green-700 transition-colors hover:text-green-800 sm:self-auto"
        >
          Ver todas las noticias
          <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <article
          v-for="(news, index) in newsCards"
          :key="news.title"
          v-reveal="{ delay: index * 90 }"
          class="card card-hover group relative flex flex-col overflow-hidden focus-within:ring-2 focus-within:ring-green-700 focus-within:ring-offset-2"
        >
          <div class="image-zoom aspect-[16/10] overflow-hidden bg-green-100">
            <AppPicture
              :img="media[news.imageKey]"
              :alt="news.alt"
              sizes="(min-width: 768px) 33vw, 100vw"
              class="h-full w-full"
            />
          </div>
          <div class="flex flex-1 flex-col p-5">
            <span class="text-[11px] font-extrabold uppercase tracking-[0.14em] text-green-700">
              Noticias
            </span>
            <h3 class="mt-2 text-lg font-bold leading-snug text-ink-900">
              <a
                href="https://www.espe.edu.ec/"
                target="_blank"
                rel="noopener"
                class="after:absolute after:inset-0 after:content-[''] group-hover:text-green-700"
              >
                {{ news.title }}
              </a>
            </h3>
            <div class="mt-4 flex items-center justify-between gap-3 pt-1 text-xs text-ink-500">
              <time :datetime="news.iso" class="inline-flex items-center gap-1.5">
                <CalendarDays class="h-4 w-4 text-green-700" aria-hidden="true" />
                {{ news.date }}
              </time>
              <span
                class="inline-flex items-center gap-1 font-bold text-green-700"
                aria-hidden="true"
              >
                Leer
                <ArrowUpRight class="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
