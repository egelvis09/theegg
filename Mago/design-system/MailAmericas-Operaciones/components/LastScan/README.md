# LastScan
Resultado del último escaneo, pensado para leerse a un metro de la pantalla: vacío, éxito o advertencia.

- `--empty`: código de barras + instrucción de qué escanear.
- `--ok`: borde verde, serie, seguimiento, proveedor y servicio; el alias en el recuadro verde.
- `--warn`: borde naranja, el problema en una frase como dato principal y el ícono de advertencia; el input conserva el código para corregirlo.
- Etiquetas en mayúsculas (`ma-last-scan__k`) solo en este componente, porque funcionan como rótulos de lectura rápida.
- Mensajes de advertencia: una frase, con el código entre corchetes si hace falta. Ej.: “Este contenedor ya está en la serie [SE…00001].”
