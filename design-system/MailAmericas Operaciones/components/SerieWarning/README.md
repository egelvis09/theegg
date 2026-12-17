# SerieWarning
Advertencia de Expedición cuando se escanea suelto un contenedor que pertenece a una serie cerrada aún sin escanear.

## Comportamiento
- Primaria (con foco): **Mantener en la serie**. No agrega nada y deja un mensaje bajo el input. La X y Escape hacen lo mismo.
- Secundaria (ghost): **Sacar de la serie y agregar**. Quita el contenedor de su serie, lo agrega a Seleccionados y avisa con un toast cuántos quedan en la serie.
- Ayuda al pie: cómo expedir la serie completa (escanear su código).

## Por qué la primaria es no agregar
Sacar un contenedor de su serie es difícil de deshacer, el escáner envía Enter (activa lo que tenga foco) y el caso más común es haber tomado una caja del pallet cuando se quería la serie entera.

## Copy
- Título: código completo + “pertenece a una serie”.
- Evitar: “No agregar” (negación sin resultado) y “Agregar de igual forma” (esconde la consecuencia).
