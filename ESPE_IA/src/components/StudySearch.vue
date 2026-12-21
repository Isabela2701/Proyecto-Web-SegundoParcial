<script setup>
import { reactive, ref, computed, nextTick } from 'vue'
import {
  Search,
  ChevronDown,
  GraduationCap,
  BookOpen,
  ExternalLink,
  RotateCcw,
  Sparkles,
} from '@lucide/vue'
import { programs, programFilters, quickPrograms } from '../data/content'

const filters = reactive({
  level: '',
  type: '',
  modality: '',
  campus: '',
})

const searched = ref(false)
const resultsRef = ref(null)

const results = computed(() =>
  programs.filter(
    (program) =>
      (!filters.level || program.level === filters.level) &&
      (!filters.type || program.type === filters.type) &&
      (!filters.modality || program.modality === filters.modality) &&
      (!filters.campus || program.campus === filters.campus),
  ),
)

const hasFilters = computed(() => Object.values(filters).some(Boolean))

function scrollToResults() {
  const reduce =
    document.documentElement.classList.contains('reduce-motion') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  nextTick(() => {
    resultsRef.value?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'nearest',
    })
  })
}

function search() {
  searched.value = true
  scrollToResults()
}

function resetFilters() {
  filters.level = ''
  filters.type = ''
  filters.modality = ''
  filters.campus = ''
}

function applyQuick(quick) {
  resetFilters()
  Object.assign(filters, quick.filters)
  searched.value = true
  scrollToResults()
}
</script>

<template>
  <section id="buscador" class="relative overflow-hidden bg-surface py-14 md:py-20">
    <div
      class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-green-100/70"
      aria-hidden="true"
    ></div>
    <div
      class="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-green-100/50"
      aria-hidden="true"
    ></div>

    <div class="container-page relative">
      <div class="mx-auto max-w-3xl text-center" v-reveal>
        <p class="eyebrow justify-center">
          <Sparkles class="h-4 w-4" aria-hidden="true" />
          Buscador académico
        </p>
        <h2
          class="mt-3 text-[clamp(1.7rem,3.6vw,2.35rem)] font-extrabold leading-tight tracking-tight text-ink-900"
        >
          Universidad de las Fuerzas Armadas
          <span class="text-green-700">ESPE</span>
        </h2>
        <p class="mt-3 text-base text-ink-500">¿Qué quieres estudiar? Encuentra tu programa ideal.</p>
      </div>

      <form
        class="mx-auto mt-8 max-w-5xl rounded-3xl border border-green-100 bg-white p-5 shadow-card sm:p-6 md:p-8"
        novalidate
        @submit.prevent="search"
      >
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] lg:items-end">
          <div>
            <label for="filter-level" class="field-label">Nivel</label>
            <div class="relative">
              <select id="filter-level" v-model="filters.level" name="nivel" class="field-input appearance-none">
                <option value="">Todos los niveles</option>
                <option v-for="option in programFilters.level" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
              <ChevronDown
                class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <label for="filter-type" class="field-label">Tipo</label>
            <div class="relative">
              <select id="filter-type" v-model="filters.type" name="tipo" class="field-input appearance-none">
                <option value="">Todos los tipos</option>
                <option v-for="option in programFilters.type" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
              <ChevronDown
                class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <label for="filter-modality" class="field-label">Modalidad</label>
            <div class="relative">
              <select
                id="filter-modality"
                v-model="filters.modality"
                name="modalidad"
                class="field-input appearance-none"
              >
                <option value="">Todas las modalidades</option>
                <option v-for="option in programFilters.modality" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
              <ChevronDown
                class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <label for="filter-campus" class="field-label">Campus</label>
            <div class="relative">
              <select id="filter-campus" v-model="filters.campus" name="campus" class="field-input appearance-none">
                <option value="">Todos los campus</option>
                <option v-for="option in programFilters.campus" :key="option" :value="option">
                  {{ option }}
                </option>
              </select>
              <ChevronDown
                class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
                aria-hidden="true"
              />
            </div>
          </div>

          <button type="submit" class="btn btn-primary w-full lg:w-auto lg:min-w-[148px]">
            <Search class="h-4 w-4" aria-hidden="true" />
            Buscar
          </button>
        </div>

        <div class="mt-4 flex flex-wrap items-center gap-2">
          <span class="text-xs font-bold uppercase tracking-wider text-ink-500">Búsquedas frecuentes:</span>
          <button
            v-for="quick in quickPrograms"
            :key="quick.label"
            type="button"
            class="inline-flex min-h-10 items-center rounded-full border border-green-200 bg-green-50/70 px-4 text-xs font-bold text-green-800 transition-colors hover:border-green-700 hover:bg-green-100"
            @click="applyQuick(quick)"
          >
            {{ quick.label }}
          </button>
        </div>
      </form>

      <div ref="resultsRef" class="mx-auto mt-8 max-w-5xl scroll-mt-28">
        <template v-if="searched">
          <div class="flex flex-wrap items-center justify-between gap-3" aria-live="polite">
            <p v-if="results.length" class="text-sm font-bold text-green-800">
              Encontramos {{ results.length }}
              {{ results.length === 1 ? 'programa' : 'programas' }} para ti
            </p>
            <p v-else class="text-sm font-bold text-ink-700">Sin coincidencias</p>

            <button
              v-if="hasFilters"
              type="button"
              class="inline-flex min-h-10 items-center gap-2 rounded-xl border border-green-200 bg-white px-4 text-xs font-bold text-green-700 transition-colors hover:bg-green-50"
              @click="resetFilters"
            >
              <RotateCcw class="h-4 w-4" aria-hidden="true" />
              Limpiar filtros
            </button>
          </div>

          <TransitionGroup
            v-if="results.length"
            tag="div"
            name="list"
            class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <article
              v-for="program in results"
              :key="program.name"
              class="card card-hover flex flex-col gap-3 p-5"
            >
              <div class="flex items-start gap-3">
                <span class="icon-badge">
                  <GraduationCap v-if="program.type === 'Grado'" class="h-5 w-5" aria-hidden="true" />
                  <BookOpen v-else class="h-5 w-5" aria-hidden="true" />
                </span>
                <div class="min-w-0">
                  <h3 class="text-base font-bold leading-snug text-ink-900">{{ program.name }}</h3>
                  <p class="mt-1 text-xs text-ink-500">{{ program.duration }}</p>
                </div>
              </div>

              <ul class="flex flex-wrap gap-1.5" aria-label="Detalles del programa">
                <li class="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-bold text-green-800">
                  {{ program.level }}
                </li>
                <li class="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-bold text-green-800">
                  {{ program.modality }}
                </li>
                <li class="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-bold text-green-800">
                  {{ program.campus }}
                </li>
              </ul>

              <a
                href="https://www.espe.edu.ec/"
                target="_blank"
                rel="noopener"
                class="mt-auto inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-green-700 transition-colors hover:text-green-800"
              >
                Ver programa
                <ExternalLink class="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </TransitionGroup>

          <div v-else class="card mt-4 flex flex-col items-center gap-3 p-8 text-center">
            <span class="icon-badge h-12 w-12">
              <Search class="h-5 w-5" aria-hidden="true" />
            </span>
            <p class="text-base font-bold text-ink-900">No encontramos programas con esos filtros.</p>
            <p class="max-w-md text-sm text-ink-500">
              Prueba ampliando tu búsqueda o revisa todas las opciones disponibles.
            </p>
            <button type="button" class="btn btn-outline mt-2" @click="resetFilters">
              Ver todos los programas
            </button>
          </div>
        </template>
      </div>
    </div>
  </section>
</template>
