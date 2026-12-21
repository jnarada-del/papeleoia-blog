---
title: "Acta de reunión con IA: del audio al documento en 20 minutos"
description: "Convierte el audio de una reunión en un acta útil con IA: de dónde sale el texto, prompt con marcas, plantilla y lista de verificación."
pubDate: 2026-12-12
category: "IA y Prompts"
tags:
  - acta de reunion
  - ia
  - productividad
  - reuniones
  - prompts
heroImage: "/images/hero-acta-reunion.jpg"
draft: false
---

Termina la reunión de los martes: cuarenta y cinco minutos, tres personas hablando por encima de la otra y dos decisiones que ya no recuerdas con exactitud. Alguien tiene que mandar el acta antes de que acabe el día, y ese alguien eres tú.

Aquí la IA ayuda de verdad, pero no en la parte que la gente cree. No decide nada: convierte el audio de la reunión en un borrador con asistentes, acuerdos y tareas. Lo que queda —comprobar quién dijo qué y quién se comprometió a qué— es tuyo y no se delega sin consecuencias.

Esta guía cubre el circuito completo: de dónde sale el texto, qué estructura tiene un acta que se pueda usar la semana siguiente, el prompt que separa acuerdos de propuestas, la lista de comprobaciones antes de enviarla y los casos en los que no conviene usar IA.

*Última verificación: diciembre de 2026. Las funciones de WhatsApp y de Google Meet cambian con las versiones y con los planes contratados; si algo no coincide con tu pantalla, contrasta con la ayuda oficial antes de dar por hecho que está roto.*

## Respuesta rápida: qué hace la IA y qué sigues haciendo tú

Un acta hecha con IA es un borrador generado a partir de la transcripción de la reunión, con la estructura de un acta: datos, asistentes, puntos tratados, acuerdos, tareas con responsable y fecha, y pendientes. La IA redacta; tú verificas tres cosas: quién estuvo, qué se decidió de verdad y quién aceptó cada tarea.

<table>
  <thead>
    <tr><th>Documento</th><th>Qué es</th><th>Para qué sirve</th><th>Dónde falla</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Transcripción</strong></td><td>El texto de lo que se dijo, en orden</td><td>Comprobar una frase, buscar quién mencionó un dato</td><td>No distingue un acuerdo de una charla; los nombres propios salen mal</td></tr>
    <tr><td><strong>Resumen</strong></td><td>Versión corta de los temas</td><td>Poner al día a quien no vino</td><td>Pierde responsables y fechas, que es justo lo que se necesita después</td></tr>
    <tr><td><strong>Acta</strong></td><td>Registro de asistentes, puntos, acuerdos, tareas y pendientes</td><td>Seguimiento y respaldo de lo que se decidió</td><td>Si la IA rellena huecos, se convierte en ficción creíble con tu nombre debajo</td></tr>
  </tbody>
</table>

Un resumen puede quedar muy bien y no servir el jueves siguiente, cuando hay que saber si el presupuesto se aprobó o solo se propuso. Un acta útil cabe en una página y responde a cinco preguntas: quién estuvo, qué se habló, qué se decidió, quién hace qué y para cuándo.

## Paso 0: sin texto no hay acta

La mayoría de los intentos que salen mal no fallan en el prompt: fallan antes, porque no hay texto de partida o está incompleto. Antes de abrir el chat, comprueba que existe una transcripción.

<table>
  <thead>
    <tr><th>Fuente</th><th>Qué te da</th><th>Requisitos que suelen bloquear</th><th>Dónde queda</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Mensajes de voz de WhatsApp</strong></td><td>El texto del audio dentro del propio chat</td><td>Hay que activarlo en Ajustes → Chats; un solo idioma a la vez; en Android solo inglés, portugués, español y ruso; en iPhone hace falta iOS 16 o posterior y Siri activado</td><td>En el teléfono: la transcripción se genera en el dispositivo</td></tr>
    <tr><td><strong>Google Meet</strong></td><td>Transcripción de la reunión, con lista de asistentes</td><td>Ediciones Business Standard, Business Plus, Enterprise Standard, Enterprise Plus y Education Plus; alguien tiene que iniciarla, no es automática; funciona en computadora, laptop o Android, no en la app de iPhone</td><td>Carpeta «Google Meet» del Drive de quien organiza la reunión</td></tr>
    <tr><td><strong>Teams o Zoom</strong></td><td>Transcripción de la reunión</td><td>Depende del plan y de lo que haya activado el administrador de tu organización</td><td>En la nube de la plataforma, con permisos del organizador</td></tr>
    <tr><td><strong>Grabadora del teléfono + app de transcripción</strong></td><td>Archivo de audio y texto</td><td>Casi siempre tiene límite gratuito, coste o registro; el audio sale de tu dispositivo</td><td>Depende de la app: revisa dónde se guarda y quién lo ve</td></tr>
  </tbody>
</table>

Cuatro detalles que ahorran prueba y error:

- **En WhatsApp, la transcripción la genera el dispositivo de quien recibe el audio.** Según la ayuda oficial, el texto se crea en tu teléfono, el mensaje de voz sigue cifrado de extremo a extremo y quien envía el mensaje no ve la transcripción. También funciona en chats de grupo.
- **La lista de idiomas del iPhone es más larga que la de Android.** Con iOS 16 o posterior son doce idiomas y con iOS 17 o posterior son veinte; el español está en todas las listas. En Android, si el audio llega en italiano o en alemán, no habrá texto aunque tengas el español configurado.
- **Desactivar las transcripciones borra el idioma elegido.** Si las apagas y las vuelves a encender, tienes que seleccionar el idioma otra vez en Ajustes → Chats → Idioma de la transcripción.
- **En Meet, la transcripción solo recoge lo que se dice en voz alta.** Los mensajes del chat no entran; para eso hay que grabar la videollamada. No se puede pausar, se detiene sola cuando todos salen y genera un archivo nuevo cada vez que la inicias.

Un hábito que mejora el resultado más que cualquier prompt: al empezar, pide que cada uno diga su nombre la primera vez que habla y que las decisiones se digan en voz alta («quedamos en que…»).

![Audio de una nota de voz y de una videollamada convertidos en un documento con líneas de acta.](/images/post-acta-reunion-fuentes.jpg)

## Paso 1: qué tiene que tener el acta

Un acta que se pueda usar después tiene seis bloques y ninguno sobra:

1. **Datos:** nombre de la reunión, fecha, hora de inicio y fin, y quién la redacta.
2. **Asistentes:** quién estuvo y quién faltó con aviso.
3. **Puntos tratados:** dos o tres líneas por tema, sin transcripción literal.
4. **Acuerdos:** solo lo que se decidió, con la frase que lo respalda en la transcripción.
5. **Tareas:** en tabla, con qué, quién y para cuándo. Una tarea entra solo si alguien la aceptó.
6. **Pendientes y próxima reunión:** lo que quedó en el aire y cuándo se retoma.

El bloque que se estropea siempre es el cuarto: la IA tiende a convertir propuestas en acuerdos porque suena mejor, y en una reunión hay mucha diferencia entre las dos cosas:

<table>
  <thead>
    <tr><th>Lo que se dijo</th><th>Cómo va en el acta</th><th>Por qué</th></tr>
  </thead>
  <tbody>
    <tr><td>«Podríamos probar el proveedor nuevo»</td><td>Pendiente de decidir: ¿se prueba el proveedor nuevo? Sin responsable asignado</td><td>Es una propuesta, no un acuerdo</td></tr>
    <tr><td>«De acuerdo, lo hacemos así»</td><td>Acuerdo: se usará el proveedor nuevo para el pedido de enero</td><td>Alguien lo aceptó en voz alta</td></tr>
    <tr><td>«Marta, ¿lo ves tú?» — «Sí, para el viernes»</td><td>Tarea: revisar condiciones del proveedor — Marta — viernes 19</td><td>Hay responsable y fecha dichos por la persona</td></tr>
    <tr><td>«Eso lo miramos»</td><td>Pendiente, sin fecha</td><td>No hay compromiso verificable</td></tr>
    <tr><td>«Habría que avisar a compras»</td><td>Pendiente: avisar a compras (¿quién?)</td><td>Nadie se ofreció a hacerlo</td></tr>
  </tbody>
</table>

## Paso 2: el prompt que separa acuerdos de propuestas

Este es el prompt completo. Funciona en ChatGPT, Gemini, Claude o Copilot; cambia lo que está entre corchetes y pega la transcripción al final.

```
Eres quien redacta el acta de una reunión de trabajo. Te paso la transcripción al final.
No eres un asistente creativo: no interpretas, no completas y no propones.

Datos de la reunión
- Reunión: [NOMBRE O MOTIVO]
- Fecha y duración: [FECHA], [HORA INICIO - HORA FIN]
- Asistentes, escritos correctamente: [NOMBRES Y CARGOS]
- Ausentes con aviso: [NOMBRES o "ninguno"]
- Redacta: [TU NOMBRE]

Redacta el acta con esta estructura y nada más:
1. Datos y asistentes.
2. Puntos tratados: máximo tres frases por punto, sin «X dijo» ni citas literales.
3. Acuerdos: solo lo que se decidió de forma explícita.
4. Tareas: tabla con columnas qué | quién | para cuándo.
5. Pendientes: qué quedó sin decidir y, si se dijo, cuándo se retoma.
6. Tabla de respaldo: cada acuerdo y cada tarea, con la frase de la transcripción
   que lo sostiene, copiada tal cual y sin corregirla.

Reglas:
- No inventes nombres, fechas, cifras ni responsables. Si falta el responsable,
  escribe [SIN RESPONSABLE]; si falta la fecha, [SIN FECHA].
- Si no está claro si algo se aprobó, no lo pongas como acuerdo: va en Pendientes
  con la marca [REVISAR: ¿se aprobó?].
- Si un nombre, una cifra o una palabra no se entiende, escribe [REVISAR: lo que dudas]
  en el punto donde aparece.
- Copia importes, fechas y cifras exactamente como aparecen. No redondees, no calcules,
  no conviertas unidades.
- Separa lo que una persona propuso de lo que el grupo aceptó.
- Si dos personas se contradicen sobre un dato, no elijas: escribe las dos versiones
  en Pendientes con [REVISAR].
- Deja fuera bromas, conversaciones paralelas y cualquier cosa que alguien pidió
  que no constara. No añadas recomendaciones, conclusiones ni opiniones tuyas.
- Al final, fuera del acta, devuelve una lista con todas las marcas [REVISAR] en el
  orden en que aparecen.

Transcripción:
[PEGA AQUÍ]
```

El bloque 5 es el que cambia el resultado: la tabla de respaldo obliga al modelo a enseñar la frase de la que saca cada acuerdo. Si un acuerdo no tiene frase, no existía; si la frase dice «podríamos», no era un acuerdo. Verificar cinco filas es mucho más rápido que releer cuarenta minutos de transcripción.

Para reuniones de más de una hora, hazlo en dos pasadas: primero pide solo acuerdos y tareas con su frase de respaldo, corrige lo que esté mal y después pide el acta completa con esa lista validada delante. Sale mejor que pedir todo de golpe, porque el modelo deja de tener que elegir entre resumir y ser exacto.

Una advertencia antes de pegar: una transcripción contiene voces, nombres y a veces datos de clientes. Úsala en la herramienta que tu empresa tenga aprobada para ese contenido y revisa la privacidad de tu cuenta: según el plan, lo pegado puede usarse para entrenar el modelo salvo que lo desactives. En una cuenta personal gratuita no pegues transcripciones con datos de clientes.

## Paso 3: seis comprobaciones antes de enviar

El acta se firma con tu nombre, así que la revisión no es opcional. Estas seis, en orden:

- **Nombres y cargos.** La transcripción falla con apellidos y con nombres de empresa. Corrige la cabecera a mano antes de leer el resto.
- **Acuerdos con respaldo.** Cada línea de la tabla de respaldo debe existir en la transcripción. Si no la encuentras, el acuerdo baja a Pendientes.
- **Tareas completas.** Cada tarea necesita quién y para cuándo, y esa persona tiene que haberlo aceptado. Si el responsable lo puso la IA «por lógica», quítalo.
- **Cifras y fechas.** Búscalas una a una en el texto. Un importe redondeado o una fecha relativa convertida en absoluta es el error que más caro sale.
- **Marcas resueltas.** Ningún [REVISAR] puede llegar al documento final. Si no sabes resolverlo, pregunta a quien lo dijo antes de enviar.
- **Lo que no debe constar.** Fuera datos personales que no hacen falta, comentarios fuera de lugar y todo lo que alguien pidió dejar por escrito que no apareciera.

Presupuesto realista para una reunión de 45 minutos:

![Revisar el acta con lupa y una lista con casillas marcadas y una marca de aviso en coral.](/images/post-acta-reunion-verificar.jpg)

<table>
  <thead>
    <tr><th>Paso</th><th>Tiempo</th><th>Qué haces</th></tr>
  </thead>
  <tbody>
    <tr><td>Preparar</td><td>2 min</td><td>Cabecera con nombres correctos, fecha y asistentes</td></tr>
    <tr><td>Generar</td><td>3 min</td><td>Pegar la transcripción y el prompt</td></tr>
    <tr><td>Verificar</td><td>10 min</td><td>Tabla de respaldo, tareas, cifras y marcas</td></tr>
    <tr><td>Enviar y registrar</td><td>5 min</td><td>Correo con el acta y tareas copiadas al sistema donde las vais a seguir</td></tr>
  </tbody>
</table>

Veinte minutos frente a los cuarenta o cincuenta que cuesta escribirlo desde cero. La ganancia no está en redactar más rápido, sino en dedicar el tiempo a comprobar en lugar de a transcribir.

## Paso 4: cerrar el ciclo

Un acta sin seguimiento es un documento que nadie abre. Después de enviarla, copia las tareas al sitio donde el equipo mira las cosas: una base de Notion, una hoja compartida o la herramienta de proyectos que ya uséis.

Si trabajas en Notion, [un CRM en Notion para autónomos](/posts/notion-crm-para-autonomos/) explica cómo montar la base de contactos y seguimiento, y [automatizaciones en Notion](/posts/automatizaciones-en-notion/) cubre qué automatizaciones merecen la pena para avisar de tareas vencidas. Para el correo con el que envías el acta, en [correos de trabajo con ChatGPT](/posts/correos-de-trabajo-con-chatgpt/) hay plantillas que evitan el tono de robot.

Dos costumbres que marcan la diferencia:

- **Envía el acta el mismo día,** mientras todos recuerdan la reunión. Un acta que llega el lunes sobre una reunión del martes anterior nadie la corrige.
- **Empieza la siguiente reunión por los pendientes del acta anterior.** Es el único control real de que el acta sirve para algo.

## Cuándo no usar IA para el acta

Hay reuniones en las que el acta no es un resumen: es un documento con efectos. En esos casos la IA puede preparar el borrador, pero no decide ni sustituye el procedimiento que tenga tu organización.

- **Actas con valor formal** —juntas de socios, órganos de gobierno, comités con reglamento— que exigen aprobación, firma o un formato concreto. El borrador ahorra tiempo; la validez la da el procedimiento, no el texto.
- **Temas laborales sensibles:** sanciones, despidos, investigaciones internas, conflictos entre personas. Aquí una frase mal atribuida tiene consecuencias que no se arreglan con una corrección.
- **Datos personales o de salud de terceros** que no hacen falta para el acuerdo. Si no los necesitas, no los pegues; si los necesitas, usa la herramienta aprobada por tu empresa.
- **Reuniones donde lo importante es el vínculo,** no el registro: una conversación difícil con un cliente no se arregla con un acta perfecta.
- **Grabaciones sin avisar.** Grabar y transcribir una reunión tiene requisitos legales y de política interna que cambian según el país y el sector. Informa a los participantes y consulta la normativa aplicable antes, no después.

## Errores que se repiten

- **Convertir una propuesta en acuerdo.** El error más frecuente y el más caro: alguien lee «se decidió cambiar de proveedor» y actúa en consecuencia.
- **Aceptar nombres inventados.** Cuando el audio es malo, el modelo escribe un nombre plausible. Compara siempre la lista de asistentes con la real.
- **Escribir tres páginas.** Un acta de tres páginas no se lee; una con acuerdos y tareas se usa.
- **No pedir confirmación a los responsables.** Manda el acta con las tareas y pide un «confirmo» explícito a cada persona implicada; es la única forma de que la fecha sea real.
- **Pegar la transcripción en la cuenta personal.** Datos de clientes en un chat gratuito es un problema de privacidad, no de productividad.

## Preguntas frecuentes

### ¿Puedo hacer el acta con una nota de voz de WhatsApp?

Sí, si tienes activadas las transcripciones de mensajes de voz. Mantén pulsado el audio, toca Transcribir y copia el texto. Límites a tener en cuenta: solo se transcribe un idioma a la vez, en Android solo hay cuatro idiomas disponibles y en iPhone hace falta iOS 16 o posterior con Siri activado. Las notas de voz muy largas o con ruido salen incompletas, así que revisa antes de pasarlas al modelo.

### ¿Cuánto se tarda de verdad?

Entre quince y veinte minutos para una reunión de 45. Si la transcripción es mala, la verificación se lleva el doble, y sale más rápido pedir una segunda grabación que pelearse con el texto.

### ¿Un acta generada por IA vale como documento oficial?

Depende de tu organización y del tipo de reunión. La IA produce un borrador; la validez la dan la aprobación, la firma y el procedimiento que tengáis definido. Para actas con efectos formales, trátala como una ayuda de redacción que pasa después por el circuito normal.

### ¿Qué hago si la transcripción tiene los nombres mal?

Corrígelos en la cabecera antes de pedir el acta y pásale al modelo la lista correcta de asistentes con sus cargos. Si un nombre aparece mal dentro de una cita de la tabla de respaldo, déjalo tal cual y corrígelo solo en el cuerpo del acta: así sabes que la cita es literal.

### ¿Necesito pagar una herramienta específica?

No. Con la transcripción de Meet o WhatsApp y un asistente que uses a diario tienes el circuito completo. Las apps dedicadas añaden grabación automática, separación por hablante y envío del acta, y cobran por ello: solo tienen sentido si haces varias reuniones al día y tu empresa lo autoriza.

## Para cerrar

La IA no escribe el acta por ti: escribe el borrador que nunca tienes ganas de empezar, para que dediques el tiempo a lo que sí importa —que cada acuerdo sea un acuerdo y que cada tarea tenga un nombre y una fecha—.

Si quieres aplicar el mismo criterio a otros documentos que repites cada semana, en [proyectos de ChatGPT](/posts/proyectos-de-chatgpt-para-que-sirven/) tienes cómo guardar este prompt y las plantillas como contexto fijo, para no volver a pegarlos cada vez. Y cuando el material no son notas de una reunión sino decenas de páginas que hay que citar, [Gemini Notebook y sus límites reales](/posts/gemini-notebook-limites/) es la otra pieza del flujo. Si esas notas de reunión tienen que acabar en diapositivas, [ChatGPT en PowerPoint](/posts/chatgpt-en-powerpoint/) explica cómo usar el complemento oficial para pasar de notas a una presentación editable.

*Última verificación: diciembre de 2026. Fuentes consultadas: centro de ayuda de WhatsApp (transcripciones de mensajes de voz, versión Android y iPhone) y ayuda de Google Meet (transcripciones y ediciones compatibles).*
