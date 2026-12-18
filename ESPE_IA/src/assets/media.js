// Carga las variantes optimizadas (AVIF/WebP) generadas por scripts/optimize-images.mjs
const files = import.meta.glob('./media/*.{avif,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function buildSet(prefix, width, height) {
  const avif = []
  const webp = []
  const pattern = new RegExp(`/${prefix}-(\\d+)\\.(avif|webp)$`)

  for (const [filePath, url] of Object.entries(files)) {
    const match = filePath.match(pattern)
    if (!match) continue
    const entry = { w: Number(match[1]), url }
    if (match[2] === 'avif') avif.push(entry)
    else webp.push(entry)
  }

  avif.sort((a, b) => a.w - b.w)
  webp.sort((a, b) => a.w - b.w)

  return {
    width,
    height,
    avif,
    webp,
    fallback: webp.at(-1)?.url ?? '',
  }
}

export const media = {
  hero: buildSet('hero', 1116, 464),
  logoEspe: buildSet('logo-espe', 232, 71),

  researchPortal: buildSet('research-portal', 800, 500),
  researchGrupos: buildSet('research-grupos', 800, 500),
  researchProyectos: buildSet('research-proyectos', 800, 500),

  collageLabs: buildSet('collage-labs', 960, 640),
  collageIasa: buildSet('collage-iasa', 800, 800),
  collageBiblioteca: buildSet('collage-biblioteca', 960, 640),
  collageRobotica: buildSet('collage-robotica', 800, 600),
  collageCeremonia: buildSet('collage-ceremonia', 960, 640),
  collageVinculacion: buildSet('collage-vinculacion', 960, 640),

  alumniDiego: buildSet('alumni-diego', 560, 700),
  alumniJessenia: buildSet('alumni-jessenia', 560, 700),
  alumniViviana: buildSet('alumni-viviana', 560, 700),
  alumniAlejandro: buildSet('alumni-alejandro', 560, 700),

  newsRepresentantes: buildSet('news-representantes', 800, 500),
  newsDigital: buildSet('news-digital', 800, 500),
  newsMedicina: buildSet('news-medicina', 800, 500),

  certifications: buildSet('certifications', 1350, 146),
}
