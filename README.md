# Portal ESPE - Propuesta web académica

Repositorio con dos propuestas del portal institucional de la Universidad de las Fuerzas Armadas ESPE:

| Carpeta | Versión | Enfoque |
| --- | --- | --- |
| `ux-ui-propuesta/` | Sin IA | Trabajo hecho a conciencia con HTML y CSS básicos, sin JavaScript ni frameworks. |
| `ESPE_IA/` | Con IA | Propuesta desarrollada con inteligencia artificial usando Vue 3, Vite y Tailwind CSS v4. |

---

## Requisitos previos

### Versión sin IA (`ux-ui-propuesta`)
- Un navegador web actualizado (Chrome, Edge, Firefox, etc.).
- No requiere Node.js, instalación de dependencias ni compilación.
- Opcional: un servidor local (Live Server de VS Code o `python -m http.server`) si se prefiere no abrir el archivo directamente.

### Versión con IA (`ESPE_IA`)
- Node.js 20.19.0 o superior, o 22.12.0 o superior (requisito de Vite 8). Recomendado: Node.js 22 LTS.
- npm (se instala junto con Node.js).
- Conexión a internet únicamente para ejecutar `npm install` la primera vez.
- Un navegador web actualizado.
- Opcional: Google Chrome instalado en `C:/Program Files/Google/Chrome/Application/chrome.exe` para ejecutar `npm run qa`.

> Nota para Windows con PowerShell: si `npm` muestra el error "la ejecución de scripts está deshabilitada", usa `npm.cmd` en lugar de `npm` (por ejemplo `npm.cmd run dev`) o habilita los scripts con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

---

## Cómo abrir la versión sin IA

1. Entra a la carpeta `ux-ui-propuesta/`.
2. Abre `index.html` con doble clic o arrástralo a tu navegador.
3. Desde la terminal también puedes hacer:

```powershell
cd ux-ui-propuesta
start index.html
```

Páginas disponibles (enlazadas desde el menú y el pie de página):

- `index.html`: inicio, buscador, oferta académica, investigación, vinculación, Alumni y noticias.
- `adminsion.html`: proceso de admisión de grado, nivelación, posgrado y formulario.
- `Atencion.html`: buzón de quejas, sugerencias y canal de denuncias.
- `alumni.html`: comunidad, beneficios, historias y contacto.
- `biblioteca.html`: recursos digitales, las 8 bibliotecas y contacto.
- `medios.html`: Radio ESPE, programación radial, podcast, club y ESPE TV.
- `mi-espe.html`: acceso a miESPE.

No requiere instalar nada ni ejecutar servidores.

---

## Cómo abrir la versión con IA

1. Abre una terminal en la carpeta `ESPE_IA/`.
2. Instala las dependencias (solo la primera vez):

```powershell
cd ESPE_IA
npm install
```

3. Inicia el servidor de desarrollo:

```powershell
npm run dev
```

4. Abre en el navegador la dirección que muestra Vite: `http://localhost:5173/`.

> Importante: no abras `ESPE_IA/index.html` con doble clic. Ese archivo es el punto de entrada de Vite y, si se abre directamente, la página se verá vacía. Siempre debe usarse `npm run dev` (o `npm run preview` tras compilar).

Si el puerto 5173 está ocupado, Vite usará automáticamente el siguiente puerto disponible.

### Compilar y previsualizar la versión de producción

```powershell
npm run build
npm run preview
```

La vista previa queda en `http://localhost:4173/` y el sitio compilado se genera en `ESPE_IA/dist/`.

### Scripts disponibles en `ESPE_IA`

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo en `http://localhost:5173/`. |
| `npm run build` | Genera la versión optimizada de producción en `dist/`. |
| `npm run preview` | Sirve la carpeta `dist/` en `http://localhost:4173/`. |
| `npm run optimize:images` | Regenera las imágenes AVIF y WebP de `src/assets/media/` a partir de `assets/images/` usando `sharp`. |
| `npm run qa` | Ejecuta pruebas automáticas con Playwright y axe-core sobre `http://localhost:4173/`; requiere `npm run preview` activo y Google Chrome instalado. Se puede cambiar la URL con la variable de entorno `QA_URL`. |

---

## Estructura del proyecto

```text
Proyecto-Web-SegundoParcial/
├── ESPE_IA/                      Versión con IA (Vue + Vite)
│   ├── index.html                Punto de entrada de Vite
│   ├── package.json              Dependencias y scripts
│   ├── vite.config.js            Configuración de Vite (puerto 5173)
│   ├── public/                   Archivos públicos (robots.txt)
│   ├── scripts/                  optimize-images.mjs y qa.mjs
│   ├── assets/images/            Imágenes fuente
│   └── src/                      App.vue, componentes, datos, estilos y media optimizada
├── ux-ui-propuesta/              Versión sin IA (HTML y CSS básicos)
│   ├── index.html
│   ├── adminsion.html
│   ├── Atencion.html
│   ├── alumni.html
│   ├── biblioteca.html
│   ├── medios.html
│   ├── mi-espe.html
│   ├── css/style.css             Único CSS compartido por todas las páginas
│   └── images/                   Imágenes .png y .jpg
├── Pagina_Extraible_ESPE/        Material adicional de apoyo
└── README.md
```

---

## Tecnologías y recursos usados

### Versión sin IA (`ux-ui-propuesta`)
- HTML5 básico (`header`, `nav`, `main`, `section`, `article`, `details`, `form`, `footer`).
- CSS3 en un único archivo (`css/style.css`): Flexbox, Grid, media queries (850 px y 550 px), menú hamburguesa con checkbox, `position: sticky`, `background-image` y `object-fit`.
- Imágenes locales en formato `.png` y `.jpg` dentro de `images/`.
- Sin JavaScript, sin variables CSS, sin frameworks y sin preprocesadores.

### Versión con IA (`ESPE_IA`)
- Vue 3.5 con componentes de archivo único (`.vue`).
- Vite 8.4 como servidor de desarrollo y empaquetador.
- Tailwind CSS v4 mediante `@tailwindcss/vite`.
- Iconos de `@lucide/vue`.
- Imágenes optimizadas en AVIF y WebP dentro de `src/assets/media/`.
- Calidad y accesibilidad: `playwright-core`, `axe-core` y `sharp` como dependencias de desarrollo.
- La página es una SPA de una sola vista con secciones: portada, métricas, buscador académico, investigación, oferta académica, Alumni, noticias, eventos, certificaciones, pie de página y herramientas flotantes (accesibilidad, etc.).

---

## Notas

- Todas las imágenes de ambos proyectos son locales; los enlaces externos apuntan a sitios oficiales de la ESPE.
- Proyecto académico elaborado para comparar una propuesta hecha a conciencia (sin IA) frente a una propuesta desarrollada con inteligencia artificial. No es una copia del código fuente propietario del portal oficial.
