# Design System — MailAmericas Operaciones

Sistema de interfaz para las herramientas operativas de bodega y Hub de MailAmericas. Diseñado para operarios que trabajan de pie, con pistola de escaneo, leyendo la pantalla a ~1 metro de distancia.

Fuente base en el repositorio:
- [README.md](design-system/MailAmericas%20Operaciones/README.md)
- [tokens.css](design-system/MailAmericas%20Operaciones/tokens.css)
- [bundle.css](design-system/MailAmericas%20Operaciones/components/bundle.css)
- [bundle.js](design-system/MailAmericas%20Operaciones/components/bundle.js)
- [manifest.json](design-system/MailAmericas%20Operaciones/manifest.json)

---

## 1. Principios de diseño

1. **El escaneo manda.** El panel de escaneo es el punto de entrada de cada pantalla. El input recibe el foco al llegar y después de cada lectura. El resultado aparece grande en *Último escaneado* / *Seguimiento*, no en un mensaje chico.
2. **Lo seguro es lo fácil.** El escáner envía `Enter`, así que el botón con foco por defecto en una confirmación es siempre la opción que no rompe nada (por ejemplo, *“Mantener en la serie”*).
3. **Un verde por vista.** `--ma-color-brand-green` marca la única acción principal. El naranja (`--ma-color-brand-orange`) se reserva para escanear y seleccionar.
4. **Datos antes que decoración.** Los códigos se muestran completos (`overflow-wrap: anywhere`) y los conteos grandes (`tabular-nums`). Las ilustraciones solo aparecen en paneles de escaneo, resúmenes de estación y confirmaciones.

---

## 2. Voz, tono y copy

Español neutro, tuteo, frases cortas y voz activa.

- **Botones:** verbo + objeto, indicando el resultado (*“Recibir”*, *“Confirmar creación”*, *“Cerrar e imprimir etiquetas”*). Nunca *“Aceptar”*, *“OK”* ni *“De igual forma”*.
- **Advertencias:** qué pasó, qué implica y cómo seguir.
- **Estados vacíos:** qué es, por qué está vacío y cómo empezar (*“Aún no hay sacas recibidas”*).
- **Toasts:** repiten la acción en pasado (*“Etiqueta enviada a imprimir”*, *“Saca registrada”*).
- **Términos fijos:** *serie* (femenino), *contenedor*, *saca*, *escanear*, *expedir / despacho*, *Abierto / Cerrado*, *Alias*.
- **Tiempos relativos:** *“Hace instantes”*, *“Hace 1 minuto”*, *“Hace N minutos”* o `HH:MM` en tablas operativas.

---

## 3. Tokens visuales (`tokens.css`)

### Colores de marca y acento
| Token | Valor | Uso |
|---|---|---|
| `--ma-color-brand-green` | `#568c13` | Acción primaria, éxito, paginación activa |
| `--ma-color-brand-green-hover` | `#46730f` | Hover de acción primaria |
| `--ma-color-brand-green-soft` | `#e3f3d8` | Panel de escaneo, fondo de éxito, fila seleccionada |
| `--ma-color-brand-orange` | `#ff8d0c` | Acción de escaneo / alertas activas |
| `--ma-color-brand-orange-hover` | `#e07800` | Hover naranja |
| `--ma-color-brand-orange-soft` | `#ffe7cc` | Panel de escaneo naranja, fondo de advertencia |
| `--ma-color-brand-amber-soft` | `#fedfa7` | Encabezado ilustrado de modales de confirmación |

### Colores neutros
| Token | Valor | Uso |
|---|---|---|
| `--ma-color-neutral-ink` | `#0f1528` | Títulos y texto principal |
| `--ma-color-neutral-ink-2` | `#1e293b` | Texto de interfaz y filtros activos |
| `--ma-color-neutral-slate` | `#475569` | Etiquetas y texto secundario |
| `--ma-color-neutral-muted` | `#64748b` | Texto terciario, estados vacíos |
| `--ma-color-neutral-placeholder` | `#94a3b8` | Solo placeholders de inputs |
| `--ma-color-neutral-line` | `#cbd5e1` | Bordes y divisores |
| `--ma-color-neutral-line-soft` | `#e2e8f0` | Bordes suaves, avatares, filas |
| `--ma-color-neutral-surface-2` | `#f1f5f9` | Encabezado de tabla, pills, botones soft |
| `--ma-color-neutral-bg` | `#f5f8fb` | Fondo de página |
| `--ma-color-neutral-surface` | `#ffffff` | Tarjetas, hojas, modales |
| `--ma-color-neutral-topbar` | `#424242` | Barra superior de Operaciones |

### Colores de estado y extensiones HUB Miami
| Token | Valor | Uso |
|---|---|---|
| `--ma-color-status-open` | `#b45f00` | Badge *Abierto* (AA sobre blanco) |
| `--ma-color-status-closed` | `#0073e0` | Badge *Cerrado* / contador azul (AA) |
| `--ma-color-status-warning` | `#ffa035` | Borde de advertencia |
| `--ma-color-status-warning-ink` | `#b45309` | Texto de advertencia inline |
| `--ma-color-status-danger` | `#9a3412` | Texto de error / *Sin manifiesto* (AA) |
| `--ma-color-status-danger-soft` | `#fbd5cf` | Fondo de error / remover |
| `--ma-color-status-serie` | `#7c3aed` | Etiqueta `SERIE` |
| `--ma-color-status-info-soft` | `#e0efff` | Tag de código |
| `--ma-color-status-info-ink` | `#0060bb` | Texto de tag |
| `--ma-color-status-badge-dark` | `#26303b` | Contador neutro |
| `--hub-desp` *(HUB)* | `#76bd1d` | Tarjeta de indicación **Despacho directo** |
| `--hub-sort` *(HUB)* | `#ff751f` | Tarjeta de indicación **Requiere sorting** |

### Tipografía (`Inter`)
| Estilo | Tamaño / Peso | Uso |
|---|---|---|
| `--text-page-title` | `28px / 500` | Título de página junto al botón regresar |
| `--text-scan-value` | `26px / 600` | Datos de lectura a distancia |
| `--text-confirm-title` | `24px / 500` | Pregunta de confirmación ilustrada |
| `--text-section-title` | `20px / 500` | Títulos de sección y modal |
| `--text-body` | `14px / 400` | Texto corrido y descripciones |
| `--text-button` | `13.5px / 600` | Etiquetas de botón |
| `--text-cell` | `12.5px / 400` | Celdas de tabla y labels |
| `--text-meta` | `11px / 400` | Tiempos relativos y metadatos |

### Espacio, forma y controles
- **Espaciado:** escala de 4 px (`--ma-space-1: 4px` … `--ma-space-8: 36px`).
- **Radios:** `--ma-radius-sm: 4px`, `--ma-radius-md: 6px` (controles), `--ma-radius-lg: 10px` (hojas, tarjetas, paneles), `--ma-radius-xl: 12px` (modales), `--ma-radius-pill: 999px`.
- **Sombras:** `--ma-shadow-card` (`0 2px 6px rgba(15,21,40,.08)`), `--ma-shadow-modal` (`0 20px 50px rgba(15,21,40,.22)`).
- **Alturas de control:** `--ma-size-control-sm: 30px`, `--ma-size-control-md: 36px`, `--ma-size-control-lg: 44px` (confirmaciones/táctil). Topbar: `52px`.

---

## 4. Componentes y patrones (`bundle.css` + `bundle.js`)

Prefijo obligatorio `.ma-*` bajo contenedor `.ma-root`.

| Grupo | Componentes |
|---|---|
| **Layout** | `.ma-topbar`, `.ma-ops-pill`, `.ma-page`, `.ma-page-title`, `.ma-tabs-row`, `.ma-sheet`, `.ma-card` |
| **Controlador de prototipos (Estándar Artifacts)** | `.pfoot` / `.proto`: **píldora flotante colapsable (FAB)** en la esquina inferior derecha (`position: fixed; right: 18px; bottom: 18px; height: 40px; border-radius: 999px`) que inicia cerrada para **no tapar nada de la pantalla**. Al hacer clic despliega hacia arriba un popover compacto (`width: min(380px, calc(100vw - 32px)); border-radius: 14px; background: rgba(30,41,59,.96); backdrop-filter: blur(14px)`). |
| **Navegación lateral (Sorting)** | `.app` + `.side` (`248px` expandido / `72px` colapsado con `.app.is-collapsed` y `#sideToggle`) |
| **Chips Select (Backoffice)** | `.ma-chips` + `.ma-chip-sel` (`height: 32px`, `radius: 999px`, borde `#cbd5e1`, fondo blanco; activo `#26303b` con texto blanco y check `✓` a la izquierda). Sin chip "Todos": si ninguno está activo muestra todo; clic en el activo lo desmarca. |
| **Segmented Control (Modos/Formularios)** | `.seg` (pista `#f1f5f9`, borde `#e2e8f0`, `radius: 8px`, `padding: 3px`) + botones activos en blanco con sombra sutil (solo para selección exclusiva de modo, p. ej. *Evalúa paquete / Evalúa caja*). |
| **Tabla operativa** | `.ma-table` con altura uniforme por fila (`48px` en Inbound, `54px` en Reglas) independientemente de si tiene botón de acción o no. |
| **Indicador de métricas** | `.stats` (solo lectura, sin estado hover/botón; números en `tabular-nums`) |
| **Acciones** | `.ma-btn` (`--primary`, `--secondary`, `--scan`, `--soft`, `--ghost`, `--danger`, `--sm`, `--lg`, `--block`), `.ma-icon-btn` |
| **Formularios** | `.ma-label`, `.ma-field`, `.ma-select`, `.ma-radio`, `.ma-checkbox`, `.ma-inline-error` |
| **Datos** | `.ma-table`, `.ma-status`, `.ma-count`, `.ma-pill`, `.ma-tag`, `.ma-chip`, `.ma-kpi`, `.ma-avatar`, `.ma-stat`, `.ma-summary-band`, `.ma-pager` |
| **Escaneo** | `.ma-scan` (`--green`, `--orange`), `.ma-serie-card`, `.ma-last-scan` (`--ok`, `--warn`, `--empty`) |
| **Superposiciones y feedback** | `.ma-overlay`, `.ma-modal`, `.ma-confirm`, `.ma-toast` (`--warn`), `.ma-empty` |

### Íconos e ilustraciones (`window.MAOps`)
- `MAOps.I`: trazos lineales `1.6–2px` con `currentColor` (`back`, `chl`, `chr`, `menu`, `bell`, `gear`, `plus`, `cube`, `cal`, `scan`, `search`, `x`, `eye`, `lock`, `archive`, `box`, `box3d`, `warn`, `user`, `weight`, `up`).
- `MAOps.TEAM_ICONS`: `assign`, `lock`, `list`, `print` (`viewBox 36x36`, renderizados a `30px` en acciones de fila).
- `MAOps.illustrations`: `boxes`, `trolley`, `crate`, `parcel`, `barcode`, `brandMark`.

---

## 5. Accesibilidad y contraste (WCAG AA)

- Estados `open`, `closed` y `danger` ajustados a `>= 4.5:1`.
- `--ma-color-brand-green` (`#568c13`) con texto blanco da `4.07:1`; para texto pequeño estricto usar `--ma-color-brand-green-hover` (`#46730f`, `5.65:1`).
- Sobre `--ma-color-brand-orange` (`#ff8d0c`), usar texto oscuro `--ma-color-neutral-ink` (`7.83:1`) en lugar de blanco.
- Respetar `@media (prefers-reduced-motion: reduce)` anulando transiciones y animaciones de pulso/flash.
