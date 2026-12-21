<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import {
  Accessibility,
  MessageCircle,
  X,
  Check,
  Type,
  Sparkles,
  RotateCcw,
  ArrowUpRight,
  Mail,
} from '@lucide/vue'

const rootRef = ref(null)
const a11yButtonRef = ref(null)
const a11yOpen = ref(false)
const helpOpen = ref(false)
const reducedMotion = ref(false)
const largeText = ref(false)

watch(reducedMotion, (value) => {
  document.documentElement.classList.toggle('reduce-motion', value)
})

watch(largeText, (value) => {
  document.documentElement.classList.toggle('large-text', value)
})

function toggleA11y() {
  a11yOpen.value = !a11yOpen.value
  helpOpen.value = false
}

function toggleHelp() {
  helpOpen.value = !helpOpen.value
  a11yOpen.value = false
}

function closeAll() {
  a11yOpen.value = false
  helpOpen.value = false
}

function resetPreferences() {
  reducedMotion.value = false
  largeText.value = false
}

function onDocumentPointer(event) {
  if (!a11yOpen.value && !helpOpen.value) return
  if (rootRef.value && !rootRef.value.contains(event.target)) closeAll()
}

function onDocumentKeydown(event) {
  if (event.key === 'Escape' && (a11yOpen.value || helpOpen.value)) {
    const wasA11y = a11yOpen.value
    closeAll()
    if (wasA11y) a11yButtonRef.value?.focus()
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', onDocumentPointer)
  document.addEventListener('keydown', onDocumentKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocumentPointer)
  document.removeEventListener('keydown', onDocumentKeydown)
  document.documentElement.classList.remove('reduce-motion', 'large-text')
})

const helpLinks = [
  { label: 'Admisión y oferta académica', href: '#oferta', icon: ArrowUpRight },
  { label: 'Mi ESPE', href: 'https://miespe.espe.edu.ec/', icon: ArrowUpRight, external: true },
  { label: 'Biblioteca', href: 'https://biblioteca.espe.edu.ec/', icon: ArrowUpRight, external: true },
  { label: 'Escríbenos', href: 'mailto:info@espe.edu.ec', icon: Mail },
]
</script>

<template>
  <div ref="rootRef" class="pointer-events-none fixed inset-x-0 bottom-0 z-50">
    <div
      class="relative mx-auto flex w-full max-w-[1400px] items-end justify-between px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5"
    >
      <!-- Accesibilidad -->
      <div class="pointer-events-auto relative">
        <Transition name="pop">
          <div
            v-if="a11yOpen"
            class="absolute bottom-[calc(100%+0.75rem)] left-0 w-[min(calc(100vw-1.5rem),310px)] rounded-2xl border border-line bg-white p-4 text-ink-900 shadow-2xl"
            role="dialog"
            aria-label="Opciones de accesibilidad"
          >
            <div class="flex items-center justify-between gap-3">
              <h2 class="text-sm font-extrabold text-ink-900">Accesibilidad</h2>
              <button
                type="button"
                class="grid h-9 w-9 place-items-center rounded-full text-ink-500 transition-colors hover:bg-green-50 hover:text-green-700"
                aria-label="Cerrar opciones de accesibilidad"
                @click="a11yOpen = false"
              >
                <X class="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p class="mt-1 text-xs leading-relaxed text-ink-500">
              Ajusta la visualización del sitio según tus necesidades.
            </p>
            <div class="mt-3 space-y-2">
              <button
                type="button"
                class="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm font-semibold transition-colors"
                :class="
                  reducedMotion
                    ? 'border-green-700 bg-green-50 text-green-800'
                    : 'border-line hover:border-green-300 hover:bg-green-50/60'
                "
                :aria-pressed="reducedMotion"
                @click="reducedMotion = !reducedMotion"
              >
                <span class="flex items-center gap-2">
                  <Sparkles class="h-4 w-4 text-green-700" aria-hidden="true" />
                  Reducir animaciones
                </span>
                <Check v-if="reducedMotion" class="h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
              </button>
              <button
                type="button"
                class="flex min-h-11 w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm font-semibold transition-colors"
                :class="
                  largeText
                    ? 'border-green-700 bg-green-50 text-green-800'
                    : 'border-line hover:border-green-300 hover:bg-green-50/60'
                "
                :aria-pressed="largeText"
                @click="largeText = !largeText"
              >
                <span class="flex items-center gap-2">
                  <Type class="h-4 w-4 text-green-700" aria-hidden="true" />
                  Aumentar tamaño de texto
                </span>
                <Check v-if="largeText" class="h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
              </button>
            </div>
            <button
              v-if="reducedMotion || largeText"
              type="button"
              class="mt-3 inline-flex min-h-9 items-center gap-1.5 text-xs font-bold text-green-700 underline underline-offset-4 transition-colors hover:text-green-800"
              @click="resetPreferences"
            >
              <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
              Restablecer preferencias
            </button>
          </div>
        </Transition>

        <button
          ref="a11yButtonRef"
          type="button"
          class="grid h-12 w-12 place-items-center rounded-full border-2 border-green-700 bg-white text-green-700 shadow-lg transition-[transform,background-color] duration-150 hover:bg-green-50 active:scale-95"
          aria-label="Opciones de accesibilidad"
          :aria-expanded="a11yOpen"
          @click="toggleA11y"
        >
          <Accessibility class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <!-- Ayuda rápida -->
      <div class="pointer-events-auto relative">
        <Transition name="pop">
          <div
            v-if="helpOpen"
            class="absolute bottom-[calc(100%+0.75rem)] right-0 w-[min(calc(100vw-1.5rem),310px)] rounded-2xl border border-line bg-white p-4 text-ink-900 shadow-2xl"
            role="dialog"
            aria-label="Ayuda rápida"
          >
            <div class="flex items-center justify-between gap-3">
              <h2 class="text-sm font-extrabold text-ink-900">¿En qué podemos ayudarte?</h2>
              <button
                type="button"
                class="grid h-9 w-9 place-items-center rounded-full text-ink-500 transition-colors hover:bg-green-50 hover:text-green-700"
                aria-label="Cerrar ayuda rápida"
                @click="helpOpen = false"
              >
                <X class="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p class="mt-1 text-xs leading-relaxed text-ink-500">
              Accede rápidamente a los servicios más consultados.
            </p>
            <ul class="mt-3 space-y-1">
              <li v-for="link in helpLinks" :key="link.label">
                <a
                  :href="link.href"
                  :target="link.external ? '_blank' : undefined"
                  :rel="link.external ? 'noopener' : undefined"
                  class="flex min-h-11 items-center justify-between gap-2 rounded-xl px-2.5 text-sm font-bold text-green-800 transition-colors hover:bg-green-50"
                  @click="closeAll"
                >
                  <span class="flex items-center gap-2">
                    <component :is="link.icon" class="h-4 w-4 text-green-700" aria-hidden="true" />
                    {{ link.label }}
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </Transition>

        <button
          type="button"
          class="grid h-12 w-12 place-items-center rounded-full border-2 border-green-800 bg-green-700 text-white shadow-lg transition-[transform,background-color] duration-150 hover:bg-green-800 active:scale-95"
          aria-label="Ayuda rápida"
          :aria-expanded="helpOpen"
          @click="toggleHelp"
        >
          <MessageCircle class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</template>
