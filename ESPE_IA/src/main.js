import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import { reveal } from './directives/reveal'
import { media } from './assets/media'

// Precarga el héroe (elemento LCP) antes de que Vue monte la vista
function preloadHero() {
  const hero = media.hero
  if (!hero?.avif?.length) return
  const link = document.createElement('link')
  link.rel = 'preload'
  link.as = 'image'
  link.type = 'image/avif'
  link.href = hero.avif.find((v) => v.w === 960)?.url ?? hero.fallback
  link.imageSrcset = hero.avif.map((v) => `${v.url} ${v.w}w`).join(', ')
  link.imageSizes = '100vw'
  link.setAttribute('fetchpriority', 'high')
  document.head.appendChild(link)
}

preloadHero()
createApp(App).directive('reveal', reveal).mount('#app')
