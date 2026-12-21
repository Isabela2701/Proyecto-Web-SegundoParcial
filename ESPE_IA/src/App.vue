<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import TopBar from './components/TopBar.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import StudySearch from './components/StudySearch.vue'
import ResearchSection from './components/ResearchSection.vue'
import AcademicSection from './components/AcademicSection.vue'
import AlumniSection from './components/AlumniSection.vue'
import NewsSection from './components/NewsSection.vue'
import EventsSection from './components/EventsSection.vue'
import CertificationsSection from './components/CertificationsSection.vue'
import MetricsSection from './components/MetricsSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import FloatingTools from './components/FloatingTools.vue'

const progress = ref(0)
let ticking = false

function updateProgress() {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0
  ticking = false
}

function onScroll() {
  if (!ticking) {
    ticking = true
    window.requestAnimationFrame(updateProgress)
  }
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-green-800 focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white focus:shadow-xl"
  >
    Saltar al contenido principal
  </a>

  <div
    class="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent"
    aria-hidden="true"
  >
    <div
      class="h-full bg-green-600 transition-[width] duration-150 ease-out"
      :style="{ width: progress + '%' }"
    ></div>
  </div>

  <TopBar />
  <SiteHeader />

  <main id="main" tabindex="-1" class="outline-none">
    <HeroSection />
    <MetricsSection />
    <StudySearch />
    <ResearchSection />
    <AcademicSection />
    <AlumniSection />
    <NewsSection />
    <EventsSection />
    <CertificationsSection />
  </main>

  <SiteFooter />
  <FloatingTools />
</template>
