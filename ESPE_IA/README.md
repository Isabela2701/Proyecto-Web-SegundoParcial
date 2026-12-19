# ESPE_IA

Propuesta estática para el portal ESPE, Bibliotecas y Alumni. Las páginas se abren con Live Server y funcionan sin Vite ni un proceso de compilación.

## Páginas

- `index.html` presenta accesos institucionales, un filtro local de programas y enlaces a Biblioteca y Alumni.
- `biblioteca.html` contiene el directorio de sedes y el filtro de bibliotecas.
- `alumni.html` presenta la comunidad de graduados y sus historias.

## Archivos principales

- `styles.css` comparte tipografía, colores, navegación y controles entre las páginas estáticas.
- `visual-refresh.css` aplica el refinamiento visual compartido, como cabeceras, tarjetas y jerarquía de secciones.
- `home.css` define la portada responsive.
- `app.js` controla el menú accesible. `home.js`, `bibliotecas.js` y `alumni.js` manejan sus interacciones específicas.
- `src/data/content.js` contiene los datos de muestra del buscador académico. Su importación usa módulos JavaScript nativos del navegador.
- `assets/` y `src/assets/media/` contienen imágenes locales y el icono institucional.
- `AUDITORIA.md`, `BIBLIOTECAS.md` y `ALUMNI.md` documentan los criterios de diseño y el alcance de las propuestas.

Para probarlo, inicia Live Server desde la carpeta `ESPE_IA` y abre `index.html`. El buscador de carreras muestra una muestra local y enlaza a admisiones para confirmar la oferta oficial. Las imágenes y estilos de las tres páginas se cargan desde rutas locales.
