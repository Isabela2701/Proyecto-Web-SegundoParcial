# Auditoría UX/UI y propuesta visual ESPE

## Alcance

Esta carpeta contiene una propuesta responsive para la portada, Bibliotecas y Alumni, además de un informe de revisión. La auditoría de la interfaz actual se hizo sobre `../index.html` y `../css/styles.css`, que son la recreación académica guardada en este repositorio. La página oficial anuncia una plataforma que reúne información, servicios, oferta académica, investigación y actividades universitarias, con el propósito de agilizar la navegación y hacer más accesible el acceso a esos contenidos ([ESPE, nuevo sitio institucional](https://www.espe.edu.ec/noticias/la-espe-presenta-su-nuevo-sitio-web-institucional-innovacion-y-transformacion-digital-al-servicio-de-la-comunidad-universitaria/)). No se afirma que esta copia represente exactamente cada componente del sitio oficial en producción.

La revisión del código identifica riesgos de diseño. No incluye pruebas con usuarios, auditoría automatizada completa ni mediciones de rendimiento de campo. Por eso los Core Web Vitals se presentan como objetivos de aceptación, no como resultados actuales.

## Auditoría breve de la recreación actual

- La navegación principal ofrece siete enlaces y la barra superior agrega accesos y redes. La oferta inicial queda repartida entre dos grupos con varios destinos simultáneos.
- El buscador de oferta presenta cuatro selectores y un botón a la vez. La pantalla inicial puede mostrar tres criterios y revelar los adicionales bajo demanda.
- `css/styles.css` mezcla breakpoints de 1100, 900, 800, 650, 560 y 390 px, con reglas repetidas. Esto dificulta mantener una jerarquía consistente entre anchos.
- El hero usa una altura fija de 400 px. El panel del campus usa ancho fijo de 312 px. El formulario emplea una cuadrícula de ancho rígido para varios controles.
- Las imágenes del HTML no declaran dimensiones ni carga diferida. El hero tampoco tiene precarga declarada, lo que deja riesgo de desplazamiento y retraso de la imagen principal.
- La paleta local incorpora amarillo (`#ffdf44`), cian (`#20a4d8`) y violeta (`#8643bd`) además de verdes y neutros, en desacuerdo con el alcance blanco-verde.
- El botón local `#29aa69` con texto blanco obtiene aproximadamente **2.98:1**. El token `#2eaa6c` sobre blanco obtiene **2.97:1**. Ambos quedan bajo 4.5:1 para texto normal y bajo 3:1 para texto grande.
- Se ven bloques de contenido y tarjetas con alturas fijas o columnas definidas a mano. Conviene cambiar a contenido intrínseco, cuadrículas fluidas y dimensiones reservadas para imágenes.

## Mejoras por heurística y criterio

| Heurística aplicada | Cambio propuesto | Justificación técnica | Cómo se verifica |
|---|---|---|---|
| Ley de Hick | Limitar la navegación principal a cinco categorías. Dejar cuatro accesos de servicio en una franja separada y mostrar tres filtros iniciales. Guardar filtros secundarios en “Más filtros”. | Menos alternativas simultáneas reduce el tiempo de decisión y separa orientación global de tareas frecuentes. No se ocultan contenidos importantes, se jerarquizan. | Contar cinco enlaces en el menú y tres selectores visibles antes de abrir “Más filtros”. Probar encontrar oferta académica, noticias y contacto en una revisión moderada. |
| Ley de Fitts | Dar 44 × 44 px o más a botones, enlaces de menú y controles táctiles. Situar “Buscar programas” junto al último filtro y usar tarjetas con áreas enlazables amplias. | Los objetivos grandes y cercanos reducen el esfuerzo de puntería y los errores de toque. El diseño supera el mínimo de 24 × 24 CSS px de WCAG 2.2 AA para objetivos, salvo excepciones. La relación tamaño-distancia está descrita por [Nielsen Norman Group](https://www.nngroup.com/articles/fitts-law/). | Medir alto y ancho de objetivos en DevTools. Probar navegación con teclado, mouse y pantalla táctil a 320–480 px. |
| Ley de Miller, aplicada como agrupación 4±1 | Presentar accesos como grupos de tres a cinco tareas. Limitar las tarjetas visibles de noticias a tres y mantener cada tarjeta en una sola categoría. | “4±1” se adopta como regla conservadora de agrupación para escaneo. Precisión conceptual: Miller describió el conocido 7±2, mientras que la revisión de Cowan plantea una capacidad cercana a cuatro chunks ([Cowan, 2001](https://pubmed.ncbi.nlm.nih.gov/11515286/)). | Revisar que cada grupo tenga de tres a cinco elementos y que los rótulos permitan reconocer el grupo sin leer todas las descripciones. |
| Ley de Jakob | Mantener convenciones conocidas de portal universitario: logotipo enlazado al inicio, navegación superior, búsqueda bajo “Oferta académica”, noticias con fecha y un acceso claro a Mi ESPE. | Los usuarios esperan patrones que ya conocen de otros sitios. La consistencia reduce aprendizaje adicional y evita cambiar nombres de tareas familiares ([NN/g](https://www.nngroup.com/articles/end-of-web-design/)). | Prueba de primer clic con estudiantes, aspirantes y personal. Comparar si reconocen navegación, admisiones, buscador y acceso Mi ESPE sin explicación previa. |
| Mobile-first y diseño responsivo | Usar base de una columna y navegación desplegable. Reorganizar tarjetas, controles y jerarquía en 480, 768, 1024 y 1280 px. Utilizar `clamp()`, `minmax()` y `auto-fit` o cuadrículas fluidas. | El contenido se adapta al ancho disponible sin fijar dimensiones de pantalla. La navegación permanece desplegable en móvil y tableta y pasa a una sola fila cuando cabe en escritorio. | Revisar 320, 390, 480, 768, 1024 y 1280 px. Confirmar que no haya scroll horizontal, texto cortado ni objetivos superpuestos. |
| Jerarquía visual y sistema de diseño | Aplicar escala tipográfica de proporción 1.25, cuerpo base de 16 px y espaciado de 4/8 px. Usar verde oscuro en texto, CTA y foco. Mantener superficies blancas dominantes con verde pálido solo para separar grupos. | Tamaño, contraste, peso y espacio indican prioridad de forma repetible. Las sombras se reservan para separar superficies funcionales. El verde institucional medio no se usa para texto sobre blanco porque no llega al contraste mínimo. | Inspeccionar los tokens CSS. Calcular contraste con una herramienta WCAG y revisar niveles de encabezados, ancho de lectura y consistencia de espaciado. |
| Gestalt: proximidad y similitud | Agrupar noticias, servicios y filtros con intervalos regulares. Mantener el mismo patrón de tarjeta para elementos del mismo tipo. | La distancia y la repetición visual aclaran qué elementos pertenecen juntos y cuáles son accionables. Reduce lecturas ambiguas. | Pedir a participantes que agrupen mentalmente los contenidos y localicen un acceso sin conocer previamente la maqueta. |
| Gestalt: cierre y continuidad | Evitar bordes alrededor de cada texto. Usar espacios, alineación de columnas, separadores selectivos y una cuadrícula compartida para guiar el recorrido vertical. | El ojo completa grupos con menos ruido visual y sigue alineaciones estables entre secciones. | Comprobar alineaciones a 480, 768 y 1280 px. Revisar con captura de página completa y una prueba de escaneo de 5 segundos. |
| Gestalt: figura-fondo | Reservar el verde saturado para CTA, activo y foco. Colocar texto sobre blanco o verde oscuro con contraste comprobado. Evitar superficies verdes extensas que compitan con noticias y oferta. | La separación figura-fondo mantiene legible el contenido y conserva la identidad institucional verde y blanca. | Verificar contraste, jerarquía de CTA y lectura en escala de grises o con simulación de baja visión. |
| WCAG 2.2 AA y POUR | Proveer texto alternativo, encabezados semánticos, navegación por teclado, foco visible, etiquetas persistentes, mensajes `aria-live` y errores asociados con `aria-describedby`. | Perceptible ofrece alternativas y contraste. Operable permite teclado y objetivos suficientes. Comprensible usa nombres y mensajes claros. Robusto conserva semántica compatible con tecnologías de asistencia. WCAG pide 4.5:1 para texto normal y 3:1 para texto grande ([W3C, contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)). | Ejecutar axe o Lighthouse, revisar manualmente teclado y VoiceOver/NVDA, comprobar foco, labels, errores y mensajes dinámicos. La revisión automatizada no sustituye pruebas manuales. |
| Rendimiento y Core Web Vitals | Servir AVIF con WebP de respaldo y `srcset`. Declarar `width` y `height`. Precargar el hero y asignarle prioridad alta. Aplicar `loading="lazy"` solo a imágenes bajo el fold. No insertar contenido por encima del contenido actual. | Metas “Good” para el percentil 75 son LCP ≤ 2.5 s, INP ≤ 200 ms y CLS ≤ 0.1 según [web.dev](https://web.dev/articles/vitals?authuser=115). Dimensiones reservadas y actualizaciones en sitio estable ayudan a controlar CLS. Menos JavaScript y handlers breves reducen trabajo y mejoran INP. | Medir móvil y escritorio con PageSpeed Insights o datos de campo en percentil 75. Confirmar LCP, INP y CLS en pruebas repetidas y revisar el waterfall del hero. |
| Microinteracciones con trigger, rules, feedback y loops/modes | Menú: trigger con botón; rules con estado abierto/cerrado, Escape y clic en enlace; feedback con `aria-expanded` y transición de 180 ms; loop al cerrar vuelve el foco al botón. Formulario: trigger en envío; rules de formato y campos requeridos; feedback inline y mensaje de éxito con check; loop permite corregir y volver a enviar. | La respuesta inmediata reduce incertidumbre. Los estados accesibles evitan que la animación sea la única señal. `prefers-reduced-motion` elimina movimiento no esencial. | Probar estados válidos e inválidos, Enter, Escape, foco visible, anuncios de lector de pantalla y preferencia de movimiento reducido. |
| Stack técnico | Para integrar en este repositorio, usar Vue 3 con Vite y componentes pequeños. Tailwind 4 puede convivir con tokens CSS. El prototipo de esta carpeta se deja en HTML, CSS y JavaScript nativo para abrirlo sin instalar paquetes. Añadir Radix Vue o shadcn-vue solo si aparecen diálogos, menús complejos u otros patrones que lo justifiquen. | `ESPE_IA` ya utiliza Vue 3, Vite y Tailwind 4, así que mantener ese stack evita introducir otra cadena de herramientas. La demo estática valida diseño e interacción sin sumar dependencias ni configuración. | Abrir `index.html` directamente. Para integrarlo luego, pasar cabecera, filtros, tarjetas y formulario a componentes Vue y compilar con `npm run build` dentro de `ESPE_IA`. |

## Breakpoints y jerarquía

| Ancho | Navegación y jerarquía | Tarjetas y controles |
|---|---|---|
| Menos de 480 px | Menú desplegable. Hero con título breve y CTA prioritario. Contenido en una columna. | Filtros apilados. Accesos y noticias en una columna. Controles de al menos 44 px. |
| Desde 480 px | Menú desplegable. Se amplía el espacio lateral y el hero. | Formulario y accesos pasan a dos columnas, conservando una lectura lineal. |
| Desde 768 px | Menú aún desplegable para evitar comprimir etiquetas en tabletas. La introducción y contacto usan dos columnas cuando hay ancho suficiente. | Noticias en dos columnas. Controles y tarjetas mantienen espacio entre sí. |
| Desde 1024 px | Navegación principal en línea. Hero y CTA comparten jerarquía con imagen amplia. | Accesos en cinco columnas y noticias en tres. Filtros pasan a tres criterios y botón en una fila. |
| Desde 1280 px | Contenido centrado, lectura limitada a 1216 px y espaciado ampliado. | Tres noticias con separación estable y composición más amplia. |

## Tokens de diseño y contraste

```css
:root {
  --white: #ffffff;
  --green-50: #eef7f1;
  --green-100: #d7efe1;
  --green-500: #2eaa6c; /* decorativo, nunca texto sobre blanco */
  --green-600: #007746; /* 5.63:1 contra blanco */
  --green-700: #00633d; /* 7.36:1 contra blanco */
  --green-800: #005b37; /* 8.23:1 contra blanco */
  --green-950: #00301d;
  --text: var(--green-950);
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 16px;
  --space-4: 24px;
  --space-5: 32px;
  --space-6: 40px;
  --space-7: 48px;
  --space-8: 64px;
}
```

El blanco sobre `green-700` alcanza 7.36:1. El texto normal sobre blanco usa `green-700` o un token aún más oscuro. `green-500` tiene menos de 3:1 contra blanco, así que queda fuera de texto, controles y estados que dependan solo del color. Los valores y reglas implementados están en `styles.css`.

La escala modular propuesta parte de 16 px y multiplica por 1.25. Los pasos son 16, 20, 25, 31.25, 39.06 y 48.83 px. Los títulos fluidos usan `clamp()` para no saltar abruptamente entre anchos.

## Ejemplos de implementación

### Hero con imagen adaptable y dimensiones reservadas

```html
<link rel="preload" as="image" href="assets/hero-960.avif"
  imagesrcset="assets/hero-640.avif 640w, assets/hero-960.avif 960w, assets/hero-1116.avif 1116w"
  imagesizes="100vw" type="image/avif" fetchpriority="high">

<img src="assets/hero-960.webp" width="1116" height="464"
  alt="Campus de la ESPE en Sangolquí" fetchpriority="high">

<img src="assets/news-digital.avif" width="800" height="500"
  alt="Persona utilizando una computadora portátil" loading="lazy" decoding="async">
```

### Foco visible y tipografía fluida

```css
:focus-visible {
  outline: 3px solid var(--green-700);
  outline-offset: 3px;
}

h1 {
  font-size: clamp(2.35rem, 5.6vw, 4rem);
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
}
```

### Movimiento respetuoso y estabilidad

```css
.menu-panel {
  transition: opacity 180ms ease, transform 180ms ease;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

Los mensajes de formulario reservan altura con `min-height`, las tarjetas de noticias reservan su área con `aspect-ratio` y el prototipo no desplaza bloques existentes al recibir feedback.

## Verificación y límites

- Contrastes de los tokens principales calculados con la fórmula WCAG relativa. El prototipo usa `green-700` para el texto de enlaces y el botón principal.
- Las imágenes del hero declaran dimensiones y se precargan. Las tres noticias están bajo el primer bloque y usan carga diferida.
- El menú, el buscador de oferta y el formulario tienen interacciones locales. El formulario solo valida y muestra confirmación, no transmite datos.
- Pendiente antes de publicación: ejecutar axe/Lighthouse, hacer pruebas con lector de pantalla y usuarios, comprobar cada breakpoint en navegador y medir Core Web Vitals de campo. La maqueta por sí sola no demuestra conformidad ni un resultado Good de rendimiento.

La página Alumni tiene su propio registro de fuentes y decisiones en `ALUMNI.md`. Su propósito es orientar a graduados hacia los enlaces oficiales y organizar la información institucional en bloques claros. No reproduce los contadores que actualmente aparecen como cero ni presenta como activo el servicio de carnetización que la fuente marca como suspendido.

## Fuentes

- [Portal institucional de la ESPE](https://www.espe.edu.ec/)
- [Página Alumni de la ESPE](https://www.espe.edu.ec/alumni/)
- [Nuevo sitio institucional de ESPE](https://www.espe.edu.ec/noticias/la-espe-presenta-su-nuevo-sitio-web-institucional-innovacion-y-transformacion-digital-al-servicio-de-la-comunidad-universitaria/)
- [WCAG 2.2, contraste mínimo, W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum)
- [Core Web Vitals, web.dev](https://web.dev/articles/vitals?authuser=115)
- [Ley de Fitts, Nielsen Norman Group](https://www.nngroup.com/articles/fitts-law/)
- [Ley de Jakob, Nielsen Norman Group](https://www.nngroup.com/articles/end-of-web-design/)
- [Cowan sobre capacidad de memoria de trabajo](https://pubmed.ncbi.nlm.nih.gov/11515286/)
