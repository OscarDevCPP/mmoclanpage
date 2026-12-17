# Guía para contribuir

Gracias por ayudar a mejorar la web. Puedes informar de un problema, proponer contenido o enviar un cambio. Para preparar el entorno y consultar la vista previa, sigue el [README](../README.md). Para el alcance del contenido, consulta [Alcance de contenidos](alcance-de-contenidos.md).

## Antes de abrir un issue

Busca en los issues abiertos y cerrados para evitar duplicados; si ya existe uno, añade allí información nueva. En el selector de issues de GitHub, elige el formulario de fallo técnico, contenido u otra propuesta. Describe el problema y aporta los datos y pruebas que permitan comprenderlo; indica lo que no sepas. No incluyas datos privados, credenciales ni capturas sensibles.

El selector web no ofrece issues en blanco a colaboradores externos; las personas con permisos de escritura, mantenimiento o administración pueden seguir viendo esa opción. Los formularios orientan el envío web, pero no garantizan que todos los issues creados mediante CLI o API los hayan utilizado. En cualquier flujo, consulta y reutiliza la plantilla apropiada. Las plantillas estarán disponibles en GitHub cuando estén en la rama predeterminada del repositorio; editar estos archivos por sí solo no las activa allí.

## Preparar un pull request

1. Para cambios ordinarios, crea tu rama a partir de `develop` del repositorio original. Si trabajas desde un fork, selecciona el repositorio original y su rama `develop` como base del PR, y tu rama como origen; comprueba la base antes de enviarlo.
2. Explica el motivo, qué cambia y las áreas o archivos relevantes. Enlaza el issue relacionado si existe. Para contenido, indica fuentes y criterios cuando correspondan; no presentes como hecho algo sin verificar.
3. Describe qué comprobaste y con qué resultado, y qué quedó pendiente o fuera de alcance. Para cambios visuales, una captura puede ayudar. Usa la [plantilla de PR](../.github/pull_request_template.md) también si tu flujo no la precarga. La plantilla rellena el cuerpo, pero GitHub no obliga a conservar ni completar su texto.
4. Un mantenedor revisa y fusiona las contribuciones; también coordina las excepciones para releases y hotfixes e indica la base adecuada. Puede pedir aclaraciones y, si la información sigue siendo insuficiente, cerrar el issue o no aceptar el PR. No hay moderación automática asociada a estas plantillas.

### Uso de asistencia de IA

Con o sin IA, la persona que envía la contribución es responsable de revisarla. Consulta y reutiliza el formulario o plantilla pertinente, comprueba los hechos y las fuentes, distingue la evidencia de las incógnitas y declara las comprobaciones que no hiciste. No inventes resultados, fuentes ni datos del clan.

### Dos ejemplos ficticios de descripción

Estos ejemplos ilustran el formato; no son contribuciones ni verificaciones reales.

**Cambio pequeño.** Motivo: corregir una errata ficticia en un título. Cambios: una palabra en la página afectada. Fuentes/criterios: ortografía del texto existente. Verificación: lectura del cambio; sin prueba visual. Issue: no aplica.

**Guía del Compendio.** Motivo: proponer una guía ficticia sobre una actividad. Cambios: texto y sección de la guía nueva. Fuentes/criterios: referencia ficticia identificada como pendiente de verificar; claridad para principiantes. Verificación: lectura editorial; mecánicas y visualización pendientes. Issue: no aplica. Antes de enviar una guía real, sustituye estos datos por fuentes y resultados reales o indica explícitamente las incógnitas.
