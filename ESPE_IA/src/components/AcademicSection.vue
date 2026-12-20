<script setup>
import { ref } from 'vue'
import {
  GraduationCap,
  Layers,
  Globe,
  BookOpen,
  Microscope,
  Sparkles,
  ArrowUpRight,
  Play,
} from '@lucide/vue'
import AppPicture from './AppPicture.vue'
import { media } from '../assets/media'
import { academicGroups } from '../data/content'

const iconMap = {
  graduation: GraduationCap,
  layers: Layers,
  globe: Globe,
  book: BookOpen,
  microscope: Microscope,
  sparkles: Sparkles,
}

const videoPlaying = ref(false)

const collageItems = [
  { key: 'collageLabs', alt: 'Estudiantes trabajando en un laboratorio de informática', classes: 'collage-card collage-card--labs' },
  { key: 'collageBiblioteca', alt: 'Biblioteca ESPE', classes: 'collage-card collage-card--biblioteca' },
  { key: 'collageRobotica', alt: 'Proyecto de robótica y tecnología', classes: 'collage-card collage-card--robotica' },
  { key: 'collageCeremonia', alt: 'Ceremonia institucional de la ESPE', classes: 'collage-card collage-card--ceremonia' },
  { key: 'collageVinculacion', alt: 'Actividades de formación y vinculación universitaria', classes: 'collage-card collage-card--vinculacion' },
]
</script>

<template>
  <section id="academico" class="bg-surface py-16 md:py-24">
    <div id="oferta" class="container-page scroll-mt-28">
      <div class="mx-auto max-w-2xl text-center" v-reveal>
        <p class="eyebrow justify-center">Oferta académica</p>
        <h2 class="mt-3 text-[clamp(1.7rem,3.4vw,2.3rem)] font-extrabold leading-tight tracking-tight">
          Conoce nuestra <span class="text-green-700">oferta académica</span>
        </h2>
        <p class="mt-3 text-base text-ink-500">
          Programas de grado, posgrado y formación continua diseñados para impulsar tu futuro profesional.
        </p>
      </div>

      <div class="mt-10 grid gap-6 lg:grid-cols-2">
        <div
          v-for="(group, groupIndex) in academicGroups"
          :key="group.title"
          v-reveal="{ delay: groupIndex * 90 }"
          class="rounded-3xl border border-green-100 bg-white p-5 shadow-card sm:p-6"
        >
          <div class="flex items-baseline justify-between gap-3">
            <h3 class="text-lg font-extrabold text-ink-900">{{ group.title }}</h3>
            <span class="text-[11px] font-bold uppercase tracking-wider text-green-700">3 opciones</span>
          </div>
          <p class="mt-1 text-sm text-ink-500">{{ group.description }}</p>

          <ul class="mt-4 grid gap-3 sm:grid-cols-3">
            <li v-for="link in group.links" :key="link.label">
              <a
                href="https://www.espe.edu.ec/"
                target="_blank"
                rel="noopener"
                class="group flex h-full min-h-[150px] flex-col gap-2 rounded-2xl border border-line bg-white p-4 transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-green-300 hover:shadow-card-hover"
              >
                <span class="icon-badge h-10 w-10 rounded-xl">
                  <component :is="iconMap[link.icon]" class="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span class="text-sm font-bold leading-snug text-ink-900 transition-colors group-hover:text-green-700">
                  {{ link.label }}
                </span>
                <span class="mt-auto flex items-end justify-between gap-2 text-xs leading-snug text-ink-500">
                  {{ link.description }}
                  <ArrowUpRight
                    class="h-4 w-4 shrink-0 text-green-700 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Collage institucional con fachada de video -->
      <div class="collage mt-10" v-reveal="{ delay: 120 }">
        <div
          v-for="item in collageItems.slice(0, 1)"
          :key="item.key"
          :class="item.classes"
        >
          <div class="image-zoom h-full w-full overflow-hidden">
            <AppPicture
              :img="media[item.key]"
              :alt="item.alt"
              sizes="(min-width: 1024px) 30vw, 100vw"
              class="h-full w-full"
            />
          </div>
        </div>

        <div class="collage-card collage-card--video relative overflow-hidden bg-green-950">
          <AppPicture
            :img="media.collageIasa"
            alt="Estudiantes y docentes de la ESPE"
            sizes="(min-width: 1024px) 40vw, 100vw"
            class="h-full w-full"
            img-class="h-full w-full object-cover opacity-75"
          />
          <div class="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-green-950/45 p-4 text-center">
            <button
              v-if="!videoPlaying"
              type="button"
              class="group inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-bold text-green-800 shadow-xl transition-transform duration-200 hover:scale-[1.03] active:scale-[0.99]"
              @click="videoPlaying = true"
            >
              <span class="grid h-8 w-8 place-items-center rounded-full bg-green-700 text-white transition-transform duration-200 group-hover:scale-110">
                <Play class="h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              Ver video institucional
            </button>
            <p v-if="!videoPlaying" class="max-w-xs text-xs font-semibold text-white/90">
              Conoce la vida universitaria en la ESPE
            </p>
          </div>
          <iframe
            v-if="videoPlaying"
            class="absolute inset-0 h-full w-full"
            src="https://www.youtube-nocookie.com/embed/mtgqapCyI-0?autoplay=1&rel=0"
            title="Video institucional ESPE"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            loading="lazy"
            allowfullscreen
          ></iframe>
        </div>

        <div
          v-for="item in collageItems.slice(1)"
          :key="item.key"
          :class="item.classes"
        >
          <div class="image-zoom h-full w-full overflow-hidden">
            <AppPicture
              :img="media[item.key]"
              :alt="item.alt"
              sizes="(min-width: 1024px) 33vw, (min-width: 480px) 50vw, 100vw"
              class="h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.collage {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 150px;
  gap: 0.5rem;
}

.collage-card {
  min-height: 0;
  overflow: hidden;
  border-radius: 1rem;
  background: #ffffff;
}

.collage-card--video {
  grid-column: span 2;
  grid-row: span 2;
  order: -1;
}

.collage-card--labs,
.collage-card--biblioteca {
  grid-row: span 1;
}

.collage-card--robotica,
.collage-card--ceremonia {
  grid-column: span 1;
}

.collage-card--vinculacion {
  grid-column: span 2;
}

@media (min-width: 1024px) {
  .collage {
    grid-template-columns: repeat(12, minmax(0, 1fr));
    grid-template-rows: repeat(3, 132px);
    grid-auto-rows: unset;
    gap: 0.75rem;
  }

  .collage-card--video {
    order: 0;
  }

  .collage-card {
    grid-column: auto;
    grid-row: auto;
    border-radius: 0;
    clip-path: polygon(2.5% 0, 100% 0, 97.5% 100%, 0 100%);
  }

  .collage-card--labs {
    grid-column: span 3;
    grid-row: span 2;
    clip-path: polygon(0 0, 100% 0, 94% 100%, 0 100%);
  }

  .collage-card--video {
    grid-column: span 6;
    grid-row: span 2;
    clip-path: polygon(3% 0, 97% 0, 100% 100%, 0 100%);
  }

  .collage-card--biblioteca {
    grid-column: span 3;
    grid-row: span 2;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 6% 100%);
  }

  .collage-card--robotica {
    grid-column: span 4;
    grid-row: span 1;
    clip-path: polygon(0 0, 100% 0, 96% 100%, 0 100%);
  }

  .collage-card--ceremonia {
    grid-column: span 4;
    grid-row: span 1;
    clip-path: polygon(4% 0, 100% 0, 96% 100%, 0 100%);
  }

  .collage-card--vinculacion {
    grid-column: span 4;
    grid-row: span 1;
    clip-path: polygon(4% 0, 100% 0, 100% 100%, 0 100%);
  }
}
</style>
