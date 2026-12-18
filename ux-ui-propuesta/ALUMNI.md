# Página Alumni ESPE

Propuesta visual responsive para graduados de la Universidad de las Fuerzas Armadas ESPE. Se abre en `alumni.html` y reutiliza la navegación y los tokens de `styles.css`. Cada enlace de cabecera tiene un pictograma relacionado con su destino. El favicon muestra el escudo institucional obtenido del logotipo local de ESPE. La página es estática y no recopila información personal.

## Cambios por principio de UX

| Heurística aplicada | Cambio propuesto | Justificación técnica | Cómo se verifica |
|---|---|---|---|
| Ley de Hick | El menú tiene cinco destinos. El hero prioriza dos acciones, registro y relatos. | Una elección inicial acotada permite reconocer las tareas principales con rapidez. | Contar cinco enlaces de navegación y probar el registro y el acceso a relatos en primer vistazo. |
| Ley de Fitts | Los botones y enlaces de acción reutilizan el tamaño mínimo de 44 px del sistema. | Los objetivos táctiles amplios reducen errores de toque, especialmente en móvil. | Medir los controles con DevTools en 320, 480 y 768 px. |
| Ley de Miller | Beneficios en cuatro grupos de cuatro elementos. Cuatro historias aparecen inicialmente y las demás se revelan a demanda. | Los bloques pequeños permiten escanear contenido y reconocer grupos sin leer una lista larga. | Confirmar cuatro categorías, cuatro elementos por tarjeta y ocho relatos tras activar el botón. |
| Ley de Jakob | Se conservan logotipo hacia el inicio, ruta de navegación, menú superior, enlaces institucionales y contacto por correo. | Son patrones familiares en portales universitarios y reducen el aprendizaje de una página secundaria. | Revisar navegación con teclado y localizar inicio, registro, revista y contacto. |
| Mobile-first | Una columna en móvil, cuadrículas fluidas desde 480 px, propósito y contacto a dos columnas en 768 px, beneficios en cuatro columnas desde 1024 px y relatos en cuatro columnas desde 1280 px. | `clamp()`, `minmax()` y `auto-fit` adaptan el contenido sin fijar anchos de pantalla. | Probar 320, 390, 480, 768, 1024 y 1280 px sin scroll horizontal. |
| Jerarquía y Gestalt | Blanco como superficie dominante, verde oscuro para texto y CTA, verde pálido para agrupar secciones, tarjetas similares para beneficios y relatos. | Proximidad y similitud ayudan a reconocer categorías. Alineación y espaciado continuo guían el recorrido, con contraste suficiente entre figura y fondo. | Comprobar tokens, contraste de texto y consistencia entre las cuatro tarjetas de cada grupo. |
| WCAG 2.2 AA y POUR | HTML semántico, orden de encabezados, enlace para saltar contenido, foco visible, botón de relatos con `aria-expanded`, estado anunciado y enlaces con texto descriptivo. | La estructura favorece percepción, operación por teclado, comprensión y compatibilidad con tecnologías de asistencia. | Revisar teclado, foco, lector de pantalla y contraste. La revisión manual y axe/Lighthouse siguen pendientes. |
| Rendimiento | El hero usa imágenes locales AVIF/WebP, `srcset`, dimensiones explícitas y precarga. La página no inserta contenido por encima del hero. | La reserva de espacio ayuda a evitar cambios de diseño y la precarga prioriza el recurso visual principal. | Revisar el panel de red y medir LCP, INP y CLS en ejecución. Los Core Web Vitals de campo aún no han sido medidos. |
| Microinteracción | El botón “Ver más historias” revela tarjetas ya presentes en el documento, actualiza `aria-expanded`, cambia su texto y anuncia el resultado. | La respuesta es inmediata y no reemplaza nodos existentes ni exige datos. | Activar y volver a ocultar historias con teclado, y verificar el mensaje de estado y la expansión accesible. |

## Contenido y decisiones

- Se mantiene el mensaje de comunidad Alumni y la relación continua entre graduados y universidad.
- Los beneficios se resumen en formación, conexiones, trayectoria y contribución institucional.
- Ocho relatos se presentan como tarjetas tipográficas con iniciales decorativas. No se reutilizan fotografías de otras páginas para evitar atribuirlas a graduados equivocados.
- El enlace de registro conduce al portal oficial `graduado.espe.edu.ec`. La Revista Alumni abre la página institucional de ejemplares.
- El contacto y la propuesta para presentar emprendimientos usan `mailto:alumni@espe.edu.ec`. No existe un envío local ni se simula confirmación de correo.
- La página oficial muestra contadores como `0 K+`; se omiten porque no constituyen una cifra confiable de graduados. También indica que la carnetización está suspendida y no se promociona como beneficio vigente.
- El hero reutiliza una imagen local del campus. La fotografía mantiene sus tonos naturales, mientras los componentes de interfaz se limitan a la paleta institucional blanca y verde.

## Fuentes oficiales revisadas

- [Alumni ESPE](https://www.espe.edu.ec/alumni/)
- [Registro Alumni](https://graduado.espe.edu.ec/)
- [Revista Alumni](https://www.espe.edu.ec/alumni-revistas/)

La información de perfiles y beneficios se resume a partir de la página Alumni. Los nombres de cargos y organizaciones corresponden a lo que publica esa fuente al momento de la revisión. El prototipo no acredita ni actualiza de forma independiente las trayectorias profesionales.
