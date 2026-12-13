---
title: "Cómo pegar una tabla de ChatGPT en Excel (o Google Sheets) sin que se rompa"
description: "Si tu tabla de ChatGPT se pega toda en la columna A, el problema es el formato Markdown. Tres métodos para pasarla a Excel o Sheets con columnas reales."
pubDate: 2026-12-09
category: "Excel y Automatización"
tags:
  - excel
  - chatgpt
  - google-sheets
  - productividad
heroImage: "/images/hero-pegar-tabla-chatgpt.jpg"
draft: false
---

Le pides a ChatGPT un resumen de ventas por región, te devuelve una tabla perfecta en el chat, la copias, la pegas en Excel… y todo aparece amontonado en la columna A, con unas barras verticales `|` en medio. La tabla se ve bien en el chat y se rompe en la hoja de cálculo.

No es un error de Excel ni del modelo. Es un choque de formatos: lo que estás copiando es **texto Markdown**, y Excel solo reparte en columnas cuando encuentra **tabulaciones**. Sin tabulaciones, cada línea es un solo valor.

Tienes tres caminos: pedir el formato correcto desde el principio (el más rápido), reparar lo que ya pegaste, o pasar por Google Sheets. Los tres caben en menos de dos minutos.

## Por qué todo cae en la columna A

![Todo el texto pegado en una sola columna: Excel solo reparte en celdas cuando encuentra tabulaciones.](/images/post-tabla-columna-a.jpg)

Cuando ves una tabla en el chat, lo que hay detrás es esto:

```
| Región | Enero | Febrero |
| --- | ---: | ---: |
| Norte | 412 | 486 |
| Sur | 377 | 381 |
```

Las barras verticales son caracteres normales. Para el ojo humano marcan columnas; para Excel son texto como cualquier otro. Además hay una segunda línea (`| --- | ---: |`) que solo sirve para dibujar la tabla y que nunca debe llegar a una hoja de cálculo.

Excel, al pegar, divide por tabulaciones. Como no hay ninguna, mete cada línea completa en una celda. Google Sheets y Numbers hacen exactamente lo mismo.

La prueba de que eso nunca fueron datos de hoja de cálculo es la línea de guiones: ninguna exportación real contiene una fila de `---` con dos puntos.

## Método 1: pídelo en TSV desde el principio (recomendado)

TSV significa *tab-separated values*: texto con tabulaciones entre columnas. Excel lo pega como una cuadrícula, sin pasos intermedios.

Añade esta instrucción al final de tu petición:

```
Devuelve la tabla como TSV dentro de un bloque de código: encabezados en la primera
fila, columnas separadas por tabulaciones, sin barras verticales, sin negritas y sin
la fila de guiones. Usa coma decimal y no pongas separador de miles.
```

Después:

1. Pulsa el botón de copiar del bloque de código (no copies seleccionando con el ratón; así te llevas el texto exacto).
2. Haz clic en la celda `A1` de una hoja vacía.
3. Pega con `Ctrl + V` (Windows) o `Cmd + V` (Mac).

Cada dato debería quedar en su celda. Si todo vuelve a caer en la columna A, el chat convirtió las tabulaciones en espacios: salta al método 2, que también sirve para TSV.

**Variante para fórmulas y números.** Si la IA te devuelve importes o fechas, añade al pedido: *"No apliques formato: escribe los números sin símbolo de moneda, con coma decimal y fechas en formato DD/MM/AAAA"*. Te ahorra la mitad de las correcciones posteriores.

## Método 2: repara lo que ya pegaste (Texto en columnas)

Si la tabla ya está en la columna A con sus barras, no hace falta volver a copiarla. Excel puede separar por el carácter `|`.

1. Selecciona las celdas pegadas (por ejemplo `A1:A12`).
2. Ve a `Datos → Texto en columnas`.
3. En el primer paso elige **Delimitado** y pulsa *Siguiente*.
4. En *Separadores*, desmarca **Tabulación** y marca **Otro**. En la casilla escribe `|`.
5. Pulsa *Siguiente*. En la vista previa verás una primera columna vacía, porque cada línea empieza con una barra: haz clic en ella y elige **No importar columna (omitir)**.
6. Pulsa *Finalizar*.
7. Elimina la fila 2 (la de guiones y dos puntos) y las columnas vacías de los extremos.

### Tres detalles que evitan rehacerlo

- **No marques "Tratar delimitadores consecutivos como uno solo".** Si lo marcas, las celdas vacías desaparecen y las columnas se desplazan.
- **Revisa los espacios sobrantes.** Cada celda puede quedar con un espacio delante. Se limpia con `=ESPACIOS(B2)` o con `Buscar y reemplazar`.
- **Si tu Excel es Microsoft 365 o 2024**, puedes evitar el asistente con `=ESPACIOS(DIVIDIRTEXTO(A1;"|"))` en una celda al lado y arrastrando hacia abajo (en inglés, la función se llama `TEXTSPLIT`). No existe en Excel 2019 ni en versiones anteriores.

## Método 3: pasa por Google Sheets

![Google Sheets como puente: se pega una vez y se divide la tabla en columnas.](/images/post-tabla-google-sheets.jpg)

Google Sheets tiene dos ventajas: pega mejor desde el navegador y trae `SPLIT`.

### Opción A: pegar y dividir

Pega el texto en `A1` y, en `B1`, escribe:

```
=SPLIT(A1;"|")
```

En hojas configuradas para España o Colombia el separador de argumentos es `;`. Si tu hoja está configurada para México o Estados Unidos, será `,`:

```
=SPLIT(A1,"|")
```

Arrastra la fórmula hacia abajo, copia el resultado y pégalo como **solo valores** en otra hoja. Después borra la columna original y la fila de guiones.

### Opción B: el menú

Selecciona la columna pegada y usa `Datos → Dividir texto en columnas`, indicando el carácter `|` como separador.

Google Sheets es además la vía más cómoda si quieres compartir el resultado: el archivo se abre igual en cualquier país y no depende de la versión de Excel de cada persona.

## El problema siguiente: números que llegan como texto (o como fechas)

Con las columnas ya separadas aparece el segundo problema, y es más silencioso: los números no suman.

Si la IA escribió `3.50` y tu Excel usa coma decimal, ese valor se queda como **texto** y `SUMA` lo ignora. Y hay un caso peor: `1.5` puede convertirse en una fecha (1 de mayo), porque Excel interpreta el punto como separador de fecha.

Cómo detectarlo y arreglarlo:

| Síntoma | Causa | Arreglo |
|---|---|---|
| Números alineados a la izquierda | Guardados como texto | `=VALOR(SUSTITUIR(B2;".";","))`, arrastrar y pegar como valores |
| `1.5` convertido en fecha | Interpretación de fecha | `Inicio → Formato de número → Número`, luego revisar el valor real |
| Suma que no cuadra | Miles con punto (`1.200`) leídos como decimal | Reimportar con `Texto en columnas → Avanzadas → Separador decimal: punto` |
| Decimales con coma convertidos en texto | Configuración regional distinta | Pedir a la IA la tabla con el separador de tu país |

La forma de evitar todo esto es pedirlo bien desde el inicio: *"coma decimal, sin separador de miles, sin símbolos de moneda"*. Es una línea y elimina tres correcciones.

## Qué método usar según tu caso

| Situación | Método | Tiempo |
|---|---|---|
| Tabla nueva que vas a pedir ahora | Método 1 (TSV) | 20 segundos |
| Tabla ya pegada con barras | Método 2 (Texto en columnas) | 1 minuto |
| Tabla grande (más de 50 filas) | Método 1 + validar totales | 2 minutos |
| Necesitas compartir con otras personas | Método 3 (Sheets) | 2 minutos |
| Tabla con muchas columnas de texto libre | Método 1, y revisar que no haya tabulaciones dentro del texto | 3 minutos |

Para tablas muy grandes hay una cuarta vía que casi nadie usa: pedirle a la IA que **genere un archivo** `.csv` o `.xlsx` descargable, si tu plan y la herramienta lo permiten. Si tu versión no lo permite, el TSV sigue siendo la mejor opción.

## Tres prompts listos para copiar

**1. TSV limpio (el de uso diario):**

```
Devuelve el resultado como TSV dentro de un bloque de código.
Primera fila: encabezados. Separador: tabulación. Sin barras verticales, sin negritas,
sin fila de guiones. Números sin moneda, coma decimal, sin separador de miles.
Fechas en formato DD/MM/AAAA. Si un texto contiene tabulaciones, reemplázalas por espacios.
```

**2. CSV con punto y coma (cuando el TSV se rompe):**

```
Devuelve la tabla como CSV separado por punto y coma (;), dentro de un bloque de código.
Entrecomilla los campos que contengan punto y coma. Encabezados en la primera fila.
Sin líneas decorativas.
```

**3. Formato "una fila por registro" (para pegar en plantillas):**

```
En vez de una tabla, devuélveme una línea por registro con los campos separados por
tabulaciones en este orden: Fecha, Cliente, Concepto, Importe. Sin encabezados y sin
texto adicional antes o después.
```

El tercero es el más útil cuando ya tienes una plantilla armada y solo quieres añadir filas al final.

## Cinco errores frecuentes

1. **Copiar con el ratón en vez del botón.** Algunos navegadores meten tabulaciones (bien) y otros no (mal). Es inconsistente: si falla una vez, usa el botón del bloque de código.
2. **Pegar con formato.** Si la tabla llega con negritas y colores, usa `Pegado especial → Solo valores` antes de dividir.
3. **Olvidar la fila de guiones.** Es la causa número uno de "mi tabla tiene una fila rara". Elimínala siempre.
4. **Dejar que la IA invente columnas.** Si le pides "una tabla de mis clientes" sin darle los datos, rellena huecos. Pide siempre que marque lo que falta en lugar de inventarlo.
5. **Confiar en los totales.** Si la tabla trae una fila de totales, compárala con tu propia `SUMA` antes de usarla en un reporte. La IA redondea y a veces suma mal.

## Preguntas frecuentes

**¿Por qué la tabla se ve bien en el chat pero mal en Excel?**
Porque el chat dibuja la tabla a partir de texto Markdown. Lo que se ve es una representación; lo que se copia suele ser el texto con barras.

**¿Funciona igual con Gemini, Claude o Copilot?**
Sí. Todos producen Markdown por defecto, y el truco del TSV funciona en los cuatro. En Copilot (Word/Excel) puedes pedir directamente que inserte la tabla en la hoja, pero la disponibilidad depende del plan y de la versión.

**¿Puedo pegar la tabla directamente en Word o Google Docs?**
Sí, ahí el Markdown se convierte en tabla con más frecuencia que en Excel, pero el resultado varía. Si el destino final es una hoja de cálculo, pide TSV desde el principio y ahorra un paso.

## Lo que conviene automatizar después

Una vez que la tabla está en la hoja, el trabajo repetitivo empieza: actualizar el rango, recalcular totales, armar el resumen del mes. Eso ya no se resuelve pegando mejor, se resuelve con una plantilla fija y una automatización que llene las filas nuevas.

Si haces este proceso más de dos veces por semana, el siguiente paso no es otro truco de pegado: es dejar de pegar. Una hoja con encabezados fijos, una fórmula que se arrastra sola y, si el volumen crece, una automatización que escriba las filas por ti.

Cuando la tabla ya está limpia y lo que falta es el texto que la acompaña, [informe mensual de ventas con IA](/posts/informe-mensual-de-ventas-con-ia/) tiene el prompt y la lista de comprobación para no enviar cifras que no cuadran.

---

*Verificado en diciembre de 2026 con Excel 365 (interfaz en español) y Google Sheets. Los nombres de menú pueden variar según la versión.*
