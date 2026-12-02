# Slaris Lector

App web instalable (PWA) para escuchar y subrayar PDFs. Vive en `/leer/`.

- Biblioteca con portadas, «Continuar leyendo» y avance por PDF. Comparte los PDFs guardados con `/lector/` (mismo IndexedDB) y migra sus subrayados por frase (los busca por texto, no por posición).
- Vista Texto (tema claro, sepia u oscuro; tamaño de letra) y vista PDF con zoom. Se marcan la frase y la palabra que se leen; tocar una palabra lee desde ahí.
- Subrayado a mano: mantener presionada una palabra y arrastrar, o modo ✎ para arrastrar directo. Cuatro colores; tocar un subrayado permite cambiar color, copiar, escuchar o borrar (con deshacer).
- Exporta el PDF con los subrayados en sus colores (pdf-lib), el texto (.txt) o lo copia.
- Voz Piper en el celular (Web Worker). Si el motor deja de responder (15 s), se reinicia solo y sigue en la misma frase; el fonemizador se reinicia cada pocas páginas.
- Quita encabezados, pies y números de página, incluidos encabezados en MAYÚSCULAS con número de página que cambian por sección.
- Service worker: abre al instante y funciona sin internet una vez descargado.
