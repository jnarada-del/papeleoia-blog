---
title: "Traducir un documento con IA sin perder el formato ni las cifras"
description: "Qué ruta conserva tablas y estilos según el archivo, cómo pedir la traducción sin romper la estructura y qué revisar antes de enviarla."
pubDate: 2026-12-16
category: "IA y Prompts"
tags:
  - traducir documento
  - ia
  - prompts
  - productividad
  - oficina
heroImage: "/images/hero-traducir-documento.jpg"
draft: false
---

El archivo vuelve traducido y la tabla de precios está descolocada, el nombre del producto aparece cambiado y una fecha se convirtió en otro día. La traducción es correcta; el documento, no. Casi siempre el origen es el mismo: el texto se copió a un chat y se pegó de vuelta, así que el formato se quedó por el camino.

El método que conserva el documento es el que traduce el archivo, no el texto suelto. Aquí tienes las tres rutas que respetan la estructura —Word, Documentos de Google y PDF—, qué se rompe igual con todas, el prompt que sirve cuando el chat es la única salida y la lista de comprobaciones que evita enviar una cifra cambiada.

*Última verificación: diciembre de 2026, con la documentación de soporte de Microsoft y de Google Workspace. Los menús y los requisitos de suscripción cambian: si tu pantalla no coincide, revisa la versión del producto antes de seguir.*

## ¿Qué método conserva mejor el formato?

Traducir el archivo original dentro de su propia estructura. Una herramienta que abre el documento y escribe la traducción en sus párrafos, tablas y estilos conserva el diseño; un chat recibe caracteres y devuelve caracteres, sin saber que había una tabla.

La ruta depende del tipo de archivo que tengas en la mano:

| Tipo de archivo | Ruta que mejor aguanta | Qué revisar después |
| --- | --- | --- |
| Word o documento editable | Word: `Revisar` → `Traducir` → `Traducir documento`, o Documentos de Google: `Herramientas` → `Traducir documento` | Tablas anchas, notas al pie, encabezados y pies, saltos de página |
| PDF con texto seleccionable | Traductor de documentos que respete el diseño, o convertir a Word y traducir allí | Columnas, celdas, pies de imagen y numeración |
| PDF escaneado (solo imagen) | Primero convertir el escaneo en texto editable (OCR o abrir el PDF en Word) | Que el OCR no confunda cifras, nombres ni unidades |
| Hoja de cálculo o presentación | Traducir el texto dentro de la aplicación, sin sacarlo a un chat | Nombres de hoja, referencias de celda, series de gráficos |
| Un correo o un texto suelto | Chat de IA con instrucciones de estructura | Números, nombres propios, enlaces y firmas |

### Lo que ninguna herramienta arregla

La expansión del texto. El español ocupa más caracteres que el inglés en la mayoría de los párrafos, y ese texto extra tiene que entrar en el mismo espacio. En un documento de una columna se nota poco; en un PDF con tres columnas, en un folleto o en una tabla de medidas justas, empuja todo lo que hay debajo.

Por eso la regla práctica es simple: cuanto más rígido es el diseño, menos puedes delegar. Una carta comercial se traduce y se revisa en diez minutos; un catálogo maquetado se traduce, se recompone y se revisa página por página.

## Ruta 1: Word, la copia traducida del documento completo

En Word para Microsoft 365, el traductor vive en la pestaña `Revisar`. El flujo oficial es este:

1. Abre el documento y ve a `Revisar` → `Traducir` → `Traducir documento`.
2. Elige el idioma de destino.
3. Pulsa `Traducir`. Microsoft abre una copia traducida del documento en una ventana independiente.
4. Acepta en la ventana original para cerrar el traductor. El archivo de partida queda intacto.

Cuatro detalles que decide la letra pequeña de Microsoft:

- **Requiere suscripción.** La función está disponible para suscriptores de Microsoft 365 y para Office 2021, con conexión a internet y las experiencias conectadas de Office activadas. Sin eso, el menú existe pero no traduce el documento entero.
- **El formato se conserva en general, no siempre.** La propia documentación avisa de que el resultado puede variar según la estructura, la longitud y el idioma, y pide revisar diseños, títulos, tablas y espaciado después de traducir. No es una advertencia de trámite: es donde aparecen los problemas.
- **Traducir selección no es lo mismo.** `Traducir selección` trabaja sobre el texto que marcas y ofrece el resultado en el panel lateral; sirve para una frase o un párrafo dudoso, no para el documento.
- **Copilot no es el traductor.** Copilot en Word puede adaptar el contenido a un público, un tono o una frase concreta; el traductor crea una copia traducida directa. Si necesitas fidelidad al original, usa el traductor; si necesitas reescritura para otro mercado, usa Copilot y revísalo más. Si el botón de Copilot no te aparece, las causas están en [Copilot en Word no aparece](/posts/copilot-en-word-no-aparece/).

Tres funciones distintas, fácilmente confundibles, hacen cosas distintas:

| Función | Qué hace | Cuándo usarla |
| --- | --- | --- |
| Traducir documento | Crea una copia traducida del archivo completo y deja el original sin tocar | Cuando necesitas fidelidad al original y conservar el diseño |
| Traducir selección | Traduce el fragmento marcado y lo muestra en el panel lateral | Para una frase, un término o un párrafo dudoso |
| Copilot en Word | Reescribe y adapta el contenido a un público, un tono o una frase concreta | Cuando el texto va a otro mercado y aceptas revisión de estilo |

Y una limitación que se olvida: Word traduce texto editable. Un documento escaneado hay que convertirlo antes en texto; una vez reconocido, se traduce como cualquier otro.

![Documento con una tabla cuyas celdas se rellenan sin romper el diseño](/images/post-traducir-formato.jpg)

## Ruta 2: Documentos de Google, sin instalar nada

Si el archivo vive en Drive o puede vivir ahí, la ruta más corta es la de Documentos de Google:

1. Abre el documento en Documentos de Google.
2. En el menú superior, `Herramientas` → `Traducir documento`.
3. Escribe el nombre de la copia y elige el idioma.
4. Pulsa `Traducir`. La copia traducida se abre en una ventana nueva y también aparece en tu Drive.

El documento original no se modifica. Si la opción `Traducir documento` no aparece, casi siempre es porque el archivo está abierto en modo de edición de Microsoft Office: hay que convertirlo al formato de Documentos de Google y volver a mirar el menú.

Lo que conviene saber antes de confiar en esta ruta: la copia es un documento nuevo con estilos, títulos y párrafos en su sitio en la mayoría de los casos, pero la traducción la hace el traductor automático de Google, que no conoce tu glosario ni el tono de la empresa. El formato aguanta; el vocabulario hay que revisarlo entero. Y antes de traducir, resuelve los comentarios y las sugerencias pendientes: si no, viajan a la copia y complican la lectura.

## Ruta 3: PDF, el caso difícil

Un PDF no guarda párrafos, guarda bloques de texto colocados en coordenadas. Cuando una herramienta traduce y vuelve a escribir en el mismo sitio, el texto más largo empuja lo que encuentra y las columnas se cruzan. Por eso el PDF es el formato donde más se rompe el diseño, incluso con buenas herramientas.

Hay dos caminos razonables:

- **PDF limpio, de una columna y con texto seleccionable.** Un traductor de documentos que reconstruya la página suele dar un resultado aceptable. Revisa la primera y la última página, las tablas y los pies de imagen; ahí se ven los desajustes.
- **PDF con maquetación densa, escaneado o con tablas grandes.** Convierte primero a Word (Word abre un PDF y lo transforma en documento editable, aunque el resultado depende de la calidad del original), traduce como Word y vuelve a exportar a PDF. Si el archivo es una foto de papel, antes hace falta OCR, y el OCR merece su propia revisión: es la fase donde una cifra se convierte en otra.

Si el PDF tiene que salir idéntico al original, no hay atajo: se traduce, se compara con el original y se ajusta a mano. Un documento de dos páginas se arregla en un rato; un catálogo de veinte, no.

## Cuando el chat es la única opción

A veces no hay archivo que traducir, o no puedes subirlo: un correo largo, un texto dentro de un formulario, un fragmento pegado de otra web. Ahí el chat de IA funciona, pero con instrucciones que impidan el resumen y el adorno.

Este prompt está pensado para eso:

```text
Traduce el texto que te pego al español neutro.

Reglas:
1. Mantén exactamente los mismos párrafos, listas y orden. No resumas, no añadas, no expliques nada.
2. Si hay una tabla, devuélvela como tabla de Markdown con las mismas columnas y filas.
3. Copia sin cambios las cifras, fechas, referencias, correos, enlaces y nombres de producto.
4. No traduzcas estas marcas ni siglas: [lista].
5. Usa "tú" y "ustedes". Evita "vosotros" y los localismos.
6. Si una frase es ambigua, márcala con [REVISAR] en lugar de inventar el sentido.
```

Tres cosas que el chat no va a hacer por ti, por muchas instrucciones que le des:

- **No recupera el diseño.** Te devuelve texto con estructura lógica; los estilos, las fuentes y los saltos de página siguen en tu documento, esperando que pegues encima.
- **No garantiza coherencia en un texto largo.** Un término técnico puede salir de dos formas distintas en la página tres y en la doce. La lista de términos fijos del punto 4 reduce el problema; la revisión final lo cierra.
- **No sabe qué es confidencial.** Lo que le pegues se trata según la política de la herramienta, no según la de tu empresa. Ese punto va antes que cualquier prompt.

![Lupa sobre una lista de comprobaciones y un rotulador coral](/images/post-traducir-revision.jpg)

## Las cinco comprobaciones antes de enviar

La traducción se revisa contra el original, en paralelo, con las dos versiones abiertas. Estos cinco puntos encuentran casi todos los errores que importan:

| Comprobación | Cómo se hace en dos minutos |
| --- | --- |
| Cifras y separadores | Compara número por número. Un mismo valor se escribe `1.234,56` o `1,234.56` según el país del lector; el conversor puede cambiarlo sin avisar |
| Fechas | `12/03/2026` es marzo en España y diciembre en México. Comprueba que la fecha traducida dice el mes con letra cuando hay margen |
| Nombres, marcas y referencias | Productos, cargos, números de pedido, correos y enlaces se copian, no se traducen |
| Terminología constante | Elige una palabra para cada concepto técnico y búscala en el documento: si aparece de tres formas, unifica |
| Tratamiento y variante | Decide antes si el texto va de `tú` o de `usted` y si el español es neutro, de España o de México. Mezclarlos delata la traducción |

Y una sexta que no es de texto: abre la primera página, la última y las tablas. Ahí se ven las celdas colapsadas, los pies de imagen desplazados y los saltos de página en mitad de un párrafo. Pasar el corrector ortográfico en el idioma de destino encuentra además palabras que quedaron sin traducir.

## Qué no conviene pasar por una IA

- **Datos personales de clientes.** Nombres con documento de identidad, direcciones, nóminas o datos de salud no deberían pasar por una herramienta externa si no hace falta. Si hace falta, tapa antes lo que no necesitas para traducir.
- **Documentos con validez oficial.** Un certificado, un expediente o un contrato que se presenta ante un organismo suele necesitar una traducción firmada por un traductor habilitado. La IA puede servir de borrador para entenderlo, no para presentarlo.
- **Información sujeta a confidencialidad.** Revisa la política de tu empresa y la de la herramienta: qué se guarda, cuánto tiempo y si el contenido se usa para entrenar. En planes de empresa la respuesta suele ser distinta que en una cuenta gratuita.
- **Textos donde un matiz tiene consecuencias.** Un informe médico, una cláusula o una comunicación financiera se traducen con IA como primer borrador y los revisa alguien que domine el idioma y la materia.

### Cuándo no usar traducción automática

- Cuando el texto va a publicarse como texto propio y no quieres que se note el original: ahí hace falta escritura, no traducción.
- Cuando el destinatario es un organismo que exige traductor habilitado.
- Cuando el documento está lleno de tablas de medidas y el plazo no permite recomponerlo a mano.
- Cuando la confidencialidad no está resuelta: primero la política, después la herramienta.

## Preguntas frecuentes

**¿La IA mantiene las tablas al traducir?**

Si traduce el archivo, casi siempre: Word y Documentos de Google conservan tablas y estilos en la copia traducida, con desajustes en las más anchas. Si traduces texto pegado en un chat, la tabla se convierte en texto suelto salvo que pidas expresamente que la devuelva como tabla.

**¿Es gratis traducir un documento completo?**

Depende del camino. Documentos de Google incluye `Traducir documento` en el menú de Herramientas con una cuenta de Google. En Word, la traducción del documento completo requiere suscripción a Microsoft 365 u Office 2021. Los traductores de documentos externos suelen tener un plan gratuito con límites de tamaño y número de archivos que cambian a menudo.

**¿Puedo traducir un PDF escaneado?**

Sí, pero en dos fases: primero hay que convertirlo en texto editable con OCR o abriéndolo en Word, y después traducirlo como un documento normal. La revisión de cifras y nombres en esta ruta es obligatoria, porque el error nace en el reconocimiento del texto.

**¿Qué diferencia hay entre traducir una selección y traducir el documento?**

`Traducir selección` trabaja sobre el fragmento que marcas y muestra el resultado en un panel; sirve para una frase. `Traducir documento` crea una copia completa traducida en una ventana aparte y deja el original sin tocar.

**¿Sirve para un contrato que voy a firmar?**

Para entenderlo, sí. Para firmarlo, no: necesita revisión de alguien con conocimiento del idioma y de la materia, y en muchos países una traducción con validez oficial solo la firma un traductor habilitado. La IA acelera el borrador; no asume la responsabilidad.

**¿Cómo evito que cambie los números?**

Copiando la regla en el prompt («copia sin cambios las cifras, fechas y referencias») y comprobando número por número después. Ninguna herramienta avisa cuando convierte un separador decimal en uno de miles.

**¿Qué español elijo si mi público está en varios países?**

Español neutro, sin localismos y de `tú`, y con `ustedes` en plural. Si el texto va a un solo país, usa su variante y su tratamiento de forma consistente: mezclar dos variantes en la misma página se nota más que cualquier error de vocabulario. Si tu duda es de formato numérico y no de idioma, el problema de los separadores es el mismo que aparece en [coma o punto y coma en Excel](/posts/punto-y-coma-o-coma-en-excel/).

*Última verificación: diciembre de 2026.*

Traducir bien un documento es sobre todo decidir la ruta antes de abrir la herramienta y revisar después como si el texto fuera ajeno. Dos lecturas para el paso siguiente: [correos de trabajo con ChatGPT](/posts/correos-de-trabajo-con-chatgpt/) para el tono, y [límites de Gemini Notebook](/posts/gemini-notebook-limites/) si lo que tienes que traducir es un PDF largo que además quieres resumir. Si el archivo es un documento de Word que vas a seguir editando, [ChatGPT en Word](/posts/chatgpt-en-word/) explica cómo usar el complemento oficial dentro del propio documento, y [Claude en Word](/posts/claude-en-word/) hace lo mismo con el complemento de Anthropic: versiones, control de cambios y límites.
