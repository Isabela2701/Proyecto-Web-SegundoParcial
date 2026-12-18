import { chromium } from 'playwright-core'
import { readFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const URL = process.env.QA_URL ?? 'http://127.0.0.1:4173/'
const outDir = process.env.QA_OUT ?? 'C:/Users/Isabela/AppData/Local/Temp/opencode/espe-shots'
await mkdir(outDir, { recursive: true })

const browser = await chromium.launch({ executablePath: CHROME, headless: true })
const report = {}

// ---- Escritorio ----
const desktop = await browser.newContext({ viewport: { width: 1366, height: 900 }, deviceScaleFactor: 1 })
const page = await desktop.newPage()
const consoleErrors = []
page.on('console', (msg) => {
  if (msg.type() === 'error') consoleErrors.push(msg.text())
})
page.on('pageerror', (err) => consoleErrors.push(`pageerror: ${err.message}`))
await page.goto(URL, { waitUntil: 'networkidle' })
await page.waitForTimeout(900)
await page.screenshot({ path: path.join(outDir, 'desktop-hero.png') })
await page.screenshot({ path: path.join(outDir, 'desktop-full.png'), fullPage: true })

// Buscador del sitio
await page.click('button[aria-controls="site-search-panel"]')
await page.fill('#site-search', 'eventos')
await page.waitForTimeout(250)
report.searchResults = await page.locator('#site-search-panel a').allTextContents()
report.searchFocused = await page.evaluate(() => document.activeElement?.id === 'site-search')
await page.keyboard.press('Escape')
await page.waitForTimeout(350)
report.searchClosedByEsc = (await page.locator('#site-search-panel').count()) === 0

// Buscador académico
await page.selectOption('#filter-type', 'Posgrado')
await page.click('#buscador form button[type="submit"]')
await page.waitForTimeout(700)
report.programCards = await page.locator('#buscador article h3').allTextContents()

// Filtro de eventos
await page.fill('#event-search', 'misa')
await page.waitForTimeout(600)
report.eventFeatured = (await page.locator('#eventos article h3').first().textContent())?.trim()
report.eventUpcoming = await page.locator('#eventos article h4').allTextContents()
await page.fill('#event-search', '')
await page.waitForTimeout(500)

// Video facade
await page.click('#academico button:has-text("Ver video institucional")')
await page.waitForTimeout(300)
report.videoIframe = (await page.locator('#academico iframe').count()) === 1

// Filtro de campus -> estado vacío no aplica, probar búsqueda sin resultados
await page.fill('#event-search', 'zzzz')
await page.waitForTimeout(500)
report.eventEmptyState = await page.locator('#eventos').getByText('No encontramos eventos con esos filtros.').count()
await page.fill('#event-search', '')
await page.waitForTimeout(400)

// Accesibilidad flotante
await page.click('button[aria-label="Opciones de accesibilidad"]')
await page.click('[role="dialog"] button:has-text("Reducir animaciones")')
report.reduceMotion = await page.evaluate(() => document.documentElement.classList.contains('reduce-motion'))
await page.click('[role="dialog"] button:has-text("Aumentar tamaño de texto")')
report.largeText = await page.evaluate(() => document.documentElement.classList.contains('large-text'))
await page.click('button:has-text("Restablecer preferencias")')
report.resetA11y = await page.evaluate(() => !document.documentElement.classList.contains('reduce-motion') && !document.documentElement.classList.contains('large-text'))
await page.keyboard.press('Escape')

// Ayuda rápida
await page.click('button[aria-label="Ayuda rápida"]')
report.helpPanel = (await page.locator('[role="dialog"][aria-label="Ayuda rápida"]').count()) === 1
await page.keyboard.press('Escape')

// Imágenes
report.desktopImages = await page.evaluate(() => {
  const imgs = [...document.images]
  return {
    total: imgs.length,
    loaded: imgs.filter((i) => i.complete && i.naturalWidth > 0).length,
    missingDimensions: imgs.filter((i) => !i.getAttribute('width') || !i.getAttribute('height')).length,
    lazy: imgs.filter((i) => i.loading === 'lazy').length,
    heroLoading: document.querySelector('#inicio img')?.getAttribute('loading'),
  }
})

// Recorrer la página para disparar todas las animaciones de revelado y esperar a que terminen
await page.evaluate(async () => {
  const root = document.documentElement
  const previous = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  const step = Math.round(window.innerHeight * 0.8)
  for (let y = 0; y <= root.scrollHeight; y += step) {
    window.scrollTo(0, y)
    await new Promise((resolve) => setTimeout(resolve, 110))
  }
  window.scrollTo(0, 0)
  root.style.scrollBehavior = previous
})
await page.waitForTimeout(900)

// Axe
await page.addScriptTag({ content: await readFile('node_modules/axe-core/axe.min.js', 'utf8') })
const axe = await page.evaluate(async () => {
  const res = await window.axe.run(document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
  })
  return {
    violations: res.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      nodes: v.nodes.length,
      help: v.help,
      targets: v.nodes.slice(0, 6).map((n) => ({
        target: n.target,
        html: n.html.slice(0, 180),
        summary: n.failureSummary,
      })),
    })),
    passes: res.passes.length,
    incomplete: res.incomplete.map((v) => ({
      id: v.id,
      nodes: v.nodes.length,
      targets: v.nodes.slice(0, 5).map((n) => ({
        target: n.target,
        summary: n.failureSummary,
      })),
    })),
  }
})
report.axe = axe
report.consoleErrors = consoleErrors
await desktop.close()

// ---- Responsive: overflow horizontal y tamaños táctiles ----
report.responsive = []
for (const width of [320, 375, 390, 480, 768, 1024, 1280, 1440]) {
  const ctx = await browser.newContext({ viewport: { width, height: 850 }, deviceScaleFactor: 1, hasTouch: width < 768 })
  const p = await ctx.newPage()
  await p.goto(URL, { waitUntil: 'load' })
  await p.waitForTimeout(600)
  const data = await p.evaluate(() => {
    const overflow = document.documentElement.scrollWidth > window.innerWidth
    const interactive = [...document.querySelectorAll('a[href], button, select, input, summary')]
    const small = []
    for (const el of interactive) {
      const rect = el.getBoundingClientRect()
      const style = getComputedStyle(el)
      if (rect.width === 0 || rect.height === 0 || style.visibility === 'hidden' || style.display === 'none') continue
      if (el.closest('.sr-only')) continue
      if (rect.height < 32 || rect.width < 24) {
        small.push({
          tag: el.tagName.toLowerCase(),
          text: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40),
          w: Math.round(rect.width),
          h: Math.round(rect.height),
        })
      }
    }
    return { overflow, small }
  })
  report.responsive.push({ width, ...data })
  if (width === 390) {
    await p.screenshot({ path: path.join(outDir, 'mobile-hero.png') })
    await p.screenshot({ path: path.join(outDir, 'mobile-full.png'), fullPage: true })
    // menú móvil
    const menuBtn = p.locator('button[aria-controls="mobile-menu"]')
    await menuBtn.click()
    await p.waitForTimeout(450)
    report.mobileMenu = {
      dialog: (await p.locator('#mobile-menu[role="dialog"]').count()) === 1,
      focusInside: await p.evaluate(() => !!document.activeElement?.closest('#mobile-menu')),
      bodyLocked: await p.evaluate(() => document.body.style.overflow === 'hidden'),
    }
    await p.screenshot({ path: path.join(outDir, 'mobile-menu.png') })
    await p.keyboard.press('Escape')
    await p.waitForTimeout(450)
    report.mobileMenu.closedByEsc = (await p.locator('#mobile-menu').count()) === 0
    report.mobileMenu.focusReturned = await p.evaluate(
      () => document.activeElement?.getAttribute('aria-controls') === 'mobile-menu',
    )
    // búsqueda móvil
    await p.locator('button[aria-controls="site-search-panel"]').click()
    await p.waitForTimeout(350)
    await p.screenshot({ path: path.join(outDir, 'mobile-search.png') })
  }
  if (width === 768) {
    await p.screenshot({ path: path.join(outDir, 'tablet-full.png'), fullPage: true })
  }
  await ctx.close()
}

// ---- Rendimiento básico de carga ----
const perfCtx = await browser.newContext({ viewport: { width: 1366, height: 900 } })
const perfPage = await perfCtx.newPage()
await perfPage.goto(URL, { waitUntil: 'load' })
await perfPage.waitForTimeout(1200)
report.perf = await perfPage.evaluate(() => {
  const nav = performance.getEntriesByType('navigation')[0]
  const resources = performance.getEntriesByType('resource')
  const total = resources.reduce((sum, r) => sum + (r.transferSize || 0), 0)
  const largest = resources
    .slice()
    .sort((a, b) => (b.transferSize || 0) - (a.transferSize || 0))
    .slice(0, 5)
    .map((r) => ({ name: r.name.split('/').pop(), kb: Math.round((r.transferSize || 0) / 1024) }))
  const paint = performance.getEntriesByType('paint')
  return {
    domContentLoaded: Math.round(nav.domContentLoadedEventEnd),
    load: Math.round(nav.loadEventEnd),
    transferKB: Math.round(total / 1024),
    resourceCount: resources.length,
    largest,
    fcp: Math.round(paint.find((p) => p.name === 'first-contentful-paint')?.startTime ?? 0),
  }
})
await perfCtx.close()
await browser.close()

console.log(JSON.stringify(report, null, 2))
