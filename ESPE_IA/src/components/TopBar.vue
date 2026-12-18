<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { ChevronDown, Landmark } from '@lucide/vue'
import SocialIcon from './SocialIcon.vue'
import { socialLinks } from '../data/content'

const moreOpen = ref(false)
const moreRef = ref(null)
const lang = ref('es')

function toggleMore() {
  moreOpen.value = !moreOpen.value
}

function closeMore() {
  moreOpen.value = false
}

function onDocumentClick(event) {
  if (moreOpen.value && moreRef.value && !moreRef.value.contains(event.target)) closeMore()
}

function onKeydown(event) {
  if (event.key === 'Escape') closeMore()
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <aside class="bg-green-800 text-white" aria-label="Información institucional y accesos rápidos">
    <div class="container-page flex min-h-11 items-center justify-between gap-4 py-1.5 text-xs">
      <p class="hidden items-center gap-2 font-semibold tracking-wide text-green-50 md:flex">
        <Landmark class="h-4 w-4" aria-hidden="true" />
        Universidad de las Fuerzas Armadas ESPE
      </p>

      <div class="flex flex-1 items-center justify-end gap-1 sm:gap-2">
        <nav aria-label="Accesos institucionales" class="hidden items-center gap-1 lg:flex">
          <a
            href="#oferta"
            class="inline-flex min-h-9 items-center rounded-lg px-3 font-semibold text-green-50 transition-colors hover:bg-green-700 hover:text-white"
          >
            Admisión
          </a>
          <a
            href="https://biblioteca.espe.edu.ec/"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-9 items-center rounded-lg px-3 font-semibold text-green-50 transition-colors hover:bg-green-700 hover:text-white"
          >
            Biblioteca
          </a>
          <a
            href="https://miespe.espe.edu.ec/"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-9 items-center rounded-lg px-3 font-semibold text-green-50 transition-colors hover:bg-green-700 hover:text-white"
          >
            Mi ESPE
          </a>

          <div ref="moreRef" class="relative">
            <button
              type="button"
              class="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 font-semibold text-green-50 transition-colors hover:bg-green-700 hover:text-white"
              aria-haspopup="true"
              :aria-expanded="moreOpen"
              :aria-controls="moreOpen ? 'topbar-more' : undefined"
              @click="toggleMore"
            >
              Más
              <ChevronDown
                class="h-3.5 w-3.5 transition-transform duration-150"
                :class="moreOpen ? 'rotate-180' : ''"
                aria-hidden="true"
              />
            </button>

            <Transition name="dropdown">
              <div
                v-if="moreOpen"
                id="topbar-more"
                class="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-white p-2 text-ink-900 shadow-card-hover"
              >
                <a
                  href="https://www.espe.edu.ec/"
                  target="_blank"
                  rel="noopener"
                  class="flex min-h-10 items-center rounded-xl px-3 text-[13px] font-semibold transition-colors hover:bg-green-50 hover:text-green-700"
                  @click="closeMore"
                >
                  Atención, quejas y denuncias
                </a>
                <a
                  href="#alumni"
                  class="flex min-h-10 items-center rounded-xl px-3 text-[13px] font-semibold transition-colors hover:bg-green-50 hover:text-green-700"
                  @click="closeMore"
                >
                  Alumni
                </a>
                <a
                  href="https://www.espe.edu.ec/"
                  target="_blank"
                  rel="noopener"
                  class="flex min-h-10 items-center rounded-xl px-3 text-[13px] font-semibold transition-colors hover:bg-green-50 hover:text-green-700"
                  @click="closeMore"
                >
                  Medios
                </a>
                <div class="my-1.5 border-t border-line"></div>
                <p class="px-3 pb-1.5 pt-1 text-[11px] font-bold uppercase tracking-wider text-ink-500">
                  Redes sociales
                </p>
                <div class="flex items-center gap-1.5 px-2 pb-1">
                  <a
                    v-for="social in socialLinks"
                    :key="social.name"
                    :href="social.href"
                    target="_blank"
                    rel="noopener"
                    :aria-label="social.name"
                    class="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-700 transition-colors hover:border-green-700 hover:bg-green-50 hover:text-green-700"
                  >
                    <SocialIcon :name="social.name" />
                  </a>
                </div>
              </div>
            </Transition>
          </div>
        </nav>

        <div class="flex items-center gap-1 sm:gap-2">
          <a
            href="https://www.espe.edu.ec/"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-9 items-center rounded-xl bg-white px-3.5 text-[13px] font-bold text-green-800 shadow-sm transition-transform duration-150 hover:bg-green-50 active:translate-y-px sm:px-4"
          >
            Postula Ahora
          </a>
          <div
            role="group"
            aria-label="Idioma del sitio"
            class="flex items-center rounded-full border border-white/30 p-0.5"
          >
            <button
              type="button"
              lang="es"
              class="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2 text-[11px] font-bold transition-colors"
              :class="lang === 'es' ? 'bg-white text-green-800' : 'text-green-50 hover:bg-green-700'"
              :aria-pressed="lang === 'es'"
              @click="lang = 'es'"
            >
              ES
            </button>
            <button
              type="button"
              lang="en"
              class="inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2 text-[11px] font-bold transition-colors"
              :class="lang === 'en' ? 'bg-white text-green-800' : 'text-green-50 hover:bg-green-700'"
              :aria-pressed="lang === 'en'"
              @click="lang = 'en'"
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>
