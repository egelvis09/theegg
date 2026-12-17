# MailAmericas Operaciones

Sistema de interfaz para las herramientas de bodega de MailAmericas: proceso de contenedores, proceso y procesamiento de series, y expedición. Está hecho para operarios que trabajan de pie, con pistola de escaneo, mirando la pantalla a un metro de distancia.

## Principios

1. **El escaneo manda.** El panel de escaneo es el punto de entrada de cada pantalla. El input recibe el foco al llegar y después de cada lectura. El resultado aparece grande en *Último escaneado*, no en un mensaje chico.
2. **Lo seguro es lo fácil.** El escáner envía Enter, así que el botón con foco en una confirmación es siempre la opción que no rompe nada (por ejemplo, “Mantener en la serie”).
3. **Un verde por vista.** `ma-color-brand-green` marca la única acción principal. El naranja (`ma-color-brand-orange`) se reserva para escanear y seleccionar.
4. **Datos antes que decoración.** Los códigos se muestran completos y los conteos grandes. Las ilustraciones solo aparecen en paneles de escaneo y confirmaciones.

## Voz y copy

Español neutro, tuteo, frases cortas y en voz activa.

- **Botones:** verbo + objeto, y dicen el resultado. “Confirmar creación”, “Cerrar e imprimir etiquetas”, “Sacar de la serie y agregar”. Nunca “Aceptar”, “OK”, “No agregar” ni “De igual forma”.
- **Advertencias:** qué pasó, qué implica y cómo seguir. *“Si agregas este contenedor solo, saldrá de la serie. Para expedirlos juntos, escanea el código de la serie.”*
- **Estados vacíos:** qué es, por qué está vacío y cómo empezar. *“No hay series abiertas. Usa ‘Crear’ para abrir la primera.”*
- **Toasts:** repiten la acción en pasado. “Cerrar serie” → “Serie cerrada”.
- **Términos fijos:**
  - *serie* es femenino: “la serie”, “series seleccionadas”.
  - *contenedor*.
  - *escanear*.
  - *expedir* y *expedición*.
  - *Abierto* / *Cerrado* como estados.
  - *Alias* es el número corto de la serie.
- **Tiempos:** “Hace instantes”, “Hace 1 minuto”, “Hace N minutos”.

## Fundamentos visuales

**Color.** El fondo de página es `ma-color-neutral-bg` y el contenido vive en hojas y tarjetas `ma-color-neutral-surface`. El texto va en `ma-color-neutral-ink` (títulos) y `ma-color-neutral-ink-2` (interfaz); las etiquetas en `ma-color-neutral-slate`. Los bordes y divisores usan `ma-color-neutral-line`. Los estados solo tienen dos colores sólidos: `ma-color-status-open` y `ma-color-status-closed`. Los fondos suaves (`ma-color-brand-green-soft`, `ma-color-brand-orange-soft`, `ma-color-brand-amber-soft`) marcan zonas de escaneo y confirmación.

**Tipografía.** Una sola familia, Inter.

| Estilo | Tamaño | Uso |
|---|---|---|
| `page-title` | 28/500 | Título de página. |
| `scan-value` | 26/600 | Datos de lectura a distancia. |
| `section-title` | 20/500 | Secciones y modales. |
| `body` | 14/400 | Texto corrido. |
| `cell` | 12.5 | Celdas de tabla. |
| `meta` | 11 | Tiempos. |

Las mayúsculas se usan solo en los rótulos de *Último escaneado* y en la etiqueta SERIE de las tarjetas.

**Espacio y forma.**
- Espaciado en pasos de 4 px (`ma-space-1` … `ma-space-8`).
- Radio `ma-radius-md` (6 px) para controles; `ma-radius-lg` (10 px) para hojas y tarjetas; `ma-radius-xl` (12 px) para modales.
- La elevación es casi plana: `ma-shadow-card` para tarjetas de serie y `ma-shadow-modal` para diálogos.

**Controles.**
- Alto base de 36 px (`ma-size-control-md`).
- 44 px (`ma-size-control-lg`) en confirmaciones, Expedición y cualquier pantalla táctil.
- Acciones de fila de 30 px (`ma-size-control-sm`).

## Iconografía e ilustración

- **Íconos de interfaz:** trazo lineal de 1.6–2 px con `currentColor`. Están en `window.MAOps.I`: `search`, `plus`, `cube`, `archive`, `box`, `box3d`, `eye`, `x`, `warn`, entre otros.
- **Íconos del equipo** (`window.MAOps.TEAM_ICONS` y el grupo *Iconos*): asignar, cerrar, ver escaneos e imprimir. Usan viewBox 36 y se muestran a 30 px en la columna Acciones.
- **Ilustraciones** (grupo *Ilustraciones*): cajas isométricas en tonos kraft con cinta gris pizarra.
  - *boxes*: paneles de escaneo.
  - *trolley*: confirmación de cierre.
  - *crate*: advertencia de serie.
  - *parcel*: Expedición.
  - *barcode*: estado vacío de *Último escaneado*.

No hay archivo oficial del logo en este sistema. Usa el logotipo de marca aprobado; no redibujes la marca.

## Patrones de pantalla

- **Lista con pestañas:** título con regreso, pestañas tipo carpeta con contador, acciones a la derecha, y la hoja con filtros, tabla y paginación.
- **Estación de escaneo:** dos columnas. A la izquierda, el panel de escaneo y *En proceso*. A la derecha, *Último escaneado* y *Anteriores*.
- **Selección en doble columna** (modal xl): a la izquierda el escaneo y el total disponible; a la derecha lo seleccionado; en el pie, la acción masiva.

## Contraste

AA pide 4.5:1 para texto normal.

- **Ya corregidos:** `ma-color-status-open`, `ma-color-status-closed` y `ma-color-status-danger` están ajustados para cumplir. El diseño original fallaba en los tres.
- **Pendientes de decisión de marca:**
  - Texto blanco sobre `ma-color-brand-green` da 4.07:1. Propuesta: usar `ma-color-brand-green-hover` (5.65:1) como fondo base del botón.
  - Texto blanco sobre `ma-color-brand-orange` da 2.32:1. Propuesta: texto `ma-color-neutral-ink` sobre el naranja (7.83:1).
- `ma-color-neutral-placeholder` sirve solo para placeholders.
