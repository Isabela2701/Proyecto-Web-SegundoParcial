<script setup>
import AppPicture from './AppPicture.vue'
import SocialIcon from './SocialIcon.vue'
import { media } from '../assets/media'
import { footerGroups, socialLinks } from '../data/content'

function isExternal(href) {
  return href.startsWith('http')
}
</script>

<template>
  <footer id="contactos" class="relative overflow-hidden bg-green-900 pb-24 text-white lg:pb-8">
    <div
      class="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border-[24px] border-green-800/60"
      aria-hidden="true"
    ></div>

    <div class="container-page relative pt-14">
      <div class="grid gap-10 lg:grid-cols-[1.25fr_repeat(4,minmax(0,1fr))] lg:gap-8">
        <div>
          <span class="inline-flex rounded-2xl bg-white px-3.5 py-2 shadow-sm">
            <AppPicture
              :img="media.logoEspe"
              alt="Logotipo Universidad de las Fuerzas Armadas ESPE"
              sizes="232px"
              class="block h-11 w-auto"
              img-class="h-full w-auto object-contain"
            />
          </span>
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-green-50/90">
            Universidad de las Fuerzas Armadas ESPE. Formamos profesionales íntegros con excelencia
            académica, investigación e impacto social.
          </p>
          <ul class="mt-5 flex flex-wrap items-center gap-1.5" aria-label="Redes sociales">
            <li v-for="social in socialLinks" :key="social.name">
              <a
                :href="social.href"
                target="_blank"
                rel="noopener"
                :aria-label="social.name"
                class="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-white hover:bg-white hover:text-green-900"
              >
                <SocialIcon :name="social.name" />
              </a>
            </li>
          </ul>
        </div>

        <nav
          v-for="group in footerGroups"
          :key="group.title"
          :aria-label="group.title"
        >
          <h3 class="text-xs font-extrabold uppercase tracking-[0.14em] text-green-200">
            {{ group.title }}
          </h3>
          <ul class="mt-3 space-y-0.5">
            <li v-for="link in group.links" :key="link.label">
              <a
                :href="link.href"
                :target="isExternal(link.href) ? '_blank' : undefined"
                :rel="isExternal(link.href) ? 'noopener' : undefined"
                class="inline-flex min-h-10 items-center rounded-md text-sm leading-snug text-green-50/90 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div
        class="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-green-100 md:flex-row md:items-center md:justify-between"
      >
        <p>© Universidad de las Fuerzas Armadas ESPE. Todos los derechos reservados.</p>
        <p class="flex flex-wrap items-center gap-x-4 gap-y-2">
          <a
            href="https://www.espe.edu.ec/"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline"
          >
            Protección de datos
          </a>
          <a
            href="https://www.espe.edu.ec/"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline"
          >
            Política de cookies
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
