<script setup>
import { ref, computed } from 'vue'
import {
  Search,
  ChevronDown,
  CalendarDays,
  Clock,
  MapPin,
  ArrowRight,
  RotateCcw,
} from '@lucide/vue'
import { events } from '../data/content'

const query = ref('')
const typeFilter = ref('')
const campusFilter = ref('')

const typeOptions = ['Encuentro', 'Académico']
const campusOptions = ['Sangolquí', 'Latacunga', 'Santo Domingo']

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const filteredEvents = computed(() => {
  const q = normalize(query.value.trim())
  return events.filter((event) => {
    if (typeFilter.value && event.type !== typeFilter.value) return false
    if (campusFilter.value && event.campus !== campusFilter.value) return false
    if (!q) return true
    const haystack = normalize(
      `${event.title} ${event.description} ${event.place} ${event.campus} ${event.type}`,
    )
    return q.split(/\s+/).every((token) => haystack.includes(token))
  })
})

const featured = computed(() => filteredEvents.value[0] ?? null)
const upcoming = computed(() => filteredEvents.value.slice(1, 5))

const hasFilters = computed(() => Boolean(query.value || typeFilter.value || campusFilter.value))

function clearFilters() {
  query.value = ''
  typeFilter.value = ''
  campusFilter.value = ''
}
</script>

<template>
  <section id="eventos" class="relative overflow-hidden bg-surface py-16 md:py-24">
    <div class="events-pattern pointer-events-none absolute inset-0" aria-hidden="true"></div>
    <div class="container-page relative">
      <header class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" v-reveal>
        <div class="max-w-2xl">
          <p class="eyebrow">Agenda universitaria</p>
          <h2 class="mt-3 text-[clamp(1.7rem,3.4vw,2.3rem)] font-extrabold leading-tight tracking-tight">
            Eventos <span class="text-green-700">ESPE</span>
          </h2>
          <p class="mt-3 text-base leading-relaxed text-ink-500">
            Revisa las actividades que ofrece la ESPE para distintos tipos de público.
          </p>
        </div>
        <a
          href="https://www.espe.edu.ec/"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded-xl px-2 text-sm font-bold text-green-700 transition-colors hover:text-green-800 sm:self-auto"
        >
          Ver todos los eventos
          <ArrowRight class="h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      <div
        class="mt-8 grid gap-3 rounded-2xl border border-green-100 bg-white p-4 shadow-card sm:grid-cols-2 sm:p-5 lg:grid-cols-[minmax(0,1fr)_190px_210px_auto] lg:items-end"
        v-reveal
      >
        <div class="sm:col-span-2 lg:col-span-1">
          <label for="event-search" class="field-label">Buscar evento</label>
          <div class="relative">
            <Search
              class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
            <input
              id="event-search"
              v-model="query"
              type="search"
              name="evento"
              placeholder="Buscar eventos…"
              class="field-input pl-10"
            />
          </div>
        </div>

        <div>
          <label for="event-type" class="field-label">Tipo de evento</label>
          <div class="relative">
            <select id="event-type" v-model="typeFilter" name="tipo-evento" class="field-input appearance-none">
              <option value="">Todos los tipos</option>
              <option v-for="option in typeOptions" :key="option" :value="option">{{ option }}</option>
            </select>
            <ChevronDown
              class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
          </div>
        </div>

        <div>
          <label for="event-campus" class="field-label">Sede</label>
          <div class="relative">
            <select id="event-campus" v-model="campusFilter" name="sede-evento" class="field-input appearance-none">
              <option value="">Todas las sedes</option>
              <option v-for="option in campusOptions" :key="option" :value="option">{{ option }}</option>
            </select>
            <ChevronDown
              class="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
          </div>
        </div>

        <button
          v-if="hasFilters"
          type="button"
          class="btn btn-outline w-full px-4 lg:w-auto"
          @click="clearFilters"
        >
          <RotateCcw class="h-4 w-4" aria-hidden="true" />
          Limpiar
        </button>
      </div>

      <p class="sr-only" aria-live="polite">
        {{ filteredEvents.length }} {{ filteredEvents.length === 1 ? 'evento encontrado' : 'eventos encontrados' }}
      </p>

      <div v-if="filteredEvents.length" class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
        <Transition name="fade" mode="out-in">
          <article
            v-if="featured"
            :key="featured.id"
            class="flex flex-col rounded-2xl border-2 border-green-700 bg-green-50 p-6 shadow-card md:p-7"
          >
            <div class="flex flex-wrap items-center justify-between gap-3">
              <span class="rounded-md bg-green-700 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                Destacado
              </span>
              <span class="rounded-md border border-green-200 bg-white px-3 py-1.5 text-xs font-bold text-green-800">
                {{ featured.type }}
              </span>
            </div>

            <h3 class="mt-5 text-2xl font-extrabold leading-tight text-green-800 md:text-[1.8rem]">
              {{ featured.title }}
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-ink-700">{{ featured.description }}</p>

            <ul class="mt-5 space-y-2.5 text-sm text-ink-700">
              <li class="flex items-start gap-2.5">
                <CalendarDays class="mt-0.5 h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
                <span>{{ featured.date }}</span>
              </li>
              <li class="flex items-start gap-2.5">
                <Clock class="mt-0.5 h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
                <span>{{ featured.time }}</span>
              </li>
              <li class="flex items-start gap-2.5">
                <MapPin class="mt-0.5 h-4 w-4 shrink-0 text-green-700" aria-hidden="true" />
                <span>{{ featured.place }} · Sede {{ featured.campus }}</span>
              </li>
            </ul>

            <a
              href="https://www.espe.edu.ec/"
              target="_blank"
              rel="noopener"
              class="btn btn-primary mt-6 self-start"
              :aria-label="`Ver detalles de ${featured.title}`"
            >
              Ver detalles
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </a>
          </article>
        </Transition>

        <div>
          <h3 class="flex items-center gap-2 text-lg font-extrabold text-ink-900">
            <CalendarDays class="h-5 w-5 text-green-700" aria-hidden="true" />
            Próximos eventos
          </h3>

          <TransitionGroup
            v-if="upcoming.length"
            tag="div"
            name="list"
            class="mt-4 grid gap-4 sm:grid-cols-2"
          >
            <article
              v-for="event in upcoming"
              :key="event.id"
              class="card card-hover flex flex-col gap-3 p-4"
            >
              <div class="flex items-start justify-between gap-3">
                <div class="flex min-w-14 flex-col items-center rounded-xl bg-green-50 px-3 py-2 text-green-800">
                  <strong class="text-2xl font-extrabold leading-none">{{ event.dayNumber }}</strong>
                  <span class="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-green-700">
                    {{ event.month }}
                  </span>
                </div>
                <span class="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-bold text-green-800">
                  {{ event.type }}
                </span>
              </div>

              <h4 class="text-base font-bold leading-snug text-ink-900">{{ event.title }}</h4>

              <ul class="space-y-1.5 text-xs text-ink-500">
                <li class="flex items-start gap-1.5">
                  <CalendarDays class="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-700" aria-hidden="true" />
                  <span>{{ event.date }}</span>
                </li>
                <li class="flex items-start gap-1.5">
                  <Clock class="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-700" aria-hidden="true" />
                  <span>{{ event.time }}</span>
                </li>
                <li class="flex items-start gap-1.5">
                  <MapPin class="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-700" aria-hidden="true" />
                  <span>{{ event.place }} · {{ event.campus }}</span>
                </li>
              </ul>

              <a
                href="https://www.espe.edu.ec/"
                target="_blank"
                rel="noopener"
                class="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-1 text-sm font-bold text-green-700 transition-colors hover:text-green-800"
                :aria-label="`Ver detalles de ${event.title}`"
              >
                Ver detalles
                <ArrowRight class="h-4 w-4" aria-hidden="true" />
              </a>
            </article>
          </TransitionGroup>

          <p v-else class="card mt-4 p-5 text-sm text-ink-500">
            No hay más eventos próximos con estos filtros.
          </p>
        </div>
      </div>

      <div v-else class="card mt-6 flex flex-col items-center gap-3 p-8 text-center">
        <span class="icon-badge h-12 w-12">
          <CalendarDays class="h-5 w-5" aria-hidden="true" />
        </span>
        <p class="text-base font-bold text-ink-900">No encontramos eventos con esos filtros.</p>
        <p class="max-w-md text-sm text-ink-500">
          Prueba con otro término de búsqueda o revisa todas las sedes y tipos de evento.
        </p>
        <button type="button" class="btn btn-outline mt-2" @click="clearFilters">
          Ver todos los eventos
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.events-pattern {
  background-image: radial-gradient(#d3e7db 1.1px, transparent 1.1px);
  background-size: 20px 20px;
}
</style>
