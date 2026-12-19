import { programs, quickPrograms } from './src/data/content.js'

const form = document.querySelector('#study-form')
const status = document.querySelector('#study-status')
const resultGrid = document.querySelector('#study-results')
const resultsRegion = document.querySelector('#program-results')
const shortcuts = document.querySelector('#program-shortcuts')
let applyingPreset = false

const normalize = (value) =>
  value
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

function getFilters() {
  return {
    query: normalize(form.elements.query.value),
    type: form.elements.type.value,
    campus: form.elements.campus.value,
    modality: form.elements.modality.value,
    level: form.elements.level.value,
  }
}

function getMatches(filters) {
  const tokens = filters.query.split(/\s+/).filter(Boolean)
  return programs.filter((program) => {
    const matchesFields =
      (!filters.type || program.type === filters.type) &&
      (!filters.campus || program.campus === filters.campus) &&
      (!filters.modality || program.modality === filters.modality) &&
      (!filters.level || program.level === filters.level)

    const searchable = normalize(
      `${program.name} ${program.type} ${program.level} ${program.modality} ${program.campus} ${program.duration}`,
    )
    const matchesQuery = tokens.every((token) => searchable.includes(token))
    return matchesFields && matchesQuery
  })
}

function createProgramCard(program) {
  const card = document.createElement('article')
  card.className = 'portal-program-card'

  const heading = document.createElement('h3')
  heading.textContent = program.name

  const duration = document.createElement('p')
  duration.textContent = `Duración referencial: ${program.duration}`

  const details = document.createElement('ul')
  details.setAttribute('aria-label', 'Características del programa')
  ;[program.type, program.modality, program.campus].forEach((value) => {
    const item = document.createElement('li')
    item.textContent = value
    details.append(item)
  })

  const link = document.createElement('a')
  link.href = 'https://www.espe.edu.ec/admision/'
  link.target = '_blank'
  link.rel = 'noopener'
  link.textContent = 'Consultar admisiones ↗'
  link.setAttribute('aria-label', `Consultar admisiones para ${program.name}`)

  card.append(heading, duration, details, link)
  return card
}

function updateShortcutStates(filters) {
  for (const button of shortcuts.querySelectorAll('button[data-preset]')) {
    const preset = quickPrograms[Number(button.dataset.preset)]
    const selected =
      Object.entries(preset.filters).every(([key, value]) => filters[key] === value) &&
      Object.keys(filters).every((key) => Object.hasOwn(preset.filters, key) || !filters[key])
    button.setAttribute('aria-pressed', String(selected))
  }
}

function showResults({ scroll = true } = {}) {
  const filters = getFilters()
  const matches = getMatches(filters)
  resultGrid.replaceChildren()
  resultGrid.hidden = false
  resultsRegion.setAttribute('aria-busy', 'true')

  if (matches.length) {
    status.textContent = `${matches.length} ${matches.length === 1 ? 'programa encontrado' : 'programas encontrados'}. La muestra incluye ${programs.length} opciones.`
    for (const program of matches) resultGrid.append(createProgramCard(program))
  } else {
    status.textContent = 'No encontramos coincidencias. Prueba con menos filtros o limpia la búsqueda.'
  }

  resultsRegion.setAttribute('aria-busy', 'false')
  updateShortcutStates(filters)

  if (scroll) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() =>
      resultsRegion.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }),
    )
  }
}

function renderShortcuts() {
  quickPrograms.forEach((quick, index) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.preset = String(index)
    button.setAttribute('aria-pressed', 'false')
    button.textContent = quick.label
    button.addEventListener('click', () => {
      applyingPreset = true
      form.reset()
      applyingPreset = false
      for (const [key, value] of Object.entries(quick.filters)) {
        form.elements[key].value = value
      }
      showResults()
    })
    shortcuts.append(button)
  })
}

form?.addEventListener('submit', (event) => {
  event.preventDefault()
  showResults()
})

form?.addEventListener('reset', () => {
  if (applyingPreset) return
  requestAnimationFrame(() => {
    resultGrid.replaceChildren()
    resultGrid.hidden = true
    status.textContent = 'Filtros limpios. Elige una búsqueda frecuente o aplica tus criterios.'
    updateShortcutStates(getFilters())
  })
})

renderShortcuts()

const sectionLinks = [...document.querySelectorAll('#main-nav a[href^="#"]')]
const observedSections = sectionLinks
  .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
  .filter((entry) => entry.section)

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
      if (!visible.length) return
      const current = visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0].target
      for (const { link, section } of observedSections) {
        if (section === current) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      }
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.15, 0.35, 0.6] },
  )
  observedSections.forEach(({ section }) => sectionObserver.observe(section))
}
