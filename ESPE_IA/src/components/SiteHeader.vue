<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { Menu, X, Search, ChevronRight, ArrowUpRight } from '@lucide/vue'
import AppPicture from './AppPicture.vue'
import SocialIcon from './SocialIcon.vue'
import { media } from '../assets/media'
import { navItems, searchIndex, socialLinks } from '../data/content'

const headerRef = ref(null)
const menuButtonRef = ref(null)
const closeButtonRef = ref(null)
const panelRef = ref(null)
const searchInput = ref(null)

const scrolled = ref(false)
const activeId = ref('inicio')
const menuOpen = ref(false)
const searchOpen = ref(false)
const searchQuery = ref('')

let sectionTargets = []
let scrollTicking = false

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const searchResults = computed(() => {
  const query = normalize(searchQuery.value.trim())
  if (!query) return []
  const tokens = query.split(/\s+/).filter(Boolean)
  return searchIndex
    .filter((item) => {
      const haystack = normalize(`${item.label} ${item.keywords}`)
      return tokens.every((token) => haystack.includes(token))
    })
    .slice(0, 5)
})

const quickLinks = searchIndex.slice(0, 4)

function updateActiveSection() {
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
  if (atBottom) {
    activeId.value = 'contactos'
    return
  }
  const marker = window.scrollY + 140
  let current = 'inicio'
  for (const { id, el } of sectionTargets) {
    const top = el.getBoundingClientRect().top + window.scrollY
    if (top <= marker) current = id
  }
  activeId.value = current
}

function updateScrollState() {
  scrolled.value = window.scrollY > 8
  updateActiveSection()
  scrollTicking = false
}

function onScroll() {
  if (!scrollTicking) {
    scrollTicking = true
    window.requestAnimationFrame(updateScrollState)
  }
}

function openMenu() {
  searchOpen.value = false
  menuOpen.value = true
}

function closeMenu() {
  menuOpen.value = false
}

function toggleSearch() {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    menuOpen.value = false
    nextTick(() => searchInput.value?.focus())
  }
}

function closeSearch() {
  searchOpen.value = false
  searchQuery.value = ''
}

function goToResult(item) {
  if (!item) return
  closeSearch()
  window.location.hash = item.href
}

function submitSearch() {
  if (searchResults.value.length) {
    goToResult(searchResults.value[0])
  } else if (searchQuery.value.trim()) {
    closeSearch()
    document.getElementById('buscador')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  } else {
    closeSearch()
    document.getElementById('buscador')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function onMenuKeydown(event) {
  if (event.key === 'Escape') {
    closeMenu()
    return
  }
  if (event.key !== 'Tab' || !panelRef.value) return
  const focusables = Array.from(
    panelRef.value.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((el) => el.offsetParent !== null)
  if (!focusables.length) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

function onDocumentClick(event) {
  if (!searchOpen.value || !headerRef.value) return
  if (!headerRef.value.contains(event.target)) closeSearch()
}

function onDocumentKeydown(event) {
  if (event.key === 'Escape' && searchOpen.value) closeSearch()
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) {
    nextTick(() => closeButtonRef.value?.focus())
  } else {
    menuButtonRef.value?.focus()
  }
})

watch(searchOpen, (open) => {
  if (!open) searchQuery.value = ''
})

onMounted(() => {
  updateScrollState()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)

  sectionTargets = navItems
    .map((item) => ({ id: item.id, el: document.getElementById(item.id) }))
    .filter((entry) => entry.el)
  updateActiveSection()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <header
    ref="headerRef"
    class="sticky top-0 z-40 border-b bg-white transition-[box-shadow,border-color] duration-200"
    :class="scrolled ? 'border-transparent shadow-header' : 'border-line/70'"
  >
    <div class="container-page flex h-[68px] items-center justify-between gap-3 lg:h-20">
      <a href="#inicio" class="shrink-0 rounded-lg" aria-label="ESPE — Ir al inicio">
        <AppPicture
          :img="media.logoEspe"
          alt="Logotipo Universidad de las Fuerzas Armadas ESPE"
          sizes="232px"
          eager
          class="block h-10 w-auto sm:h-11 lg:h-12"
          img-class="h-full w-auto object-contain"
        />
      </a>

      <nav aria-label="Navegación principal" class="hidden items-center gap-0.5 lg:flex">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="item.href"
          class="relative inline-flex min-h-11 items-center whitespace-nowrap rounded-xl px-2.5 text-[12.5px] font-semibold transition-colors duration-150 xl:px-3.5 xl:text-sm"
          :class="
            activeId === item.id
              ? 'bg-green-50 text-green-700'
              : 'text-ink-900 hover:bg-green-50 hover:text-green-700'
          "
          :aria-current="activeId === item.id ? 'page' : undefined"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-1 sm:gap-2">
        <button
          type="button"
          class="grid h-11 w-11 place-items-center rounded-xl text-ink-900 transition-colors hover:bg-green-50 hover:text-green-700"
          aria-label="Abrir búsqueda en el sitio"
          :aria-expanded="searchOpen"
          aria-controls="site-search-panel"
          @click="toggleSearch"
        >
          <Search class="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          ref="menuButtonRef"
          type="button"
          class="grid h-12 w-12 place-items-center rounded-xl border border-line text-ink-900 transition-colors hover:border-green-200 hover:bg-green-50 hover:text-green-700 lg:hidden"
          aria-label="Abrir menú de navegación"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="openMenu"
        >
          <Menu class="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Panel de búsqueda -->
    <Transition name="search">
      <div
        v-if="searchOpen"
        id="site-search-panel"
        class="absolute inset-x-0 top-full z-40 border-t border-line bg-white shadow-header"
      >
        <div class="container-page py-4 sm:py-5">
          <form role="search" class="relative" @submit.prevent="submitSearch">
            <label for="site-search" class="sr-only">Buscar en el sitio</label>
            <Search
              class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
            <input
              id="site-search"
              ref="searchInput"
              v-model="searchQuery"
              type="search"
              name="q"
              autocomplete="off"
              placeholder="Buscar carreras, sedes o secciones…"
              class="field-input min-h-13 pl-11 pr-12 text-base"
            />
            <button
              type="button"
              class="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-ink-500 transition-colors hover:bg-green-50 hover:text-green-700"
              aria-label="Cerrar búsqueda"
              @click="closeSearch"
            >
              <X class="h-5 w-5" aria-hidden="true" />
            </button>
          </form>

          <div v-if="searchQuery.trim()" class="mt-3" aria-live="polite">
            <ul
              v-if="searchResults.length"
              class="divide-y divide-line overflow-hidden rounded-xl border border-line"
            >
              <li v-for="item in searchResults" :key="item.href + item.label">
                <a
                  :href="item.href"
                  class="flex min-h-12 items-center justify-between gap-3 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-green-50 hover:text-green-700"
                  @click="closeSearch"
                >
                  {{ item.label }}
                  <ArrowUpRight class="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p
              v-else
              class="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink-500"
            >
              Sin resultados. Prueba con «carreras», «eventos» o «sedes».
            </p>
          </div>

          <div v-else class="mt-3 flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold uppercase tracking-wider text-ink-500">Frecuentes:</span>
            <a
              v-for="item in quickLinks"
              :key="item.label"
              :href="item.href"
              class="inline-flex min-h-9 items-center rounded-full border border-line px-3 text-xs font-semibold text-ink-700 transition-colors hover:border-green-700 hover:bg-green-50 hover:text-green-700"
              @click="closeSearch"
            >
              {{ item.label }}
            </a>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Menú móvil -->
    <Teleport to="body">
      <Transition name="sheet">
        <div v-if="menuOpen" class="fixed inset-0 z-50 flex justify-end">
          <div class="absolute inset-0 bg-green-950/60" aria-hidden="true" @click="closeMenu"></div>
          <div
            id="mobile-menu"
            ref="panelRef"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            class="sheet-panel relative z-10 flex h-full w-[min(90vw,380px)] flex-col overflow-y-auto bg-white p-6 shadow-2xl"
            @keydown="onMenuKeydown"
          >
            <div class="flex items-center justify-between gap-4">
              <a href="#inicio" class="rounded-lg" aria-label="ESPE — Ir al inicio" @click="closeMenu">
                <AppPicture
                  :img="media.logoEspe"
                  alt="Logotipo Universidad de las Fuerzas Armadas ESPE"
                  sizes="232px"
                  class="block h-10 w-auto"
                  img-class="h-full w-auto object-contain"
                />
              </a>
              <button
                ref="closeButtonRef"
                type="button"
                class="grid h-12 w-12 place-items-center rounded-xl border border-line text-ink-900 transition-colors hover:bg-green-50 hover:text-green-700"
                aria-label="Cerrar menú"
                @click="closeMenu"
              >
                <X class="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navegación principal móvil" class="mt-6">
              <ul class="space-y-1">
                <li v-for="item in navItems" :key="item.id">
                  <a
                    :href="item.href"
                    class="flex min-h-13 items-center justify-between gap-3 rounded-xl px-4 text-base font-bold transition-colors"
                    :class="
                      activeId === item.id
                        ? 'bg-green-50 text-green-700'
                        : 'text-ink-900 hover:bg-green-50 hover:text-green-700'
                    "
                    :aria-current="activeId === item.id ? 'page' : undefined"
                    @click="closeMenu"
                  >
                    {{ item.label }}
                    <ChevronRight class="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>

            <div class="mt-6 border-t border-line pt-5">
              <p class="text-[11px] font-bold uppercase tracking-wider text-ink-500">Accesos rápidos</p>
              <div class="mt-3 grid grid-cols-2 gap-2">
                <a
                  href="#oferta"
                  class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-3 text-center text-xs font-bold text-ink-700 transition-colors hover:border-green-700 hover:bg-green-50 hover:text-green-700"
                  @click="closeMenu"
                >
                  Admisión
                </a>
                <a
                  href="https://miespe.espe.edu.ec/"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-3 text-center text-xs font-bold text-ink-700 transition-colors hover:border-green-700 hover:bg-green-50 hover:text-green-700"
                >
                  Mi ESPE
                </a>
                <a
                  href="https://biblioteca.espe.edu.ec/"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-3 text-center text-xs font-bold text-ink-700 transition-colors hover:border-green-700 hover:bg-green-50 hover:text-green-700"
                >
                  Biblioteca
                </a>
                <a
                  href="https://www.espe.edu.ec/"
                  target="_blank"
                  rel="noopener"
                  class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-3 text-center text-xs font-bold text-ink-700 transition-colors hover:border-green-700 hover:bg-green-50 hover:text-green-700"
                >
                  Alumni
                </a>
              </div>
            </div>

            <a
              href="https://www.espe.edu.ec/"
              target="_blank"
              rel="noopener"
              class="btn btn-primary mt-5 w-full"
            >
              Postula Ahora
              <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
            </a>

            <div class="mt-5 flex items-center justify-between gap-3">
              <p class="text-xs text-ink-500">Síguenos en redes</p>
              <div class="flex items-center gap-1.5">
                <a
                  v-for="social in socialLinks"
                  :key="social.name"
                  :href="social.href"
                  target="_blank"
                  rel="noopener"
                  :aria-label="social.name"
                  class="grid h-11 w-11 place-items-center rounded-full border border-line text-ink-700 transition-colors hover:border-green-700 hover:bg-green-50 hover:text-green-700"
                >
                  <SocialIcon :name="social.name" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </header>
</template>
