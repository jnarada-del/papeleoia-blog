---
title: "Proyectos de ChatGPT: 5 usos reales en un trabajo de oficina"
description: "Un proyecto de ChatGPT guarda instrucciones, archivos y chats de una misma tarea. Cinco usos reales de oficina, un prompt y sus límites."
pubDate: 2026-12-09
category: "IA y Prompts"
tags:
  - chatgpt
  - proyectos
  - prompts
  - ia para el trabajo
heroImage: "/images/hero-proyectos-chatgpt.jpg"
draft: false
---

Todos los lunes pasa lo mismo: abres ChatGPT, pegas otra vez el contexto del informe mensual —quiénes son los clientes, qué formato usa la empresa, cómo se llaman las columnas— y vuelves a explicar lo que ya explicaste la semana pasada. Diez minutos de conversación antes de la primera pregunta útil.

Un **proyecto** de ChatGPT existe para cortar ese bucle. Es un espacio donde las instrucciones, los archivos y las conversaciones de una misma tarea viven juntos, y donde el modelo los toma como contexto cada vez que entras. No es una función nueva ni exótica: está incluida en los planes de ChatGPT y se crea en dos clics. El problema es que casi nadie la configura bien, y un proyecto mal montado da la misma sensación que no tenerlo.

Esta guía responde tres cosas concretas: qué hace exactamente un proyecto, cuáles de tus tareas de oficina se benefician de verdad, y qué límites conviene conocer antes de mudar trabajo ahí.

## Qué es un proyecto y qué no es

Según la documentación de OpenAI, un proyecto mantiene juntos los chats, los archivos y las instrucciones relacionados, para que ChatGPT use el mismo contexto en todo el trabajo de ese tema. Puedes empezar en la computadora y seguir en el celular, y reutilizarlo en tareas que se repiten, como un informe semanal o un borrador de propuesta.

Eso es todo. No es un modelo distinto, no responde mejor por el hecho de existir, y no convierte a ChatGPT en una base de datos de la empresa. Tres aclaraciones que evitan malentendidos:

- **No es un GPT personalizado.** Un GPT es un asistente configurado con su propia personalidad y capacidades, pensado para compartir con otras personas. Un proyecto es tu espacio de trabajo, con tu contexto, y hoy puede compartirse con tu equipo con permisos de lectura o de edición.
- **No es un disco duro.** Los archivos que subes sirven como contexto; el documento oficial sigue siendo el que está en Drive, en el servidor o en el sistema de la empresa. Si cambia el original y no lo vuelves a subir, el proyecto responde con la versión vieja.
- **No es ilimitado en archivos.** El número depende del plan (lo vemos más abajo) y eso define qué proyectos tienen sentido.

## La diferencia con el chat normal y con las instrucciones personalizadas

Hay tres capas de contexto en ChatGPT y se confunden todo el tiempo. Esta tabla las separa:

| | Chat normal | Instrucciones personalizadas | Proyecto |
|---|---|---|---|
| Qué recuerda | Solo esa conversación | Preferencias generales tuyas, en todos los chats | Instrucciones y archivos de ese tema |
| Cuándo aplica | Una vez | Siempre | Solo dentro del proyecto |
| Archivos | Los de ese chat | Ninguno | Los que subas al proyecto (límite por plan) |
| Conversaciones previas | No las ve | — | Puede usarlas, según la memoria que elijas |
| Ideal para | Una pregunta suelta | Cómo quieres que te hable siempre | Trabajo que se repite cada semana |
| Se comparte | Enlace del chat | No | Sí, con permisos de chat o de edición |

La regla práctica: **lo que quieres repetir cada semana va en un proyecto; lo que quieres en todos lados va en instrucciones personalizadas; lo que es de una sola vez, queda en el chat.**

## Cómo crear uno (y qué ponerle)

El botón cambia de sitio según la versión y el idioma de la interfaz, así que busca en la barra lateral la opción de proyectos y el botón de crear. En la app del celular está en el mismo lugar. Los pasos, en orden:

1. **Nombre con verbo y objeto.** "Informe mensual de ventas" dice más que "Trabajo". Si vas a tener cinco proyectos, el nombre es tu índice.
2. **Instrucciones del proyecto.** Es el campo que decide la calidad de todo lo demás. Va en el siguiente apartado.
3. **Sube solo lo que se usa.** Tres a cinco archivos bien elegidos funcionan mejor que veinte sin criterio: el formato oficial, un ejemplo terminado, la lista de nombres correctos.
4. **Elige la memoria.** Un proyecto puede usar la memoria general de tu cuenta o una memoria solo del proyecto. Si el proyecto tiene información sensible o de un cliente, la segunda opción evita que ese contenido se mezcle con el resto de tus chats.
5. **Haz la primera prueba dentro del proyecto** y compara con lo que obtenías en el chat normal. Si no hay diferencia, las instrucciones están flojas.

![De tres o cuatro fuentes bien elegidas sale un entregable que se puede revisar; el proyecto no es un archivo, es el lugar donde se prepara.](/images/post-proyectos-flujo.jpg)

## Las instrucciones del proyecto: el prompt que sí hay que escribir

La mayoría escribe una línea: "ayúdame con informes". Con eso, el modelo improvisa. Estas instrucciones se copian, se ajustan entre corchetes y suelen bastar:

```
Eres mi asistente para [nombre de la tarea, por ejemplo: el informe mensual de ventas].

Contexto fijo:
- Empresa y área: [sector, tamaño, área]
- Quién lee el resultado: [dirección / equipo comercial / cliente]
- Formato de salida: [tabla con estas columnas / párrafos de 3 líneas / correo]
- Datos que no debes inventar nunca: cifras de ventas, fechas, nombres de clientes.

Reglas de trabajo:
1. Si falta un dato, pregúntame antes de escribir. No lo rellenes con un supuesto.
2. Cuando uses una cifra de los archivos, dime de qué archivo y de qué parte la tomaste.
3. Escribe en español neutro, sin superlativos ni promesas.
4. Si el pedido es ambiguo, ofréceme dos interpretaciones y espera.
5. Al final de cada respuesta incluye una lista corta de "qué debería revisar una persona".

Lo que NO debes hacer: cambiar el formato del archivo de ejemplo, agregar secciones que no te pedí, ni resumir datos que yo no haya subido.
```

### Por qué funciona

- **El formato de salida** evita el 80% de las correcciones. Sin él, el modelo elige uno y tú lo reescribes.
- **"No inventes cifras"** no garantiza nada, pero reduce las alucinaciones numéricas, el error más caro en una oficina.
- **La lista de revisión** convierte la salida en algo auditable. Es la diferencia entre "usar IA" y "usar IA con criterio".
- **Las reglas de pregunta** hacen que el modelo pregunte en vez de rellenar huecos, que es exactamente lo que necesita un informe que se envía a dirección.

## Cinco usos que sí valen la pena

### 1. El informe periódico que se repite cada semana o cada mes

Sube la plantilla del informe y un ejemplo del mes anterior. Pide el nuevo con la misma estructura. El proyecto evita repetir el formato y, sobre todo, evita que cada mes salga con un orden distinto. Si el informe sale de una hoja de cálculo, la tabla que produce el modelo se puede llevar a Excel con el método de [pegar una tabla de ChatGPT en Excel](/posts/como-pegar-una-tabla-de-chatgpt-en-excel/): lo importante es no pegarla directo con formato, porque se rompe.

### 2. Actas de reunión con el mismo esquema

Un proyecto "Actas" con instrucciones del tipo: decisiones, responsables, fechas, pendientes, y nada más. Pegas la transcripción y sale siempre con la misma forma. Ganancia real: el acta deja de depender de quién la escribió y se puede comparar entre semanas.

### 3. Correos y respuestas repetitivas

El proyecto guarda el tono de la empresa: cómo se saluda, qué se evita, cómo se firma. Con eso, los correos salen más cerca del estilo correcto desde el primer intento. Para los seis casos más frecuentes —estado de proyecto, pedido con plazo, negativa, disculpa, seguimiento y resumen de un hilo— hay prompts concretos en [correos de trabajo con ChatGPT](/posts/correos-de-trabajo-con-chatgpt/).

### 4. Un manual interno que responde dudas

Sube el documento de procesos, el organigrama y las preguntas frecuentes, y usa el proyecto para consultar en lugar de buscar en cuatro carpetas. Funciona, con una condición: **el documento subido tiene que ser el vigente**. Si el proyecto se montó en marzo y el proceso cambió en julio, la respuesta será la de marzo con total seguridad. Anota la fecha de cada archivo en el nombre.

### 5. Propuestas y respuestas a pliegos

Un proyecto por tipo de cliente o por convocatoria, con los requisitos, la plantilla de propuesta y los datos de la empresa. Sirve para arrancar el borrador mucho más rápido. No sirve para decidir precios ni condiciones: eso se revisa a mano, siempre.

## Los límites que conviene conocer

| Aspecto | Qué dicen las condiciones actuales |
|---|---|
| Número de proyectos | Sin límite de cantidad |
| Archivos por proyecto | 5 en el plan gratuito, 25 en el plan de pago básico, 40 en los planes altos y de empresa |
| Archivos por carga | Máximo 10 a la vez |
| Uso compartido | Sí, con acceso de lectura al chat o de edición del proyecto |
| Fuentes adicionales | Se pueden añadir enlaces de Google Drive y canales de Slack como fuentes |
| Memoria | General de la cuenta o aislada del proyecto |

Dos advertencias sobre esta tabla. La primera: los límites cambian con cierta frecuencia y las propias páginas de ayuda se han contradicho entre sí sobre el número exacto del plan intermedio, así que **comprueba el número que muestra tu cuenta** antes de repartir archivos. La segunda: al llegar al límite, la solución que recomienda el proveedor no es comprar más, es quitar archivos viejos, combinar documentos o partir el trabajo en dos proyectos. Casi siempre es lo correcto.

## Cinco errores que arruinan un proyecto

1. **Subir todo.** Veinte PDFs de los cuales tres se usan producen respuestas que mezclan documentos. Elige.
2. **Instrucciones genéricas.** "Sé profesional" no cambia nada. "Máximo 180 palabras, sin adjetivos, con una tabla de tres columnas" sí.
3. **Usarlo como archivo.** Si la única copia del documento está en el proyecto, ya perdiste el control de versiones. El original vive fuera.
4. **Mezclar clientes.** Un proyecto por cliente, o al menos una instrucción clara de que hay que preguntar de cuál se habla.
5. **No revisar la primera salida.** El proyecto hereda los errores de las instrucciones durante meses. Una prueba inicial de cinco minutos ahorra correcciones semanales.

## Cuándo NO conviene usar un proyecto

- **Datos personales de terceros, nómina, historias clínicas o información sujeta a confidencialidad.** Si no puedes subir el archivo a un servicio externo, no lo subas porque ahora haya un lugar más ordenado para hacerlo. La política de la empresa manda.
- **Trabajo de una sola vez.** Un proyecto para un correo suelto agrega pasos sin agregar contexto.
- **Cuando el dato vigente vive en otro sistema.** Si el precio, el stock o el plazo se consultan en un sistema interno, el proyecto no es la fuente: sirve para redactar, no para decidir.
- **Cuando necesitas trazabilidad.** Un auditor no va a leer un chat. Para eso están los documentos firmados y el correo.

## Verificación en 60 segundos

Antes de confiar en la salida, revisa:

1. ¿Las cifras aparecen en los archivos que subí, o son plausibles pero inventadas?
2. ¿El formato coincide con la plantilla de la empresa?
3. ¿Los nombres propios están escritos como en el original (acentos, cargos)?
4. ¿Hay alguna frase que comprometa un plazo o un precio sin que yo lo haya puesto?
5. ¿La fecha de los datos es la vigente?

Si alguna respuesta es "no sé", no está listo para enviarse.

## Preguntas frecuentes

**¿Un proyecto gasta más consultas que un chat normal?**
El proveedor indica que los proyectos no tienen costo adicional: el consumo de los modelos y las herramientas dentro del proyecto se cuenta igual que en un chat normal. Lo que sí cambia es que el contexto es más grande, así que las conversaciones largas pueden llegar antes a tu límite de uso.

**¿Puedo compartir un proyecto con mi equipo?**
Sí, con acceso de lectura al chat o de edición. Un detalle importante: un proyecto compartido usa memoria aislada del proyecto, es decir, no ve el contexto personal de cada miembro, solo lo que está dentro del proyecto. Es lo que quieres para trabajo en equipo.

**¿Pasa lo mismo con Claude?**
Claude tiene proyectos con una lógica parecida. Si estás decidiendo entre las dos herramientas, la comparación por tareas de oficina está en [Claude o ChatGPT para trabajo de oficina](/posts/claude-o-chatgpt-para-trabajo-de-oficina/).

**¿Sirve para un negocio pequeño sin equipo?**
Sí, y es donde más rinde: un proyecto por cliente con su contexto ahorra repetir el briefing en cada mensaje. Si además llevas la operación en Notion, el proyecto resuelve la redacción y Notion la memoria del negocio; el sistema mínimo está en [Notion para pequeños negocios](/posts/notion-para-pequenos-negocios/).

## Empieza por el que más repites

No montes cinco proyectos el primer día. Elige la tarea que repites cada semana, escribe instrucciones de diez líneas, sube tres archivos y haz una prueba. Si la primera salida te ahorra quince minutos, el proyecto se queda; si no, el problema está en las instrucciones y es más rápido arreglarlas que empezar de nuevo.

Lo que no conviene es seguir pegando el mismo contexto cada lunes. Ese trabajo ya lo puede hacer un proyecto. Y si la tarea no es solo redactar sino producir un entregable (diapositivas, un archivo en la nube, un sitio), ChatGPT Work —que desde diciembre de 2026 vive dentro de la misma conversación— es la pieza siguiente: [ChatGPT Work y el modo agente: qué cambió y cómo usarlo](/posts/chatgpt-work-y-modo-agente/).

Y si quieres que ese proyecto revise algo cada semana sin abrir el chat, [ChatGPT tareas programadas](/posts/chatgpt-tareas-programadas/) advierte de una limitación de archivos de proyecto que conviene probar antes. Si el proyecto es para un equipo, [ChatGPT Business](/posts/chatgpt-business/) compara licencias y límites.

---

*Funciones y límites verificados en diciembre de 2026 en la documentación pública del proveedor. La interfaz y los límites por plan cambian; comprueba los valores actuales en tu cuenta antes de organizar el trabajo alrededor de ellos.*
