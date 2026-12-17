# Fulfillment — Recepción de sacas (HUB Miami)

Especificación funcional y de interfaz del módulo **Recepción de sacas** en HUB Miami.

Archivo principal del prototipo: [f-fulfillment.html](hub-miami/f-fulfillment.html) (integrado en [prototipos-hub-miami.html](hub-miami/prototipos-hub-miami.html)).

---

## 1. Alcance del módulo

- El flujo de Fulfillment en HUB Miami comprende **únicamente la estación de Recepción de sacas**.
- La vista secundaria *Sorting de sacas* (apertura de saca, posiciones y conciliación paquete por paquete) fue **eliminada** del alcance.
- En Recepción, cuando una saca no es homogénea (varios países o varios canales), el sistema únicamente **indica** *“Requiere sorting”* para que el operario la aparte hacia el área correspondiente; no existe una segunda pantalla de sorteo dentro de este módulo.

---

## 2. Estructura de pantalla (`#vRec` · alineada a Figma `12023:77226`)

1. **Barra superior (`ma-topbar`)**: logotipo MailAmericas, píldora central **Operaciones**, notificaciones con badge (`3`) y operador activo (**Warehouse**).
2. **Encabezado de estación**: botón volver + título **Inbound** + chips de sesión (`123456790123456789` y `Mesa de recepción`).
3. **Fila superior (`.top2`, 2 columnas)**:
   - **Panel de escaneo (`#scanForm`)**: título *“Escanea o ingresa manualmente el paquete”*, input de código con foco automático (envío con `Enter`, limpieza con `Escape`) y toggle *“Imprimir etiqueta de las sacas que van a despacho”*.
   - **Resumen de la mesa (`.stats`)**: indicador estático (solo lectura) con 3 contadores en vivo (`Sacas`, `Despacho`, `Sorting`) y animación `bump` al incrementarse.
4. **Cuerpo operativo (`.body`, 38% izquierda / 62% derecha)**:
   - **Columna izquierda (`Último ingresado`)**:
     1. `#cInd` (**REGLA**): durante la carga muestra fondo blanco con el conteo en vivo (`{n}/ {total} paquetes`, donde `{n}` va en negro y `/ {total} paquetes` en gris) y barra de progreso verde (`#568c13`); al finalizar muestra el veredicto en pastel suave:
        - **Despacho** (`--ma-color-brand-green-soft` `#e3f3d8`): *País · Continuar a despacho · canal X · CN35 se mantiene*.
        - **Sorting** (`--ma-color-brand-orange-soft` `#ffe7cc`): *Sorting · Varios países / canales · CN35 desasociado*.
        - **Sin manifiesto** (`--ma-color-status-danger-soft`): *Apartar en incidencias y avisar a tu supervisor*.
     2. `#cRec` (**RECEPCIÓN**): durante la carga muestra *“Aplicando recepción”*; al finalizar muestra el estado del evento (`Recibida` con fecha/hora `DD/MM/YYYY HH:MM`, `Ya recibida`, `Sin registrar` en modo offline, o `No recibida`).
     3. `#cLast` (**SEGUIMIENTO** / `LastScan`): durante la carga muestra borde izquierdo gris, el código escaneado, los 4 campos con `--` y la ilustración de cajas; al finalizar muestra país de destino, canal, guía aérea y cantidad de paquetes.
   - **Columna derecha (`Anteriores`)**:
     - Encabezado con *chips select* (`.ma-chip-sel`) sin opción *Todos*: `Despacho (N)` y `Sorting (N)` (al activarse filtra; al volver a hacer clic se desactiva y muestra todo).
     - Tabla operativa con altura uniforme por fila (`48px`) (`Seguimiento`, `Guía aérea`, `Recepción`, `Estado` con punto de color, `Escaneado` con fecha/hora y acción `Imprimir etiqueta`). Al hacer clic en cualquier fila se selecciona y carga esa saca en las tarjetas de la izquierda.
     - Paginador (`.pager`) de 8 registros por página (`1-8 of N`) con botones Anterior/Siguiente (`#pgPrev`, `#pgNext`).

---

## 3. Reglas de comportamiento e interacciones

- **Foco continuo de pistola**: al cargar la página, tras escanear o al cerrar cualquier modal/cartel, el foco regresa automáticamente al input `#code` (si hubo error *Sin manifiesto*, selecciona el código para reintento o reemplazo rápido).
- **Eventos `HB-1` y `HB-2` automático en Despacho**: al escanear cualquier saca válida en Inbound se registra `HB-1` (*Entrada en Hub*). Cuando la saca clasifica para **Despacho**, el sistema programa y marca automáticamente el evento **`HB-2`** entre **30 segundos y 1 minuto** después (sin pasar por estación de Sorting).
- **Duplicados**: si se escanea una saca ya recibida (no anulada), no se registra un nuevo `HB-1`; la tarjeta `#cRec` muestra *“Ya recibida”* con la hora original y suena alerta `dup`.
- **Impresión de etiquetas (`#lblOv`)**:
  - **Canal Comercial**: formato `MIA - {IATA}` con AWB, despacho, bolsa, ítems, peso y código de barras.
  - **Canal Postal**: formato oficial **CN35** (`USMIAN`, destino postal, vuelo, ítems, kg y código de barras).
- **Modo sin conexión (`#offline`)**: recibe sacas marcándolas como *Por registrar* (`pend`); al recuperar conexión sincroniza automáticamente el `HB-1` con notificación toast y sonido `sync`.
- **Voz y cartel emergente (`#sound`, `#popup`)**: síntesis de voz en español (`es-ES`) o tonos Web Audio como respaldo, más modal de alerta a pantalla completa (`#cartel`) que se cierra con `Enter`/`Escape` y no pierde el siguiente escaneo si el lector dispara mientras está abierto.

---

## 4. Relación con otros prototipos

- **Plano del Hub** ([f-plano.html](hub-miami/f-plano.html)): contexto físico de entrada de sacas y disparo de eventos `HB-1`.
- **Reglas de sorting** ([f-reglas.html](hub-miami/f-reglas.html)): definición de reglas de caja (País / Canal) y plantillas de *Recepción de sacas* que alimentan la decisión de `#cInd`. Cuenta con barra lateral colapsable (`#sideToggle`).
- **PDA · Inbound de sacas** ([f-pda.html](hub-miami/f-pda.html)): versión móvil (`375px`) para pistola PDA con lectura continua, estados de carga/error/duplicado, lista de anteriores y *bottom sheet* de detalles e impresión.
