# ScanPanel
Panel de entrada para pistola de escaneo o tipeo manual, con ilustración a la derecha.

- `ma-scan--green`: agregar algo a un flujo (Procesar series, Expedición).
- `ma-scan--orange`: seleccionar para una acción dentro de un modal (Cerrar series).
- El input recibe foco al entrar a la pantalla y después de cada escaneo; Enter ejecuta la búsqueda.
- El resultado no va en el panel: va en Último escaneado, o como mensaje corto bajo el input (`ma-scan__msg`).
- Si hay modos (Agregar / Remover), van como radios encima del input.
