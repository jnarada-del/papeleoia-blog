---
title: "Coma o punto y coma en Excel: por qué tu fórmula da error y cómo pedirle la versión correcta a la IA"
description: "Tu fórmula de Excel da error aunque esté bien: casi siempre es el separador de argumentos. Aprende a detectar el tuyo y a pedirle a la IA la versión correcta."
pubDate: 2026-12-09
category: "Excel y Automatización"
tags:
  - excel
  - formulas
  - errores
  - prompts
heroImage: "/images/hero-punto-coma.jpg"
draft: false
---

Copias una fórmula de un blog, de un video o de ChatGPT. La pegas en tu hoja de cálculo y Excel responde con un aviso que no explica nada: *"Encontramos un problema con esta fórmula"*. O peor: la fórmula aparece escrita como si fuera texto y no calcula nada.

La fórmula casi nunca está mal. Lo que no coincide es **el carácter que separa los argumentos**, y eso no depende de Excel sino de cómo está configurada tu computadora. En España se escribe `=SUMAR.SI(A:A;C2;B:B)`; en México, la misma fórmula es `=SUMAR.SI(A:A,C2,B:B)`. Si copias la versión equivocada, Excel no la entiende.

Esta guía resuelve eso en dos partes: primero identificas tu configuración y arreglas la fórmula; después aprendes a pedirle a la IA una versión que funcione **a la primera** en tu equipo, no en el de quien escribió el tutorial.

## La causa en una frase

Excel separa los argumentos de una función con el **separador de listas** del sistema. Y ese separador está atado al **símbolo decimal**: donde el decimal es la coma (1,5), la coma ya no puede separar argumentos, así que Excel usa el punto y coma. Donde el decimal es el punto (1.5), el separador es la coma.

De ahí salen las dos variantes que te vas a encontrar en todos los tutoriales:

| Configuración | Decimal | Separador de argumentos | Fórmula |
|---|---|---|---|
| España, Colombia, Argentina, Chile (lo habitual) | `1,5` | `;` | `=SI(A2>10;B2*2;0)` |
| México, Estados Unidos hispano (lo habitual) | `1.5` | `,` | `=SI(A2>10,B2*2,0)` |

Dos advertencias antes de seguir. Primera: esto es *lo habitual*, no una ley. Hay equipos configurados a mano con otra combinación, sobre todo si la computadora se compró en otro país o si alguien cambió la configuración regional. Segunda: los nombres de las funciones también cambian con el idioma de la interfaz (`IF` → `SI`), y ese es un error distinto que veremos más abajo.

## Cómo saber en 10 segundos qué separador usa tu Excel

![Con una prueba de diez segundos (la ayuda de la función o el decimal) sabes qué separador espera tu Excel.](/images/post-puntocoma-detectar.jpg)

No hace falta abrir el panel de control. Haz una de estas tres pruebas y ya lo sabes.

### Prueba 1: la ayuda de la función

En una celda vacía escribe `=SUMA(` y espera un segundo. Excel te muestra la ayuda de la función con la sintaxis. Si ves `número1; [número2]; ...`, tu separador es el punto y coma. Si ves `número1, [número2], ...`, es la coma.

### Prueba 2: el decimal

Escribe `1,5` en una celda y pulsa Enter. Después escribe `1.5` en otra celda.
- Si `1,5` queda como número (alineado a la derecha) y `1.5` se convierte en texto o en una fecha, tu decimal es la coma → separador `;`.
- Si pasa lo contrario, tu decimal es el punto → separador `,`.

### Prueba 3: las opciones

Ve a `Archivo → Opciones → Avanzadas` y busca la sección *Opciones de edición*. Ahí está la casilla **"Usar separadores del sistema"**. Si está marcada, Excel toma la configuración regional de Windows o macOS. Si está desmarcada, alguien fijó los separadores a mano y esa es la que manda.

Con eso resuelto, el problema deja de ser un misterio: solo tienes que usar el separador que tu equipo espera.

## Cuatro errores que parecen el mismo (y no lo son)

Antes de cambiar comas por punto y coma a lo loco, identifica cuál de estos cuatro casos tienes. El arreglo es distinto en cada uno.

**1. Separador equivocado.** Síntoma: aparece el aviso *"Encontramos un problema con esta fórmula"* o la fórmula se queda escrita como texto sin calcular. Es el caso de esta guía.

**2. Nombres de función en otro idioma.** Síntoma: `#¿NOMBRE?` (en inglés, `#NAME?`). Pegaste `=IF(A2>10,1,0)` en un Excel con interfaz en español, que espera `=SI(A2>10;1;0)`. Ojo: el problema es el **nombre**, no el separador.

**3. Números guardados como texto.** Síntoma: `SUMA` devuelve 0, o la suma "no cuadra". La fórmula está perfecta; los datos son el problema. Los números alineados a la izquierda son la pista visual (Excel alinea los números a la derecha por defecto).

**4. Referencias o tipos de dato.** Síntoma: `#REF!`, `#N/A` o `#¡VALOR!`. La fórmula es válida pero apunta a una celda borrada, busca un valor que no existe o intenta operar con texto.

Si tu error es el 3, este artículo no es el tuyo: necesitas convertir texto en números. Si es el 4, el problema está en los datos de origen. Los casos 1 y 2 son los que se arreglan pidiendo la fórmula correcta.

## El arreglo rápido (y su trampa)

La solución obvia es reemplazar todas las comas por punto y coma. Funciona en fórmulas simples y es lo que hace todo el mundo. Pero tiene una trampa que rompe fórmulas con texto:

```
=SI(A2="Pérez, Juan";"Sí";"No")
```

Aquí hay dos comas: una es separador de argumentos y la otra está **dentro de un texto**. Un "buscar y reemplazar" global convierte también la del nombre y la fórmula deja de funcionar. Por eso el reemplazo automático solo es seguro cuando la fórmula no contiene comas dentro de comillas.

Si la fórmula tiene texto, cifras con decimales o varias funciones anidadas, es más rápido y más seguro pedirle la versión correcta a la IA que reparar a mano.

Hay una segunda vía, para quien prefiera no tocar la fórmula: desmarcar **"Usar separadores del sistema"** en `Archivo → Opciones → Avanzadas` y escribir como separador de listas el mismo carácter que usa la fórmula pegada. Funciona, pero cambia también el delimitador con el que Excel abre y guarda archivos CSV. Si compartes archivos con otras personas, vas a crear el problema al revés. Mi recomendación: no lo cambies de forma permanente; úsalo solo para una prueba puntual.

## Cómo pedirle la fórmula a ChatGPT (o a Gemini, Claude o Copilot)

![Si le das a la IA el programa, el idioma y el separador, la fórmula llega lista para pegar.](/images/post-puntocoma-pedir-ia.jpg)

El error más común al usar IA para Excel es pedir "dame una fórmula para sumar ventas". Sin saber cómo está armada tu hoja, el modelo adivina: inventa columnas, asume una configuración regional y devuelve nombres de función en inglés. El resultado falla y parece culpa de la IA, cuando el problema estaba en el pedido.

Si trabajas en Hojas de cálculo de Google, una parte de este paso puede resolverse dentro de la propia hoja: Gemini genera la fórmula y, si da error, la revisa al pasar el cursor sobre la celda. Cómo se activa y qué límites tiene está en [Gemini en Google Sheets](/posts/gemini-en-google-sheets/).

Estos cinco datos cambian todo. Cópialos y completa los corchetes:

```
Actúa como experto en Excel en español. Configuración de mi equipo:
- Programa: [Excel 365 / Excel 2021 / Google Sheets]
- Interfaz en español, separador de argumentos: [punto y coma / coma]
- Decimal: [coma / punto]

Mi hoja: columna A = [qué contiene], columna B = [qué contiene],
columna C = [qué contiene], datos desde la fila 2 hasta la [500].
Necesito una fórmula en la celda [D2] que [objetivo concreto].

Devuélveme, en este orden:
1) la fórmula lista para copiar, con nombres de función en español;
2) la misma fórmula con nombres en inglés y separador coma;
3) qué debo cambiar si mi separador resulta ser el otro;
4) tres casos en los que esta fórmula podría dar un resultado equivocado.
Usa solo las columnas que te he descrito. Si falta un dato, pregúntame antes de inventarlo.
```

### Por qué funciona cada bloque

- **Programa y configuración:** evita la mayor parte de los errores de sintaxis. También sirve para que no te devuelva una función que Google Sheets no tiene.
- **Columnas con contenido:** obliga al modelo a trabajar con tu estructura, no con una inventada.
- **Objetivo en una frase:** "sumar el importe de los pedidos entregados en marzo" produce una fórmula verificable; "analizar ventas" produce una fórmula que nadie puede comprobar.
- **Las dos versiones:** te deja resolver el problema sin volver a preguntar.
- **Los tres casos de fallo:** te avisa de lo que la IA sola no te va a decir (celdas vacías, texto con espacios, fechas como texto).

Si trabajas con datos de clientes, no pegues la hoja completa en el chat. Para pedir una fórmula basta con los nombres de las columnas y tres filas de ejemplo inventadas. Es más rápido y evita enviar información que no necesitas compartir.

## Plantilla para depurar una fórmula que ya tienes

Cuando la fórmula ya está escrita y falla, el diagnóstico mejora mucho si incluyes **el mensaje de error exacto**:

```
Esta fórmula me da error en Excel en español:

[pega la fórmula completa]

El error que veo es: [copia el texto exacto del aviso o el código: #¿NOMBRE?, #¡VALOR!, #N/A, #REF!]
Mi configuración: separador [; o ,], decimal [, o .], programa [Excel 365 / 2021 / Sheets].

Respóndeme en este orden:
1) la causa más probable, en una sola frase;
2) la versión corregida, lista para pegar;
3) cómo comprobar que funciona usando estas tres filas de ejemplo: [pega 3 filas].
No cambies el objetivo de la fórmula ni agregues columnas que no existen.
```

Un detalle que casi nadie usa: si el aviso es *"Encontramos un problema con esta fórmula"*, ese texto exacto es la pista de que se trata del separador. Si es `#¿NOMBRE?`, es el idioma de la función. Si es `#¡VALOR!`, hay un tipo de dato incompatible. Darle el código al modelo reduce las respuestas genéricas.

## Tabla de equivalencias: inglés → español

Si la fórmula que copiaste viene de un tutorial en inglés, necesitas cambiar los nombres y el separador. Los más frecuentes:

| Inglés | Español | Inglés | Español |
|---|---|---|---|
| IF | SI | VLOOKUP | BUSCARV |
| AND / OR / NOT | Y / O / NO | XLOOKUP | BUSCARX |
| SUM | SUMA | INDEX / MATCH | INDICE / COINCIDIR |
| SUMIF | SUMAR.SI | COUNTIF | CONTAR.SI |
| SUMIFS | SUMAR.SI.CONJUNTO | AVERAGE | PROMEDIO |
| IFERROR | SI.ERROR | TEXT | TEXTO |
| ROUND | REDONDEAR | TODAY / NOW | HOY / AHORA |
| CONCATENATE | CONCATENAR | TRUE / FALSE | VERDADERO / FALSO |

Dos matices que ahorran tiempo:

1. **Los archivos guardan las fórmulas en inglés por dentro.** Si abres el mismo archivo en un Excel en inglés y en uno en español, cada uno te muestra los nombres en su idioma. No hay nada que "traducir" dentro del archivo: al escribir, usa el idioma de tu interfaz.
2. **Google Sheets cambia según la hoja, no según el sistema.** En Sheets la configuración regional se ajusta en `Archivo → Configuración → Configuración regional`, y afecta a toda la hoja. Un archivo creado en México abierto en España puede mostrar los separadores al revés.

## Cuando el problema es el archivo, no la fórmula

Hay un caso que se confunde con el error de separador y no lo es: el archivo **CSV** que abriste con el delimitador equivocado. Todo el contenido cae en una columna, o los importes aparecen como texto.

- **Excel:** usa `Datos → Obtener datos → Desde texto/CSV` y elige el delimitador correcto (coma, punto y coma o tabulación). Es mejor que abrir el CSV con doble clic, porque te deja revisar antes de importar.
- **Archivo ya pegado en una sola columna:** selecciona la columna, ve a `Datos → Texto en columnas`, elige *Delimitado* y marca el carácter que corresponda.

Si el archivo viene de otro país, revisa también fechas e importes: `03/04` puede ser 3 de abril o 4 de marzo. Ese error no da aviso, simplemente produce números mal.

## Checklist de 60 segundos

Antes de pedir ayuda (a la IA o a un compañero), pasa por estas cinco preguntas. Resuelven la mayoría de los casos sin escribir nada:

1. ¿El error es *"problema con esta fórmula"* o la fórmula se quedó como texto? → **separador**.
2. ¿El error es `#¿NOMBRE?`? → **nombre de función en otro idioma**.
3. ¿La suma da 0 o no cuadra? → **números guardados como texto** (mira si están alineados a la izquierda).
4. ¿El error es `#N/A`? → **el valor buscado no coincide**: espacios sobrantes, número contra texto, mayúsculas.
5. ¿Acabas de pegar la fórmula desde una web o desde el chat? → pégala primero en el bloc de notas, y desde ahí a Excel, sin formato.

## Cuándo NO conviene usar IA para esto

La IA es muy buena traduciendo una fórmula y explicando qué hace cada parte. No es buena decidiendo por ti en tres situaciones:

- **Fórmulas que mueven dinero real** (nómina, impuestos, facturación). Úsalas como borrador y verifica el resultado contra un cálculo manual antes de usarlas en un reporte.
- **Datos confidenciales de clientes.** Para pedir una fórmula no necesitas pegar la hoja: bastan los encabezados.
- **Procesos que ya funcionan.** Si tu fórmula actual calcula bien, no la "modernices" porque la IA propone otra. Cambiar lo que funciona es la forma más rápida de romper un reporte mensual.

## Preguntas frecuentes

**¿Por qué la misma fórmula funciona en mi celular y no en mi computadora?**
Porque la app del celular y la de escritorio pueden tener configuración regional distinta. La del celular suele seguir el idioma del sistema; la de escritorio, la configuración de Windows o macOS. Compara con la prueba 1 en cada equipo.

**¿Cambiar el separador me daña los archivos?**
No daña los archivos, pero sí cambia cómo se abren y guardan los CSV, y cómo se ven las fórmulas cuando otra persona abre tu archivo con otra configuración. Es una preferencia del equipo, no del documento.

**¿Google Sheets usa coma o punto y coma?**
Depende de la configuración regional de la hoja (`Archivo → Configuración`), no de tu teclado. En hojas configuradas para España verás `;`; en hojas configuradas para México, `,`.

## El atajo que vale la pena adoptar

Cada vez que le pidas una fórmula a una IA, pide **las dos versiones** desde el principio y guarda la que funciona en un archivo de notas. En dos semanas vas a tener tu propia biblioteca de fórmulas verificadas, y el problema del separador deja de aparecer.

Si trabajas con hojas que otras personas también editan, añade una línea al documento: "separador `;`, decimal `,`". Es lo mínimo para que el próximo que abra el archivo no repita este mismo artículo.

El mismo separador da problemas fuera de la hoja cuando el archivo viaja a otro país: al traducir un documento, `1.234,56` puede convertirse en `1,234.56` sin que ninguna herramienta avise. Lo tienes en [traducir un documento con IA sin perder el formato ni las cifras](/posts/traducir-documento-con-ia/).

---

*Última verificación de menús y mensajes: diciembre de 2026. Las rutas de Excel pueden variar ligeramente según la versión y el idioma de la interfaz.*
