import sharp from 'sharp'
import { mkdir, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = path.join(root, 'assets', 'images')
const outDir = path.join(root, 'src', 'assets', 'media')

const jobs = [
  // [prefijo de salida, archivo fuente, anchos]
  ['hero', 'matriz-sangolqui.png', [640, 960, 1116]],
  ['logo-espe', 'logo-espe-captura.jpg', [232]],
  ['research-portal', 'portal-investigacion.png', [400, 800]],
  ['research-grupos', 'grupos-investigacion.png', [400, 800]],
  ['research-proyectos', 'investigacion.png', [400, 800]],
  ['collage-labs', 'laboratorios.png', [480, 960]],
  ['collage-iasa', 'IASA.png', [480, 960]],
  ['collage-biblioteca', 'biblioteca.png', [480, 960]],
  ['collage-robotica', 'robotica.png', [480, 960]],
  ['collage-ceremonia', 'ceremonia.png', [480, 960]],
  ['collage-vinculacion', 'vinculacion.png', [480, 960]],
  ['alumni-diego', 'Diego_Menez.png', [280, 560]],
  ['alumni-jessenia', 'Jessenia_Lopez.png', [280, 560]],
  ['alumni-viviana', 'Viviana_Cristina.png', [280, 560]],
  ['alumni-alejandro', 'Alejandro_Olmedo.png', [280, 560]],
  ['news-representantes', 'representates.png', [480, 960]],
  ['news-digital', 'Digital.png', [480, 960]],
  ['news-medicina', 'medicina.png', [480, 960]],
  ['certifications', 'acreditaciones-captura.jpg', [720, 1350]],
]

await mkdir(outDir, { recursive: true })

let totalBytes = 0

for (const [name, source, widths] of jobs) {
  for (const width of widths) {
    const base = sharp(path.join(sourceDir, source)).resize({
      width,
      withoutEnlargement: true,
    })
    const isLogo = name.startsWith('logo')
    const avifFile = path.join(outDir, `${name}-${width}.avif`)
    const webpFile = path.join(outDir, `${name}-${width}.webp`)

    await base
      .clone()
      .avif({ quality: isLogo ? 68 : 52, effort: 4 })
      .toFile(avifFile)
    await base
      .clone()
      .webp({ quality: isLogo ? 88 : 72, effort: 4 })
      .toFile(webpFile)

    totalBytes += (await stat(avifFile)).size + (await stat(webpFile)).size
  }
}

console.log(`Imágenes optimizadas en src/assets/media (${(totalBytes / 1024).toFixed(0)} KB en total, AVIF+WebP)`)
