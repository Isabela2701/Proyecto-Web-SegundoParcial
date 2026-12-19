# Propuesta de bibliotecas ESPE

## Archivos

- `biblioteca.html` contiene la portada, accesos digitales, fichas de sedes y datos de contacto.
- `bibliotecas.css` amplía el sistema visual de `styles.css` con la composición específica de bibliotecas.
- `bibliotecas.js` filtra las fichas por nombre, sede, horario o servicio y anuncia el total visible.
- `assets/biblioteca-*` son variantes AVIF y WebP de la imagen de biblioteca usada en el hero.

La maqueta se abre desde `biblioteca.html`. La portada compartida `../ux-ui-propuesta/index.html` enlaza a esta página mediante `../ESPE_IA/biblioteca.html`.

## Contenido y fuentes

La página oficial consultada describe una red de ocho bibliotecas, seis tipos de recursos digitales y servicios para la comunidad académica y militar ([Bibliotecas ESPE](https://www.espe.edu.ec/bibliotecas/)). La propuesta conserva las ocho sedes, reorganiza sus servicios y presenta los horarios publicados en fichas consistentes. Se recomienda confirmar los horarios con la sede antes de una visita porque pueden cambiar en feriados o recesos.

Los tokens de interfaz permanecen en blanco y verde. La fotografía y el logotipo locales conservan sus colores de origen.

Los accesos externos llevan a servicios oficiales:

- [Catálogo integrado](https://catalogo.espe.edu.ec/CatalogoSIBESPE/Home/BusquedaAvanzada)
- [Bases de datos científicas](https://biblioteca.espe.edu.ec/base-de-datos-cientificas/)
- [Libros electrónicos](https://biblioteca.espe.edu.ec/libros-electronicos-a-perpetuidad/)
- [Repositorio institucional](https://repositorio.espe.edu.ec/home)
- [Herramienta de verificación de similitud](https://biblioteca.espe.edu.ec/herramienta-de-verificacion/)
- [Redes colaborativas](https://biblioteca.espe.edu.ec/redes-colaborativas/)

## Cambios de UX

- La navegación local usa cinco enlaces con destinos familiares.
- Seis accesos digitales se ordenan en tres grupos temáticos de dos recursos.
- Las ocho sedes se presentan en dos grupos editoriales de cuatro, universitarias y de formación militar, para que el directorio se pueda recorrer por partes.
- Un único campo filtra ocho sedes por ubicación, horario o servicio. El conteo y el estado sin resultados se anuncian con `aria-live`.
- Los servicios de cada sede usan `details` y `summary` para conservar la información completa en un formato escaneable.
- La página parte de móvil y usa 480, 768, 1024 y 1280 px. Conserva foco visible, áreas táctiles de 44 px, imágenes con dimensiones y precarga del hero.
- La búsqueda de libros se delega al catálogo institucional. No se presenta un formulario local como si estuviera conectado a ese catálogo.

La división de sedes en dos grupos es una decisión de presentación para esta maqueta y no una taxonomía institucional declarada por ESPE.

## Nota editorial

El índice de la página original enumera ESMIL, pero el detalle de esa biblioteca aparece como “EMIL”. Esta propuesta usa ESMIL de manera consistente y deja constancia de la diferencia. Los horarios y servicios reproducen la fuente consultada y requieren confirmación institucional antes de publicarse como información operativa definitiva.

La versión es estática. El filtro funciona en el navegador, mientras que los recursos digitales enlazan a los sistemas institucionales. No se consultan ni almacenan datos personales.

