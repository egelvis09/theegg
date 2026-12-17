# Button
Botón de acción con seis variantes y tres tamaños; la variante dice el peso de la acción, no su color favorito.

## Cuándo usar cada variante
| Variante | Clase | Uso |
|---|---|---|
| Primaria | `ma-btn--primary` | La acción principal de la vista o del modal. Solo una. |
| Secundaria | `ma-btn--secondary` | Acciones de barra junto a la primaria (Crear, Cerrar, Ver todos). |
| Escaneo | `ma-btn--scan` | Botón pegado a un input de escaneo en paneles naranjas y Expedición. |
| Soft | `ma-btn--soft` | Segunda opción en una confirmación ilustrada (“Solo cerrar”). |
| Ghost | `ma-btn--ghost` | Salida: Cancelar, Descartar. |
| Danger | `ma-btn--danger` | Quitar un ítem de una lista (“Remover”). |

Tamaños: `--sm` 30 px, base 36 px, `--lg` 44 px (bodega, táctil, confirmaciones). `--block` ocupa todo el ancho.

## Copy
Verbo + objeto, y el resultado: “Confirmar creación”, “Cerrar e imprimir etiquetas”, “Mantener en la serie”. Nunca “Aceptar”, “OK”, “No agregar”, “De igual forma”.

## Accesibilidad
- Usa `<button>`; el foco se ve con el anillo verde de `.ma-root`.
- Deshabilitado con el atributo `disabled` (o `aria-disabled="true"` si debe seguir siendo enfocable para explicar por qué).
- ⚠️ Blanco sobre `ma-color-brand-green` da 4.07:1 y sobre `ma-color-brand-orange` 2.32:1; ver brand book.
