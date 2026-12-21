<script setup>
import { computed } from 'vue'

const props = defineProps({
  img: { type: Object, required: true },
  alt: { type: String, required: true },
  sizes: { type: String, default: '100vw' },
  eager: { type: Boolean, default: false },
  imgClass: { type: String, default: 'h-full w-full object-cover' },
})

const avifSrcset = computed(() =>
  props.img.avif?.length ? props.img.avif.map((v) => `${v.url} ${v.w}w`).join(', ') : undefined,
)
const webpSrcset = computed(() =>
  props.img.webp?.length ? props.img.webp.map((v) => `${v.url} ${v.w}w`).join(', ') : undefined,
)
</script>

<template>
  <picture>
    <source v-if="avifSrcset" type="image/avif" :srcset="avifSrcset" :sizes="sizes" />
    <source v-if="webpSrcset" type="image/webp" :srcset="webpSrcset" :sizes="sizes" />
    <img
      :src="img.fallback"
      :alt="alt"
      :width="img.width"
      :height="img.height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      :class="['block', imgClass]"
    />
  </picture>
</template>
