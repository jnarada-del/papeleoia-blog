---
title: "NotebookLM ahora es Gemini Notebook: límites y uso en el trabajo"
description: "NotebookLM se llama ahora Gemini Notebook. Qué cambió, cómo se reparten los límites por plan, por qué falla un PDF y 5 usos de oficina reales."
pubDate: 2026-12-15
category: "Herramientas IA"
tags:
  - gemini notebook
  - notebooklm
  - limites
  - ia
  - productividad
heroImage: "/images/hero-gemini-notebook.jpg"
draft: false
---

Abres el enlace que te pasó un compañero, esperas encontrar NotebookLM y aterrizas en algo que se llama Gemini Notebook. El logotipo es nuevo, la dirección es otra y el aviso de límite aparece antes de lo que recordabas. No se te ha roto nada: el producto cambió de nombre, y con el nombre cambiaron también las reglas de uso.

La respuesta corta es que es el mismo producto con otra marca desde julio de 2026, que el plan gratuito sigue existiendo con límites concretos, y que la parte que más confunde —cuántas preguntas te quedan— ya no se mide en preguntas. Aquí tienes qué cambió, cómo se reparten los límites, por qué algunos PDF no entran y cinco usos que aguantan una semana de trabajo real.

*Última verificación: diciembre de 2026, con el centro de ayuda de Gemini Notebook y el anuncio oficial del cambio de nombre. Los límites cambian a menudo: si tu pantalla no coincide, revisa `Configuración` → `Uso` antes de organizar el trabajo alrededor de una cifra.*

## ¿Qué cambió con el nombre?

Desde el 16 de julio de 2026, NotebookLM se llama Gemini Notebook. Es el mismo producto independiente, con la misma idea: tú subes las fuentes y el modelo responde solo con lo que hay en ellas. Lo que cambia es el envoltorio: nueva marca, nueva dirección web y una app móvil propia.

### Lo que sí cambió

- **La dirección.** El sitio vive ahora en `notebook.google.com`. Los enlaces antiguos de `notebooklm.google` redirigen, así que los cuadernos compartidos siguen abriendo.
- **El nombre en la app.** La app móvil se llama Gemini Notebook y se instala aparte; en Android pide Android 10 o superior. Algunas funciones todavía están limitadas en móvil frente a la versión web.
- **La integración.** Tus cuadernos se sincronizan con la app Gemini y puedes usar un cuaderno como contexto dentro de Gemini. Google también anunció la llegada de los cuadernos a la Búsqueda en AI Mode.
- **Un ordenador en la nube.** Cada cuaderno puede ejecutar código para analizar tus fuentes; se abrió primero para Google AI Ultra y Workspace, y luego para Pro en la web.

### Lo que no cambió

El centro de ayuda sigue mezclando los dos nombres: la dirección es de `gemininotebook` pero muchas páginas se titulan todavía «Ayuda de NotebookLM». Por eso encuentras guías que presentan como nuevo un producto que es el de siempre. Lo importante para una oficina no cambió: subes fuentes, preguntas y las respuestas se apoyan en citas.

![Cuaderno de trabajo con varias fuentes apiladas y un panel de consultas](/images/post-gemini-notebook-fuentes.jpg)

## ¿Cuánto puedes usar gratis?

El plan sin suscripción permite 100 cuadernos, 50 fuentes por cuaderno y fuentes de hasta 500.000 palabras o 200 MB cada una. El uso de IA —chats, resúmenes de audio, informes, mapas mentales— va aparte y se consume por recursos de cómputo, no por número de cuadernos.

Los planes de pago no cambian el tamaño de cada fuente: cambian cuántas caben y cuánto puedes generar (diciembre de 2026):

| Límite | Sin plan de IA | Google AI Plus | Google AI Pro | Ultra (20 TB) | Ultra (30 TB) |
| --- | --- | --- | --- | --- | --- |
| Cuadernos por usuario | 100 | 200 | 500 | 500 | 500 |
| Fuentes por cuaderno | 50 | 100 | 300 | 500 | 600 |
| Fuentes de notas por cuaderno | 500 | 500 | 500 | 600 | 600 |
| Uso de IA frente al plan estándar | 1x | 2x | 4x | 5x sobre Pro | 20x sobre Pro |
| Funciones premium | — | Compartir avanzado, chat personalizado, analíticas | Igual | Igual | Igual |

Dos matices se pasan por alto. El primero: al compartir un cuaderno **no cambia el límite de fuentes de quien lo recibe**; si tu compañero está en el plan gratuito, sigue con 50 por cuaderno aunque tú tengas Pro. El segundo: el tamaño de 500.000 palabras es por fuente, no por cuaderno, aunque la pregunta frecuente lo redacte de forma ambigua.

## ¿Por qué la ayuda dice «50 consultas al día» y a ti te salta antes?

Los límites de uso ya no son un contador de preguntas. Gemini Notebook consume un presupuesto de cómputo que depende de la complejidad de tu petición, de los modelos y funciones que uses, de la duración de la conversación y del tipo de resultado que generes. La cuota se renueva cada 5 horas hasta que alcanzas un tope semanal.

La página de preguntas frecuentes conserva una frase antigua —«límite diario de 50 consultas de conversación y 3 generaciones de audio»— que no coincide con la página de límites de uso. Cuando dos páginas oficiales se contradicen, la que manda es la que ves en pantalla: `Configuración` → `Uso`, con el texto «Comprueba tu uso de IA y el límite semanal».

En pantalla lo verás así:

- **En el chat**, un aviso en la parte inferior: «Estás a punto de alcanzar tu límite de uso de IA. El límite se restablece a las 15:00».
- **En Studio**, una barra que indica el coste previsto antes de generar. Cuanto más llena, más caro en cuota.
- **Con el límite alcanzado**, el botón `Generar más tarde` (solo en la versión web): el trabajo se encola y recibes una notificación cuando termina.
- **Los artefactos automáticos** que Google crea al añadir la primera fuente —un informe, tarjetas, una infografía, un resumen de audio o de vídeo— se generan una sola vez y no consumen tu cuota.

Si todo el equipo pregunta en el mismo cuaderno, el presupuesto se va en duplicados: un cuaderno por proyecto ahorra más cuota que subir de plan.

![Panel de uso con una barra de consumo y una cola de generación](/images/post-gemini-notebook-limites.jpg)

## ¿Por qué no se importa tu PDF?

Si la fuente no entra, en la mayoría de los casos es por una de estas cuatro causas. Las tres primeras están documentadas por Google; la cuarta es la que aparece en la práctica y no siempre se detecta.

| Causa | Cómo se ve | Qué hacer |
| --- | --- | --- |
| Más de 500.000 palabras en una fuente | «No se ha podido importar una fuente» | Sube la versión corta o divide el documento por capítulos, que es su estructura natural |
| Archivo de más de 200 MB | Igual, sin más detalle | Comprime el PDF o separa anexos |
| PDF protegido contra copia | Error al importar | Pide al emisor una versión sin protección; no fuerces el archivo |
| Escaneo sin capa de texto | Entra, pero responde mal o ignora páginas | Comprueba que puedes seleccionar texto en el visor y, si no, pasa OCR antes de subirlo |

Conviene revisar también los límites por tipo de fuente, porque no todas se comportan igual: una hoja de cálculo de Google tiene por ahora un límite de 100.000 tokens, una presentación admite hasta 100 diapositivas y los libros de Play Libros solo se aceptan como texto. Antes de subir, comprueba que el PDF tiene texto seleccionable: si nada se selecciona, el modelo está leyendo píxeles, y las cifras con decimales son donde más falla.

## ¿Las respuestas siempre traen citas?

No. Google lo reconoce en su propia pregunta frecuente, «No siempre aparecen citas», y eso cambia la forma de trabajar: la cita es una ayuda para verificar, no un certificado. Una respuesta sin cita no es falsa, pero no es comprobable, y una cita puede existir y no decir lo que el resumen afirma.

Para que aparezcan, pide el resumen citado en lugar del resumen a secas. Este prompt funciona en un cuaderno con dos o tres fuentes:

```text
Resume solo con lo que aparece en las fuentes seleccionadas.
Para cada punto, indica el nombre de la fuente y el pasaje entre comillas.
Si un punto no está en las fuentes, escribe [SIN FUENTE] y no lo rellenes con lo que suele aparecer en documentos parecidos.
No calcules cifras que no estén escritas en las fuentes.
Devuelve como máximo 12 puntos.
```

Después, la lista de control antes de usar el resultado:

- Abre tres citas al azar y busca la frase en el documento original.
- Revisa a mano todas las cifras, fechas y nombres propios.
- Pregunta lo contrario («¿qué excepciones menciona el documento?») y mira si aparecen cosas que el resumen omitió.
- Si comparas varios documentos, exige el nombre del archivo junto a cada dato.
- Si un punto no tiene cita, no lo copies a un correo ni a una propuesta.
- Si el documento tiene consecuencias legales o económicas, el resumen es un índice para leer el original, no un sustituto.

## Cinco usos de trabajo que aguantan la semana

Estos cinco no requieren plan de pago y caben en el plan gratuito si no abusas del audio.

### 1. Comparar tres propuestas de proveedor

Sube las tres propuestas y haz **la misma pregunta** a cada una con las fuentes de las otras desmarcadas: qué incluye, qué excluye, qué plazo promete y qué pide a cambio. Pide una tabla con una columna por propuesta y una fila por criterio. Aquí el cuaderno gana a pegar texto en un chat: vuelves al pasaje exacto de cada oferta cuando alguien discute una condición.

### 2. Llegar preparado a una reunión

Cuatro documentos —acta anterior, presupuesto, correo del cliente y normativa interna— y una pregunta: «¿qué decisiones están pendientes y qué dato falta para tomarlas?». Salen las preguntas que ibas a olvidar. Para el acta posterior, el flujo de [acta de reunión con IA](/posts/acta-de-reunion-con-ia/) sigue siendo mejor: ahí el insumo es audio, no documentos.

### 3. Onboarding de alguien nuevo

Manual interno, políticas y dos procesos en un cuaderno compartido. La persona nueva pregunta en lenguaje normal y recibe respuestas citadas a la página del manual. Si el equipo es pequeño, sustituye media hora de explicaciones repetidas cada vez que entra alguien. El audio sirve para el primer día; el cuestionario de Studio, para comprobar que se ha entendido.

### 4. Dudas sobre normativa interna

Un cuaderno con la normativa vigente y las preguntas del equipo. La regla es que ninguna respuesta se reenvía sin su cita. Y la pregunta más útil no es un resumen, sino «qué casos no cubre este procedimiento»: las excepciones son lo que se olvida.

### 5. Borrador de informe o de formación

Un cuaderno con los datos y otro con el público al que va. De ahí sale un esquema o una presentación que después se edita a mano: el material generado es un punto de partida, y las cifras se comprueban contra la hoja original, como en la guía de [informe mensual de ventas con IA](/posts/informe-mensual-de-ventas-con-ia/).

## ¿Cuándo conviene un cuaderno y cuándo un chat normal?

La diferencia no es la calidad del modelo, es el anclaje: un cuaderno responde atado a tus fuentes y un chat normal responde con lo que sabe del mundo.

| Situación | Cuaderno | Chat normal |
| --- | --- | --- |
| Necesitas que cada dato venga de un documento concreto | Sí | No |
| El material son 80 páginas o más | Sí | Se pierde |
| Quieres redactar un correo con tu propio tono | No | Sí |
| Comparas tres versiones del mismo contrato | Sí | Riesgo alto de mezclar |
| Buscas ideas o una explicación general | No | Sí |
| Los documentos cambian cada semana | Sí, si actualizas la fuente | No sirve |

Si tu caso no está en la tabla, pregunta algo cuya respuesta solo exista en el documento: si el chat normal la acierta, no necesitas cuaderno.

## ¿Qué datos no deberías subir?

Google indica que tus datos no se usan para entrenar Gemini Notebook salvo que envíes comentarios, y que en Workspace ni las subidas ni las respuestas las revisan personas. Eso resuelve el tratamiento, no los permisos: si el documento no es tuyo, subirlo sigue siendo tu decisión.

Tres reglas que evitan disgustos:

- **Derechos.** No subas material de terceros que no puedas usar. La propia ayuda lo pide de forma explícita.
- **Datos personales.** Nóminas, historiales o datos de clientes se anonimizan antes de entrar, o no entran.
- **Cuadernos públicos.** Compartir en modo público deja el cuaderno accesible a cualquiera con el enlace. Para trabajo interno, comparte con personas concretas.

## Plan de 30 minutos para probarlo esta semana

- Elige un proyecto real con 3 a 5 documentos que ya tengas en el disco.
- Crea un cuaderno nuevo y ponle el nombre del proyecto, no «pruebas».
- Sube las fuentes y renombra las que se llamen «documento final v3».
- Antes de resumir, pide el índice real del documento con páginas.
- Haz una sola pregunta de negocio y exige cita en cada punto.
- Verifica tres citas en el original y anota cuántas fallan.
- Decide con un criterio: si has verificado en 20 minutos algo que te habría costado dos horas, el cuaderno se queda.

## Cuándo no usarlo

- Cuando la decisión es legal, fiscal o médica y vas a actuar sin leer el original.
- Cuando el documento es un escaneo de mala calidad y las cifras importan.
- Cuando el material no puedes subirlo por contrato o por confidencialidad.
- Cuando solo necesitas escribir un correo: un chat normal es más rápido.
- Cuando el equipo va a preguntar lo mismo cada día sin escribir mejores preguntas: primero el procedimiento, después la herramienta.

## Preguntas frecuentes

**¿Gemini Notebook es gratis?**
Sí, hay un plan sin suscripción con 100 cuadernos, 50 fuentes por cuaderno y un presupuesto de uso de IA que se renueva cada 5 horas hasta un tope semanal.

**¿NotebookLM sigue existiendo?**
No como nombre. Desde el 16 de julio de 2026 el producto se llama Gemini Notebook; los enlaces antiguos redirigen y tus cuadernos siguen ahí.

**¿Puedo usarlo desde el celular?**
Sí, con la app Gemini Notebook, disponible de forma gradual y con algunas funciones limitadas frente a la web. En Android requiere Android 10 o superior.

**¿Cuántas fuentes puedo subir gratis?**
50 por cuaderno. El límite de 500.000 palabras o 200 MB es por fuente, no por cuaderno.

**¿Por qué no se importa mi PDF?**
Casi siempre por tamaño (más de 200 MB), por extensión (más de 500.000 palabras) o porque el PDF está protegido contra copia. Si es un escaneo sin texto seleccionable, pásalo por OCR antes.

**¿Puedo compartir un cuaderno con mi equipo?**
Sí. Al compartirlo no cambia el límite de fuentes de quien lo recibe, y conviene distinguir entre compartir con personas concretas y hacerlo público con enlace.

**¿Sirve para analizar una hoja de cálculo?**
Puedes añadir una hoja de Google como fuente, con un límite actual de 100.000 tokens. Para cálculos, el trabajo sigue estando en la hoja: el cuaderno explica, no suma por ti. Si tu duda es qué herramienta usar para Excel, la comparación de [mejor IA para Excel en 2026](/posts/mejor-ia-para-excel/) parte de otro criterio.

*Última verificación: diciembre de 2026.*

El cambio de nombre no te obliga a migrar nada; lo que sí conviene revisar es cómo reparte el equipo los cuadernos y quién verifica las citas. Dos lecturas para el paso siguiente: [actas de reunión con IA](/posts/acta-de-reunion-con-ia/) y [correos de trabajo con ChatGPT](/posts/correos-de-trabajo-con-chatgpt/). Si lo que quieres revisar es cuánta cuota consume ChatGPT —incluido Work y Codex— y cómo se consulta, está en [ChatGPT Work y el modo agente](/posts/chatgpt-work-y-modo-agente/). Si buscas la IA dentro del propio correo, [Gemini en Gmail](/posts/gemini-en-gmail/) reúne la disponibilidad, la activación y las contradicciones de la ayuda oficial. Y si quieres usar Gemini para redactar o editar dentro del documento, [Gemini en Google Docs](/posts/gemini-en-google-docs/) repasa los planes, las funciones y las habilidades. Si buscas un plan de equipo que incluya Gemini Notebook, [Gemini for Business](/posts/gemini-for-business/) explica qué trae cada plan y cuánto cuesta.
