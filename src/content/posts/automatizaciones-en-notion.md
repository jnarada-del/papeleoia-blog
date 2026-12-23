---
title: "Automatizaciones en Notion: 5 que ahorran trabajo real (y 3 que no)"
description: "Las automatizaciones de Notion que sí quitan trabajo: cinco recetas con activador y acción, las tres que solo añaden ruido y cómo medir si funcionan."
pubDate: 2026-12-11
category: "Notion y Productividad"
tags:
  - notion
  - automatizaciones
  - productividad
  - flujos
  - pymes
heroImage: "/images/hero-automatizaciones-notion.jpg"
draft: false
---

Son las seis de la tarde del viernes y sigues haciendo lo mismo que el viernes pasado: mover tarjetas de estado, avisar por el chat de que una tarea llegó a revisión, apuntar a mano la fecha en que se cerró algo. Notion puede hacer tres de esas cosas sin que las toques. Otras tres conviene que sigan siendo manuales, y esa parte casi nunca se escribe.

Esta guía separa las dos: cinco automatizaciones que quitan trabajo de verdad, cómo se montan con los nombres que ves en pantalla, tres usos que solo añaden ruido y una lista de por qué una automatización no se dispara.

*Última verificación: diciembre de 2026. Notion cambia su interfaz y sus planes con frecuencia; si un botón no aparece donde dice esta guía, revisa la página oficial antes de asumir que algo está roto.*

## Qué puede automatizar Notion hoy (y qué no)

Una automatización de base de datos es una regla: cuando ocurre un cambio, se ejecuta una acción. En Notion se abre con el rayo (⚡) que aparece arriba de cualquier base de datos, y todo el vocabulario disponible cabe en dos listas.

<table>
  <thead>
    <tr><th>Pieza</th><th>Opciones (diciembre de 2026)</th></tr>
  </thead>
  <tbody>
    <tr><td>Activadores</td><td><code>Página agregada</code>, <code>Propiedad editada</code>, <code>Cada {frecuencia}</code></td></tr>
    <tr><td>Acciones</td><td><code>Editar propiedad</code>, <code>Agregar página a</code>, <code>Editar páginas en</code>, <code>Enviar notificación a</code>, <code>Enviar correo electrónico a</code>, <code>Enviar webhook</code>, <code>Enviar notificación de Slack a</code>, <code>Definir variables</code></td></tr>
    <tr><td>Combinaciones</td><td>Una regla puede tener varios activadores (todos o cualquiera de ellos) y varias acciones</td></tr>
    <tr><td>Alcance</td><td>Toda la base de datos o solo una vista concreta</td></tr>
  </tbody>
</table>

Con esas fichas se montan las cinco recetas de abajo. Pero antes de diseñar nada, mira tu plan:

<table>
  <thead>
    <tr><th>Plan</th><th>Qué puedes crear</th><th>Correo de Gmail y webhook</th><th>Slack</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratuito</td><td>Solo automatizaciones de notificación a Slack. Puedes ejecutar las que vienen dentro de una plantilla, pero no editarlas</td><td>No</td><td>Sí, según la página de automatizaciones</td></tr>
    <tr><td>Plus, Business y Enterprise</td><td>Automatizaciones propias, con varios activadores y varias acciones</td><td>Sí</td><td>Sí</td></tr>
  </tbody>
</table>

Hay una contradicción en la propia documentación de Notion que conviene conocer: la página de automatizaciones dice que el plan gratuito puede crear notificaciones de Slack, mientras que la de acciones reserva `Enviar notificación de Slack a` a los planes Plus, Business y Enterprise. Si trabajas en el plan gratuito, compruébalo en tu espacio antes de montar el flujo. Los botones, en cambio, están disponibles en todos los planes, aunque algunas de sus acciones (correo y webhook) sean de pago.

## Antes de la primera: cinco pasos

1. Abre la base de datos y haz clic en ⚡ → `Nueva automatización`.
2. Ponle nombre con verbo y objeto: `Avisar lead nuevo`, no `Automatización 1`.
3. `Nuevo activador` y elige el tipo. Si añades varios, decide si la regla corre `Cuando uno de los activadores se realiza` o `Cuando todos se realizan`.
4. `Nueva acción` y elige la acción. Puedes añadir más acciones a la misma regla.
5. Decide el alcance (toda la base o una vista) y guarda con `Crear`.

![Una tarjeta entra en la base y una ruta la lleva hasta el aviso y el correo: así se lee un activador con sus acciones.](/images/post-automatizaciones-notion-flujo.jpg)

Un detalle que ahorra una tarde de depuración: si encadenas dos activadores de tipo `fue editado` que deben cumplirse los dos, tienen que ocurrir dentro de una ventana de unos tres segundos. Si no, la regla no se dispara. Es más fiable crear una automatización por activador o usar un activador más específico, como `está configurado para` o `contiene`.

## Las cinco que ahorran trabajo real

### 1. Avisar en el momento en que entra un contacto

El caso: un formulario o una importación deja un contacto en la base y nadie lo ve hasta el lunes.

- Activador: `Página agregada`.
- Acción: `Enviar notificación a`, eligiendo la propiedad de persona `Responsable` (o `Creador de la página`), con un mensaje corto: «Nuevo contacto: @página».
- Variante para quien trabaja solo: cambia la acción por `Editar propiedad` y pon `Estado` en `Nuevo`. La base te marca lo que no has mirado.

Cuándo no vale: si ya recibes veinte avisos al día, este será uno más y lo ignorarás igual. En ese caso agrupa: una vista `Sin revisar` y cinco minutos de revisión diaria.

### 2. Asignar la tarea cuando cambia el estado

El caso: alguien mueve una tarea a `En revisión` y la persona que debe revisarla no se entera.

- Activador: `Propiedad editada` → propiedad `Estado` → `está configurado para` `En revisión`.
- Acciones: `Editar propiedad` → `Responsable` → la persona que revisa; y `Enviar notificación a` esa misma persona.

Funciona porque la regla se dispara con el cambio de estado, no con un «por favor revisa» escrito en un chat que se pierde. Y como el activador admite una vista, puedes limitarlo a las tareas de cliente para que no se dispare en lo interno.

### 3. La revisión semanal que se crea sola

El caso: la reunión de los lunes existe, pero la página donde se apunta se crea a mano o no se crea.

- Activador: `Cada {frecuencia}` → semanal, lunes, 08:00, con tu zona horaria.
- Acción: `Agregar página a` → base `Revisiones`, con propiedades ya rellenas (`Fecha`, `Estado` = `Pendiente`).

Dos límites del activador recurrente que conviene saber de antemano: no funciona con la acción `Editar propiedad` y no se puede combinar con otro tipo de activador. Por eso esta receta crea una página en lugar de cambiar el estado de las que ya existen.

### 4. Cerrar las subtareas cuando se completa la principal

El caso: terminas un proyecto y quedan siete subtareas en `En curso` que nadie va a cerrar.

- Activador: `Propiedad editada` → `Estado` → `Completado`.
- Acción 1: `Definir variables` con la fórmula `Trigger page.Sub-item` (escribes `Trigger page.` y eliges la propiedad de relación que apunta a las subtareas).
- Acción 2: `Editar páginas en` → base: `Variable 1` → `Estado` = `Completado`.

Las menciones y las fórmulas se pueden usar en las acciones, pero no en los activadores. Y si la relación está vacía en alguna página, la fórmula puede fallar: limita la automatización a una vista filtrada donde `Sub-item` no esté vacío.

### 5. Recordarte una factura vencida por correo

El caso: llevas las facturas en Notion con su estado, y el recordatorio depende de que te acuerdes de mirar.

- Activador: `Propiedad editada` → `Estado` → `está configurado para` `Vencida`.
- Acción: `Enviar correo electrónico a` → tu propia dirección de Gmail. En el asunto puedes usar `@` para incluir al cliente y `∑` si quieres una fórmula con el importe o los días de retraso.

Tres condiciones: necesitas una cuenta de Gmail vinculada, el correo puede tardar hasta dos minutos y solo la persona que vinculó su Gmail puede editar esa automatización (los demás pueden usarla). Además se aplican los límites de envío de Gmail.

Y una línea roja: usa esta acción para avisarte a ti o a tu equipo, no para escribir al cliente. Un correo automático que sale con el nombre equivocado no se puede recuperar; es la misma razón por la que [el sistema mínimo para negocios pequeños](/posts/notion-para-pequenos-negocios/) deja la conversación con el cliente fuera de la automatización.

<table>
  <thead>
    <tr><th>#</th><th>Automatización</th><th>Activador</th><th>Trabajo que quita</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Avisar de un contacto nuevo</td><td><code>Página agregada</code></td><td>Mensajes sin responder durante días</td></tr>
    <tr><td>2</td><td>Asignar y avisar al cambiar de estado</td><td><code>Propiedad editada</code></td><td>Perseguir a mano quién revisa qué</td></tr>
    <tr><td>3</td><td>Crear la página de revisión semanal</td><td><code>Cada semana</code></td><td>Diez minutos de copiar y pegar cada lunes</td></tr>
    <tr><td>4</td><td>Cerrar subtareas en cascada</td><td><code>Propiedad editada</code></td><td>Cerrar a mano siete tareas por proyecto</td></tr>
    <tr><td>5</td><td>Aviso de factura vencida</td><td><code>Propiedad editada</code></td><td>Revisar la lista de cobros cada mañana</td></tr>
  </tbody>
</table>

## Las tres que no valen la pena

### 1. «Mover» tarjetas o archivar tareas terminadas

No existe una acción para mover una tarjeta: lo que se automatiza es escribir una propiedad, y eso ya lo hacen las vistas. Si agrupas por `Estado` y filtras `Estado ≠ Completado`, la tarea desaparece del tablero en cuanto cambias el estado, sin ninguna regla de por medio. Añadir una automatización que copie ese cambio en otra propiedad crea dos fuentes de verdad: el día que alguien edite la vista o la propiedad, la automatización seguirá escribiendo el valor viejo. Automatiza datos, no presentación.

### 2. Encadenar una automatización con otra

Notion no permite que una automatización active otra: una página creada por una automatización no dispara la regla que escucha `Página agregada`, y una plantilla recurrente tampoco. Solo las acciones de botón disparan automatizaciones, porque hay una persona detrás del clic. Si tu proceso necesita tres pasos encadenados, no lo fuerces con botones intermedios: o lo resuelves con `Enviar webhook` hacia Make o Zapier, o lo reduces a una sola regla.

### 3. Automatizar el correo al cliente y el ciclo de facturación

Es tentador: estado `Enviado` → correo al cliente con la factura adjunta. Los problemas son concretos: la acción envía desde tu Gmail sin registro de entrega ni de rebotes, los límites de Gmail se aplican a tu cuenta, no hay forma de deshacer un envío y la facturación tiene requisitos legales por país que un correo automático no cumple. Notion puede avisarte de que toca facturar; emitir y enviar la factura es trabajo de un programa de facturación.

## Por qué no se dispara: cinco causas

1. La página ya no cumple el filtro de la vista donde corre la automatización. Solo se ejecuta si sigue coincidiendo en el momento del activador.
2. Dos activadores `fue editado` que no caen dentro de la ventana de tres segundos.
3. La página tiene acceso restringido (privada o compartida): las automatizaciones no actúan sobre ellas.
4. La base de datos está bloqueada.
5. La automatización está pausada. Si falla un webhook, se rompe la conexión con Gmail o falta una propiedad, Notion la pausa y avisa; hay que volver a activarla a mano en `•••` → `Automatizaciones`.

Y una sexta que no es un error: los invitados no pueden crear automatizaciones, aunque tengan acceso completo a la base.

## Cómo saber si de verdad ahorra trabajo

![Tres reglas activas y una pausada en el mismo panel: revisar las pausadas es parte del mantenimiento semanal.](/images/post-automatizaciones-notion-panel.jpg)

Una automatización no se mide por lo ingeniosa que es, sino por los minutos que quita. Prueba de dos semanas:

- Nombre con verbo y objeto: `Avisar lead nuevo`, no `Automatización 3`.
- Una automatización por base de datos al empezar. Cinco reglas a la vez no se depuran.
- Apunta cuántas veces se disparó y cuántos minutos te habría costado hacerlo a mano.
- Revisa cada viernes si alguna está pausada: una automatización pausada es peor que ninguna, porque crees que el aviso existe.
- Decide: mantener, corregir o borrar. Borrar también es un resultado válido.

La cuenta es simple: (minutos por tarea × veces al mes) − (minutos de mantenimiento al mes). Si el resultado es menor que diez minutos, bórrala: cada regla es una cosa más que revisar cuando algo falla.

## Cuándo pasar a Make o Zapier

Las automatizaciones de Notion alcanzan cuando los datos viven en Notion y la acción también ocurre en Notion. Dejan de alcanzar en estos casos:

<table>
  <thead>
    <tr><th>Situación</th><th>Automatización de Notion</th><th>Make o Zapier</th></tr>
  </thead>
  <tbody>
    <tr><td>Varias apps en el mismo flujo (formulario, correo, hoja de cálculo, CRM)</td><td>Solo mediante webhook</td><td>Sí</td></tr>
    <tr><td>Condiciones ramificadas, bucles o reintentos</td><td>No</td><td>Sí</td></tr>
    <tr><td>Más de cinco webhooks en una misma automatización</td><td>No (máximo cinco)</td><td>Sin ese tope</td></tr>
    <tr><td>Historial de ejecuciones para depurar</td><td>No hay registro de ejecuciones</td><td>Sí</td></tr>
    <tr><td>Todo ocurre dentro de Notion</td><td>Sí, y se monta más rápido</td><td>Requiere conectar la API</td></tr>
  </tbody>
</table>

El puente natural es `Enviar webhook`: un POST a la URL de tu escenario en Make con las propiedades de la página. Dos límites antes de confiar en él: solo admite POST y el contenido del envío no se puede previsualizar. Para probarlo, apunta el webhook a un servicio de inspección antes de conectarlo al flujo real.

## Preguntas frecuentes

**¿Necesito un plan de pago para automatizar Notion?**
Para automatizaciones propias de base de datos, sí. En el plan gratuito puedes ejecutar las que vienen dentro de una plantilla, pero no editarlas. Y si solo quieres que una tarea desaparezca del tablero al completarse, no necesitas automatización: necesitas una vista filtrada.

**¿Puedo automatizar algo cuando una fórmula cambia de valor?**
Los activadores son `Página agregada`, `Propiedad editada` y `Cada {frecuencia}`; el recálculo de una fórmula no equivale a una edición de una persona. Para un contador de días vencidos, el camino nativo es el activador recurrente que revisa y avisa, más una vista filtrada con el contador. Si la regla necesita el valor exacto del día, conéctalo por webhook a Make o Zapier.

**¿Cuántas automatizaciones puedo tener?**
La ayuda de Notion no fija un cupo mensual de ejecuciones. Los límites que sí están escritos son de forma: cinco webhooks por automatización, notificaciones a un máximo de 20 personas (o a una propiedad de persona) y acciones de correo sujetas a los límites de Gmail. Si tu flujo va a correr cientos de veces al día, pruébalo una semana antes de depender de él.

**¿Qué pasa si la persona que creó la automatización deja el equipo?**
Las automatizaciones de Slack solo las puede editar quien las creó, y las de correo solo quien vinculó su Gmail. Si esa persona sale del espacio, la automatización sigue funcionando pero nadie del equipo puede corregirla. Documenta el flujo en la misma página o vuelve a crearla con una cuenta de equipo.

**¿Se puede montar desde el celular?**
Se puede revisar y pausar, pero configurar varias acciones en pantalla pequeña es incómodo. Monta la estructura en la computadora y usa el celular para los avisos.

## Empieza por una

Si tienes que elegir una, elige la primera: el aviso de que entró un contacto. Es la que quita el trabajo más caro —el mensaje que se queda sin respuesta— y se monta en tres minutos.

Después deja pasar una semana antes de añadir la segunda. Una automatización que se entiende se mantiene; cinco copiadas de una plantilla se abandonan, y con ellas la confianza en que el sistema avisa. Si tu base todavía no tiene la forma mínima de clientes, proyectos y tareas, empieza por la guía de [un sistema de Notion para negocios pequeños](/posts/notion-para-pequenos-negocios/). Si lo que quieres automatizar es el seguimiento comercial, [un CRM en Notion para autónomos](/posts/notion-crm-para-autonomos/) trae las tres bases y la fórmula de días sin contacto. Y si el aviso que quieres automatizar termina en un correo, los [seis prompts para correos de trabajo](/posts/correos-de-trabajo-con-chatgpt/) sirven para escribir el texto que después revisas tú. Cuando las tareas que registras nacen de una reunión, [acta de reunión con IA](/posts/acta-de-reunion-con-ia/) explica cómo pasarlas del audio a la base sin inventar responsables ni fechas. Y ten en cuenta el plan: las automatizaciones de base de datos no entran en el plan gratuito, donde solo funcionan los botones; los detalles están en [Notion gratis vs de pago](/posts/notion-gratis-vs-pago/). Si además quieres usar la IA integrada, [Notion AI gratis](/posts/notion-ai-gratis/) explica qué se puede probar sin pagar y cómo funcionan los créditos Standard y Select. Y cuando la regla fija no alcanza porque hay que interpretar instrucciones y leer varias fuentes, [agentes de Notion](/posts/agentes-de-notion/) explica cuándo conviene un Agente personalizado y cuánto gasta.
