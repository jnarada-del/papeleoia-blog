---
title: "Correos de trabajo con ChatGPT: 6 prompts y una lista de control"
description: "Seis prompts para los correos que más repites (estado, pedido, negativa, disculpa, seguimiento) y una lista para no enviar datos inventados."
pubDate: 2026-12-09
category: "IA y Prompts"
tags:
  - chatgpt
  - correos
  - prompts
  - comunicacion
heroImage: "/images/hero-correos-chatgpt.jpg"
draft: false
---

Escribir correos es una de esas tareas que ocupan media mañana sin que nadie las cuente como trabajo. Un estado de proyecto, un pedido con plazo, una negativa que no queme el vínculo, un seguimiento sin sonar insistente: cada uno tarda entre cinco y quince minutos, y casi siempre se escribe en el peor momento, con prisa.

ChatGPT ayuda de verdad en esa parte. No porque escriba mejor que tú, sino porque **quita el arranque en blanco**: le das cuatro datos y devuelve un borrador que puedes corregir en dos minutos en lugar de escribir desde cero.

El riesgo también es real. Un modelo rellena huecos cuando falta información, inventa una fecha, suaviza una negativa hasta que la otra persona no entiende que es un no, o copia un tono que no es el de tu empresa. Este artículo cubre las dos caras: los seis prompts que funcionan y la lista de control para que no se envíe nada que no hayas verificado.

## Regla cero: la IA redacta, tú firmas

Antes de los prompts, el principio que evita el 90% de los problemas: **todo lo que el correo afirme como hecho tiene que existir en tu cabeza o en un documento.** Si el modelo escribe "el informe estará listo el viernes", esa promesa sale con tu nombre. Si escribe "hicimos la migración sin incidencias", la responsabilidad es tuya, no del modelo.

Por eso los prompts de esta guía tienen siempre dos partes: lo que le pides escribir y la instrucción explícita de no inventar datos. La segunda no es decorativa; es lo que hace usable la primera.

## Los cuatro datos que cambian todo

El error habitual es pedir "escríbeme un correo para el cliente diciendo que va con retraso". Con eso, el modelo adivina el tono, el nivel de detalle y el contexto. Con estos cuatro datos, acierta:

| Dato | Ejemplo | Por qué importa |
|---|---|---|
| Quién lee | "jefa de compras, nos conoce desde 2023" | Define registro y cuánto contexto hay que repetir |
| Qué quieres que haga | "que confirme la fecha antes del jueves" | Convierte el texto en una acción concreta |
| Qué no puede decirse | "no mencionar el cambio de proveedor" | Evita el error que no se puede deshacer |
| Límite de extensión | "máximo 120 palabras" | Los correos largos no se leen |

Añade un quinto si el correo es delicado: **qué relación quieres conservar** ("seguir trabajando con ellos el año que viene"). Eso cambia el tono más que cualquier adjetivo.

## Los seis prompts, listos para copiar

### 1. Estado de un proyecto

```
Escribe un correo de estado de proyecto.

Quién lee: [cargo, relación]. Sabe del tema: [mucho / poco].
Lo que ha pasado desde el último correo: [3 o 4 puntos, con datos reales].
Lo que viene: [2 o 3 puntos con fechas reales].
Lo que necesito de esta persona: [nada / confirmar X / decidir Y].
Tono: directo y cordial. Máximo 150 palabras, con una lista de viñetas para el estado.

No inventes fechas, cifras ni nombres. Si algún dato que necesitas no está arriba,
escribe [POR CONFIRMAR] en su lugar en vez de suponerlo.
```

El truco de `[POR CONFIRMAR]` es lo más útil de toda la guía: convierte una invención silenciosa en un hueco visible que tienes que rellenar antes de enviar.

### 2. Pedido con plazo

```
Escribe un correo para pedir [qué] a [quién].
Contexto: [una frase sobre por qué lo necesito].
Plazo real: [fecha]. Qué pasa si llega tarde: [consecuencia real o "nada grave"].
Ofrezco a cambio: [facilitar X / hacer yo Y / nada].
Tono: respetuoso, sin rodeos. Máximo 120 palabras. El pedido debe quedar claro en la primera línea.

No prometas nada que no esté en "ofrezco a cambio".
```

Un pedido claro en la primera línea es la diferencia entre una respuesta hoy y una respuesta la semana que viene.

### 3. Decir que no (sin romper la relación)

```
Necesito rechazar [petición] sin cerrar la puerta a trabajar juntos.

Quién lo pide: [cargo, relación]. Motivo real del rechazo: [capacidad / prioridad / alcance / presupuesto].
Alternativa que sí puedo ofrecer: [una concreta, o "ninguna por ahora"].
Tono: firme y cordial. Máximo 130 palabras.

Reglas: el "no" debe entenderse en las dos primeras frases; no uses excusas falsas;
no pidas disculpas más de una vez; no dejes abierta una posibilidad que no existe.
```

La tentación del modelo es suavizar hasta que el no desaparece. La última regla lo impide.

### 4. Disculpa por un retraso, con plan

```
Escribe un correo de disculpa por [el retraso / el error] en [tema].

Qué pasó (versión honesta y breve): [...]. A quién afectó: [...].
Qué ya está resuelto: [...]. Qué queda y para cuándo: [fecha real].
Qué cambiamos para que no vuelva a pasar: [medida concreta o "nada todavía"].

Tono: sobrio. Una sola disculpa, sin dramatismo. Máximo 140 palabras.
No atribuyas la culpa a otras personas ni a "problemas técnicos" si no es cierto.
```

Una disculpa con plan se lee como profesionalidad; sin plan, se lee como excusa.

### 5. Seguimiento sin sonar insistente

```
Escribe un correo de seguimiento sobre [tema], enviado [X días] después de mi último mensaje.

Lo que ya envié: [resumen en una línea]. Lo que necesito: [decisión / documento / confirmación].
Ofrezco una salida fácil: si no es el momento, que me lo diga y lo retomo en [fecha].
Tono: breve, sin reproche. Máximo 90 palabras.

No repitas el correo anterior completo ni uses frases que suenen a presión.
```

### 6. Resumen de un hilo largo para reenviar

```
Resume este hilo de correos para reenviarlo a alguien que no lo ha leído.

Formato: (1) qué se decidió, (2) qué está pendiente y de quién depende, (3) fechas acordadas, (4) enlaces o documentos citados.
Máximo 120 palabras. Español neutro.

No agregues interpretaciones ni recomendaciones. Si algo no está explícito en el hilo,
márcalo como "no definido en el hilo". No incluyas datos personales que no sean necesarios.

Hilo: [pega aquí]
```

Este es el prompt que más tiempo ahorra en una oficina: convierte cuarenta mensajes en un resumen que se puede reenviar sin que nadie tenga que leer todo.

![Cada correo que sale con tu firma pasa por una revisión humana: el borrador ahorra tiempo, la decisión sigue siendo tuya.](/images/post-correos-revision.jpg)

## Cómo pegar un correo ajeno sin filtrar datos

Para que el resumen o la respuesta funcionen, hay que pegar el hilo. Antes de hacerlo, tres limpiezas:

1. **Quita datos personales que no aportan.** Números de teléfono, direcciones, números de documento, datos de salud, correos de terceros que no participan.
2. **Cambia nombres por roles.** "Ana Gómez" → "la responsable de compras". El modelo no necesita el nombre para redactar y tú evitas sacar información de la empresa.
3. **Quita importes y condiciones si no son necesarios.** Para pedir un tono no hace falta el precio.

Y una regla de la empresa, no del modelo: si el correo está marcado como confidencial, si contiene datos de clientes o si la política interna prohíbe subir contenido a herramientas externas, no se pega. Se escribe el contexto a mano con las palabras justas. Eso también funciona.

## Lista de control antes de enviar

Diez puntos, treinta segundos. Si algo falla, no se envía:

1. ¿Todas las fechas son reales y las confirmé?
2. ¿Todos los nombres propios, cargos y nombres de empresa son correctos?
3. ¿Hay alguna cifra que no puse yo?
4. ¿El correo dice claramente qué necesito y para cuándo?
5. ¿El tono coincide con la relación real (cliente nuevo, jefe, proveedor de años)?
6. ¿Se entiende el "no" o la mala noticia en la primera lectura?
7. ¿Quedó alguna frase que suene a plantilla, tipo "espero que este mensaje te encuentre bien"?
8. ¿Revisé los datos del destinatario antes de dar a enviar?
9. ¿El asunto describe el contenido y no es genérico?
10. ¿Adjunté lo que el texto menciona?

El punto 8 merece un comentario: el error más común con IA no es de estilo, es enviar el borrador correcto a la persona equivocada porque el correo estaba abierto en otra pestaña.

## Qué no delegar

Hay correos en los que un borrador generado hace más daño que ayuda:

- **Negociaciones de salario, ascensos o condiciones.** El contexto es demasiado personal y una frase mal calibrada cuesta caro.
- **Conflictos entre personas.** Un correo de disculpa o de reclamo a un compañero debe ser tuyo, palabra por palabra.
- **Temas legales, contractuales o de cumplimiento.** Ahí el texto se revisa con quien corresponde, no con un modelo.
- **Malas noticias a un cliente importante.** Se puede usar para ordenar ideas, nunca para el envío final.
- **Cualquier correo que comprometa dinero o plazos** sin una segunda lectura de alguien con responsabilidad sobre ellos.

## Cinco errores de tono que delatan que el correo lo escribió una IA

1. **Apertura de relleno.** "Espero que este mensaje te encuentre bien" es un calco del inglés que en español suena a formulario. Se puede empezar por el motivo.
2. **Exceso de cortesía.** Tres "por favor" en cuatro líneas restan claridad y hacen que el pedido parezca una súplica.
3. **Adjetivos vacíos.** "Excelente", "apasionante", "robusto" no aportan información. En un correo de trabajo, el dato vale más que el adjetivo.
4. **Cierre que pide perdón por existir.** "Disculpa las molestias" al final de un pedido legítimo debilita el mensaje.
5. **Estructura de manual.** Tres secciones con títulos para un correo de cinco líneas. Si el correo es corto, el formato debe ser corto.

La forma más rápida de corregir el tono: dale al modelo **dos correos tuyos** que consideres bien escritos y pídele que los imite. Con dos ejemplos reales mejora más que con diez adjetivos en el prompt.

## Preguntas frecuentes

**¿Funciona igual con Claude o con Gemini?**
Sí, los prompts no dependen del proveedor. Claude tiende a ser más conservador con el tono y suele pedir más contexto; ChatGPT acepta mejor las listas de reglas. La comparación práctica está en [Claude o ChatGPT para trabajo de oficina](/posts/claude-o-chatgpt-para-trabajo-de-oficina/).

**¿Puedo guardar estos prompts y no escribirlos cada vez?**
Sí, y es donde más se gana: un proyecto de ChatGPT para correos guarda las instrucciones de tono de la empresa y las reglas de verificación. Cómo montarlo está en [Proyectos de ChatGPT](/posts/proyectos-de-chatgpt-para-que-sirven/).

**¿Y si mi empresa prohíbe usar IA con correos?**
Entonces la respuesta es no, aunque el resultado sea mejor. Usa la IA para entender un hilo complicado, sin pegar contenido interno, y escribe el correo tú. La política de la empresa está por encima de la productividad.

**¿Cuánto se ahorra de verdad?**
Depende del tipo de correo. En los repetitivos (estado, seguimiento, resumen de hilo) la diferencia es de minutos por correo; en los delicados, el tiempo se va en revisar, y es tiempo bien gastado.

## El hábito que cambia el resultado

Guarda los seis prompts en un documento, ajusta el tono una vez con dos ejemplos de tu empresa y revisa siempre con la lista de diez puntos. Con eso, escribir un correo deja de ser una tarea de quince minutos y pasa a ser una de tres, sin que se note que hubo un borrador automático detrás.

Si además exportas tablas o listas desde esos correos a una hoja de cálculo, el paso siguiente es [cómo pegar una tabla de ChatGPT en Excel](/posts/como-pegar-una-tabla-de-chatgpt-en-excel/) sin que se rompa el formato. Y si lo que tienes que mandar después de la reunión es el acta, [acta de reunión con IA: del audio al documento](/posts/acta-de-reunion-con-ia/) sigue el mismo principio de verificación aplicado a acuerdos y tareas.

Cuando el correo lleva un documento adjunto para un cliente de otro país, el paso previo es traducirlo sin que se muevan las tablas ni las cifras: [traducir un documento con IA sin perder el formato](/posts/traducir-documento-con-ia/) reúne las rutas y las comprobaciones antes de enviarlo.

Si tu cuenta es de Gmail, la alternativa integrada es [Gemini en Gmail](/posts/gemini-en-gmail/): repasa qué funciones son gratis en español, cómo se activan en España y cómo se apagan. Para editar o crear el documento que acompaña al correo, [Gemini en Google Docs](/posts/gemini-en-google-docs/) explica qué planes lo incluyen, cómo activarlo y qué límites tiene.

Si además quieres que ChatGPT vigile un buzón de Gmail o resuma los correos nuevos a una hora fija, [ChatGPT tareas programadas](/posts/chatgpt-tareas-programadas/) cubre los disparadores por evento y sus límites. Y si tu correo está en Outlook de Microsoft 365 y prefieres a Claude dentro de la bandeja, [Claude en Outlook](/posts/claude-en-outlook/) repasa el complemento oficial: instalación, consentimiento de Graph y límites.

---

*Prompts y recomendaciones revisados en diciembre de 2026. Los modelos cambian su comportamiento entre versiones: prueba los prompts con un correo real antes de usarlos en un envío importante.*
