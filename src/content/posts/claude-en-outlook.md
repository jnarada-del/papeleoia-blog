---
title: "Claude en Outlook: cómo instalarlo, planes, límites y versiones (2027)"
description: "Claude en Outlook es el complemento oficial de Anthropic: cómo instalarlo, versiones compatibles, consentimiento de Graph y límites (enero de 2027)."
pubDate: 2027-01-02
category: "Herramientas IA"
tags:
  - claude
  - outlook
  - complemento
  - ia
  - correo
  - verificación
heroImage: "/images/hero-claude-outlook.jpg"
draft: false
---

Buscas a Claude dentro de Outlook y no aparece el botón. La respuesta corta: funciona con el complemento oficial **Claude for Outlook**, que se instala desde Microsoft AppSource, pide un plan de pago de Claude y un buzón en Exchange Online.

El 16 de diciembre de 2026 Anthropic volvió a anunciarlo como disponible de forma general en todos los planes de pago, con comentarios sobre el estilo de los borradores y reuniones recurrentes. Además, varias páginas oficiales de Anthropic y de Microsoft no coinciden en planes, versiones ni fechas.

*Última verificación: 2 de enero de 2027, con la documentación oficial de Claude para Outlook, la página de precios, la página de producto en español, el registro de cambios y la ficha de certificación de Microsoft consultadas ese día.*

## Respuesta rápida: ¿qué es Claude en Outlook y cómo se usa?

Es un complemento de Anthropic que abre un panel lateral dentro de Outlook (web, Windows con Microsoft 365 —nuevo y clásico— y Mac). Lee el correo o la reunión abiertos con Office.js y, con el consentimiento de Microsoft Graph, también busca, clasifica y ordena tu buzón. Nunca envía correos ni invitaciones: cada borrador cae sin enviar en la ventana de redacción y el clic en Enviar es tuyo.

Cinco cosas que suenan parecido:

<table>
  <thead>
    <tr><th>Nombre</th><th>Quién lo hace</th><th>Dónde vive</th><th>Qué necesitas</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Claude for Outlook</strong></td><td>Anthropic</td><td>Panel dentro de Outlook (web, Windows con Microsoft 365 y Mac)</td><td>Plan de pago de Claude y buzón en Exchange Online; consentimiento de Microsoft Graph para las funciones de buzón</td></tr>
    <tr><td><strong>Conector de Microsoft 365</strong></td><td>Anthropic</td><td>Chat de Claude (web, escritorio y celular)</td><td>Cuenta personal en cualquier plan o cuenta de trabajo o centro educativo con consentimiento de un administrador de Microsoft Entra; con las herramientas de escritura activas sí puede redactar y enviar</td></tr>
    <tr><td><strong>Claude for Excel, PowerPoint y Word</strong></td><td>Anthropic</td><td>Panel dentro de cada app de Office</td><td>Plan de pago y el complemento de cada app; comparte contexto con Outlook si el interruptor de trabajo entre archivos está activado</td></tr>
    <tr><td><strong>Claude for Outlook con plataforma de terceros</strong></td><td>Anthropic y tu nube</td><td>El mismo panel, sin cuentas de Claude</td><td>Amazon Bedrock, Google Cloud Vertex AI, Microsoft Foundry o una pasarela; en Outlook, solo Claude Opus 4.7 o posterior y Sonnet 5 o posterior</td></tr>
    <tr><td><strong>Copilot en Outlook</strong></td><td>Microsoft</td><td>Integrado en Outlook</td><td>Licencia o plan de Microsoft 365 con Copilot</td></tr>
  </tbody>
</table>

## ¿Claude en Outlook es gratis? Qué planes lo incluyen

No. Se instala sin coste y no tiene precio propio, pero se inicia sesión con una cuenta de Claude de pago y gasta los mismos límites de tu cuenta.

<table>
  <thead>
    <tr><th>Plan de Claude</th><th>Precio de referencia (ene. 2027)</th><th>¿Incluye Claude for Outlook?</th><th>Qué esperar</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis</td><td>0 US$</td><td>No</td><td>La tabla comparativa lo marca «No». Puedes instalar el complemento, pero el inicio de sesión no termina: la página te muestra qué planes lo incluyen y te lleva a mejorar el plan; el panel sigue mostrando el código hasta que caduca</td></tr>
    <tr><td>Pro</td><td>20 US$/mes; 17 US$/mes con pago anual (200 US$ por adelantado)</td><td>Sí</td><td>Acceso al complemento; mismos límites de uso que tu plan</td></tr>
    <tr><td>Max</td><td>100 US$/mes</td><td>Sí</td><td>5 veces el uso de Pro; el mismo complemento</td></tr>
    <tr><td>Ultra</td><td>200 US$/mes</td><td>Sí (la tabla comparativa lo marca; la ayuda del complemento no lo nombra)</td><td>10 veces el uso semanal de Pro; sin límite de 5 horas en cuentas verificadas</td></tr>
    <tr><td>Team</td><td>Asiento estándar 20 US$/asiento/mes anual (25 mensual); Premium 100 US$/anual (125 mensual)</td><td>Sí</td><td>Administración central; el trabajo entre apps viene desactivado por defecto</td></tr>
    <tr><td>Enterprise</td><td>20 US$/asiento/mes + uso a tarifas de API, mínimo 20 asientos</td><td>Sí</td><td>Compliance API, OpenTelemetry, claves gestionadas y etiquetas de Purview</td></tr>
    <tr><td>Plataforma de terceros</td><td>Sin cuenta de Claude; factura tu proveedor</td><td>Sí</td><td>Se usa sin cuentas de Claude; en Outlook, solo con Opus 4.7 o posterior y Sonnet 5 o posterior</td></tr>
  </tbody>
</table>

La ayuda nombra «Pro, Max, Team y Enterprise», la tabla de precios marca Ultra como «Sí» y la página de producto en español dice «todos los planes de pago». Si tienes Gratis y también perteneces a una organización Team o Enterprise, elige «Try a different account» al iniciar sesión.

## ¿En qué versiones de Outlook funciona (y en cuáles no)?

La ayuda lo dice en su primera sección: corre en Outlook para la web, en Outlook para Windows (nuevo y clásico, con suscripción a Microsoft 365) y en Outlook para Mac (con suscripción a Microsoft 365), siempre con el buzón en Exchange Online.

<table>
  <thead>
    <tr><th>Cliente de Outlook</th><th>¿Funciona?</th><th>Requisito o límite</th></tr>
  </thead>
  <tbody>
    <tr><td>Outlook en la web</td><td>Sí</td><td>Navegador actualizado; con Chrome o Microsoft Edge 137 o anterior pueden fallar la búsqueda, la lectura de adjuntos y la edición de borradores</td></tr>
    <tr><td>Outlook nuevo en Windows</td><td>Sí</td><td>Suscripción a Microsoft 365; el complemento se muestra con Microsoft Edge WebView2, que en la versión 137 o anterior da los mismos fallos</td></tr>
    <tr><td>Outlook clásico en Windows</td><td>Sí</td><td>Suscripción a Microsoft 365; el panel de lectura debe estar a la derecha o abajo, porque Microsoft indica que sin eso no hay complementos</td></tr>
    <tr><td>Outlook en Mac</td><td>Sí</td><td>Suscripción a Microsoft 365, macOS 13.3 o posterior y panel de lectura a la derecha o abajo</td></tr>
    <tr><td>Outlook 2016 y 2019 de licencia perpetua o por volumen</td><td>No</td><td>La ayuda los excluye; con un macOS anterior al 13.3 propone Outlook para la web</td></tr>
    <tr><td>Outlook 2021 y 2024 de licencia perpetua o LTSC</td><td>Sin probar</td><td>Anthropic dice que no los ha probado; Microsoft terminó el soporte de Office 2021 y Office LTSC 2021 el 13 de octubre de 2026</td></tr>
    <tr><td>Outlook en iPhone, iPad y Android</td><td>No</td><td>No están soportados</td></tr>
    <tr><td>Buzones en Exchange local</td><td>No</td><td>Hace falta Exchange Online de Microsoft 365</td></tr>
    <tr><td>Buzones compartidos o abiertos como delegado</td><td>No</td><td>Claude solo busca, clasifica y mueve correo de tu propio buzón</td></tr>
    <tr><td>Cuentas de Gmail, Yahoo, iCloud, IMAP o POP añadidas a Outlook</td><td>No</td><td>Microsoft indica que Outlook en Windows no admite complementos en esas cuentas</td></tr>
  </tbody>
</table>

## ¿Cómo se instala Claude en Outlook paso a paso?

1. Abre la ficha **Claude for Outlook** en Microsoft AppSource con tu cuenta de Microsoft. Los complementos se instalan en el buzón, no en el dispositivo.
2. Pulsa **Obtenerlo ahora** (Get it now).
3. Abre Outlook, abre o selecciona un correo y pulsa **Claude**; inicia sesión con tu cuenta de Claude. Si el botón tarda en salir en escritorio, reinicia Outlook.

### ¿Dónde está el botón Claude en cada cliente?

- **Outlook en la web y Outlook nuevo en Windows**: abre un mensaje, pulsa **Aplicaciones** o **Más aplicaciones** en la cinta y elige Claude; para fijarlo, botón derecho en Claude → **Anclar**.
- **Outlook clásico en Windows**: panel de lectura a la derecha o abajo en **Vista**; luego Claude en **Inicio** o en **Todas las aplicaciones**.
- **Outlook en Mac**: panel de lectura a la derecha o abajo en **Vista**; luego Claude en la barra de herramientas o en los puntos suspensivos.

### Si es el Outlook de tu empresa: despliegue centralizado

1. Centro de administración de Microsoft 365 → **Configuración → Aplicaciones integradas**.
2. Busca «Claude for Outlook» y despliega el complemento para toda la organización o para personas o grupos.
3. Con Microsoft Entra Privileged Identity Management (PIM), la página no reconoce esos roles y el despliegue falla (problema conocido de Microsoft, 11126536): usa una cuenta con el rol permanente.
4. Concede el consentimiento de Microsoft Graph (siguiente sección).

No hace falta activar el acceso a Office Store (hoy Microsoft Marketplace): Microsoft dice que no aplica a estos complementos. Quien instala por su cuenta necesita el rol **My Marketplace Apps** en Exchange Online. Si a las 72 horas no aparece, sube el manifiesto oficial en **Aplicaciones integradas → Cargar aplicaciones personalizadas → Complemento de Office**.

### ¿Qué es el consentimiento de Microsoft Graph y qué permisos pide?

Claude lee el correo o la reunión abiertos con Office.js; para lo que va más allá —hilos, búsqueda, disponibilidad, mover o marcar— usa Microsoft Graph. Ese acceso necesita un consentimiento único para todo el inquilino, separado del despliegue, que da un **Administrador global** o un **Administrador de aplicaciones en la nube** con el enlace de la ayuda oficial. La pantalla muestra `Mail.ReadWrite`, `Calendars.Read`, `User.Read` y `offline_access`; tras «Aceptar», todo el inquilino usa las funciones de buzón sin más avisos y el consentimiento surte efecto de inmediato (solo el despliegue tarda hasta 72 horas).

Si se omite, verás «Connect your mailbox» o «Couldn't connect to Microsoft Graph»: elige «Continue without mailbox access» para trabajar solo sobre el correo abierto. Las llamadas a Graph se hacen en el navegador y el token se queda en su caché MSAL, nunca en Anthropic.

### ¿Y si mi empresa no permite consentir una aplicación multinquilino?

Se registra una aplicación propia de un solo inquilino en Microsoft Entra y se le pasa el ID de cliente al manifiesto:

<table>
  <thead>
    <tr><th>Paso</th><th>Qué hacer en Microsoft Entra</th></tr>
  </thead>
  <tbody>
    <tr><td>Registrar la aplicación</td><td>Registros de aplicaciones → nuevo registro con «Solo cuentas de este directorio organizativo»</td></tr>
    <tr><td>Configurar la autenticación</td><td>Plataforma de aplicación de página única con URI de redirección <code>brk-multihub://pivot.claude.ai</code>; «Permitir flujos de cliente público» en Sí</td></tr>
    <tr><td>Añadir permisos de Graph</td><td>Permisos delegados <code>Mail.ReadWrite</code>, <code>Calendars.Read</code>, <code>User.Read</code> y <code>offline_access</code>, con consentimiento de administrador para el inquilino</td></tr>
    <tr><td>Editar el manifiesto</td><td>Añadir <code>&amp;graph_client_id=TU_CLIENT_ID</code> al final de cada URL que empiece por <code>https://pivot.claude.ai/?m=</code> y desplegarlo</td></tr>
    <tr><td>Nubes de gobierno</td><td>Además, añadir <code>&amp;graph_cloud</code> con <code>us-gov-high</code>, <code>us-gov-dod</code> o <code>china</code> según el inquilino</td></tr>
  </tbody>
</table>

## ¿Cómo mantengo abierto el panel cuando cambio de correo?

Fija el panel con la chincheta de la parte superior antes de lanzar una petición; sin fijar, Outlook puede cerrarlo o recargarlo al seleccionar otro correo y Claude se detiene. No confundas la chincheta con el comando **Anclar** de «Más aplicaciones», que solo deja el botón en la cinta; la chincheta no existe en Outlook.com ni en citas y reuniones.

Aunque esté fijado, lo cortan: fijar el panel mientras trabaja, abrir un borrador, cambiar de carpeta o abrir un correo con etiqueta de confidencialidad bloqueada. Si se detiene, no sigue solo: comprueba qué alcanzó a hacer (mover o marcar correos) y repite la petición.

![Ilustración isométrica de un panel lateral junto a un sobre abierto con una chincheta, carpetas vacías, un embudo coral y tarjetas de correo en blanco.](/images/post-claude-outlook-instalar.jpg)

## ¿Qué puede hacer Claude dentro de Outlook?

La documentación oficial propone estas tareas. Así se piden y así se revisan:

<table>
  <thead>
    <tr><th>Tarea</th><th>Cómo pedírselo</th><th>Qué revisar después</th></tr>
  </thead>
  <tbody>
    <tr><td>Clasificar la bandeja</td><td>«¿Qué necesita mi atención?»</td><td>Que separe los no leídos en lo que requiere tu acción (con una razón de una línea), lo que Claude puede resolver para que lo revises y el ruido que puedes archivar</td></tr>
    <tr><td>Redactar respuestas</td><td>«Responde a esto y acepta la prórroga, pero discute la tarifa»</td><td>Que el borrador quede sin enviar en la ventana de redacción y que elija bien entre responder y responder a todos</td></tr>
    <tr><td>Resumir hilos largos</td><td>«¿Qué se decidió y qué queda abierto?»</td><td>Que cada afirmación cite el correo del que sale; al pulsar la cita se abre el mensaje original</td></tr>
    <tr><td>Leer adjuntos sin abrirlos</td><td>«Resume el memo adjunto»</td><td>Que lea los <code>.docx</code> y <code>.xlsx</code> del correo abierto; los PDF no se leen en línea y las presentaciones se abren en PowerPoint con el hilo como contexto</td></tr>
    <tr><td>Buscar en el buzón</td><td>«¿Cuándo hablamos por última vez del contrato?»</td><td>Que devuelva citas que abren el correo; antes de buscar por palabra o fecha, o de listar más de 25 correos en un paso, pide tu aprobación</td></tr>
    <tr><td>Buscar hora y crear eventos</td><td>«Busca 30 minutos con todo el equipo esta semana»</td><td>Que proponga huecos dentro del horario laboral y la invitación quede como borrador en el formulario nativo de cita; nada se guarda ni se envía hasta que pulsas Guardar o Enviar</td></tr>
    <tr><td>Preparar una reunión</td><td>«Prepárame para la reunión de las 2»</td><td>Que el informe de una página junte el último hilo con cada asistente y los documentos adjuntos sin inventar acuerdos</td></tr>
    <tr><td>Trabajar entre apps de Office</td><td>«Abre el adjunto en Word con este hilo como contexto»</td><td>Que las cuatro apps estén instaladas y activadas, con el interruptor de trabajo entre archivos encendido en cada una</td></tr>
  </tbody>
</table>

Desde el 16 de diciembre de 2026 puedes decirle cuándo un borrador no encaja con tu estilo y guardar el comentario para los futuros; aprende el estilo leyendo una vez tus correos enviados si lo autorizas en **Configuración → Estilo de escritura**. Las reuniones recurrentes se editan como organizador y los eventos de todo el día no están soportados. En plataformas de terceros, Outlook solo admite Opus 4.7 o posterior y Sonnet 5 o posterior. El botón **+** abre los conectores y los skills se invocan con `/`.

## Un prompt para clasificar la bandeja sin tocar nada

```prompt
Tarea: clasifica mi bandeja de entrada sin mover, archivar ni responder nada.
Alcance: correos no leídos de los últimos 7 días de mi propio buzón.
Antes de empezar: si necesitas buscar por palabra o fecha, pregúntame primero.
Devuélveme tres listas:
1) Requieren mi respuesta o decisión: remitente, asunto, qué me piden y fecha límite.
2) Puedes gestionar tú para que yo lo revise: qué responderías en una línea.
3) Ruido (boletines, notificaciones, respuestas de calendario): solo el recuento.
Entregable: tabla con las dos primeras listas y una lista corta de los tres correos más urgentes.
No redactes ni envíes respuestas todavía.
```

## ¿Cómo accede Claude a tu buzón y quién hace clic en Enviar?

El complemento **nunca envía correos ni invitaciones** y no solicita el permiso `Mail.Send`: cada borrador o invitación queda sin enviar en el formulario de Outlook. Un conector como el de Microsoft 365 sí puede enviar; Claude pide aprobación antes de cada acción salvo «Always allow», y enviar correo por ese conector la pide siempre.

En la búsqueda, sin preguntar Claude lista hasta 25 correos por paso y abre los que ya encontró; antes de buscar por palabra o fecha, o de listar más de 25 en un paso, pide aprobación. «Always allow mailbox search» quita la pregunta, pero con ella encendida Claude también lee el asunto, el remitente, la fecha y un avance de hasta cinco correos sobre la persona del correo abierto. Esa opción, los «Always allow» y el modo de permisos se guardan en el dispositivo, no en tu cuenta: siguen activos para quien use el complemento después en ese equipo y cerrar sesión no los borra. Antes de compartirlo, apaga la opción, elige «Ask before edits» y desconecta conectores.

## ¿Es seguro? Qué pasa con los datos de tu correo

- Con sesión directa de Claude, lo que lee del buzón va en el prompt a api.anthropic.com con la retención estándar de la API; el complemento no guarda en el servidor copia ni índice del buzón.
- Con plataforma de terceros, el prompt va solo al punto de inferencia configurado (Bedrock, Vertex AI, Microsoft Foundry o tu pasarela); en Bedrock, Vertex AI o una pasarela que comunique con ellos no llega contenido a Anthropic, y en Foundry Anthropic opera los modelos como procesador independiente de Microsoft.
- Las entradas y salidas se eliminan en el servidor de Anthropic en un máximo de 30 días, salvo los casos de la política de retención. Enterprise puede enviar telemetría a su colector OpenTelemetry; Pro, Max y Team no tienen exportación de auditoría. El complemento no hereda retenciones personalizadas ni entra en los registros de auditoría de Enterprise, pero con la Compliance API sus sesiones sí quedan cubiertas.
- El historial vive en el navegador del dispositivo (IndexedDB), no se sincroniza y se borra al cerrar sesión o en Configuración; reinstalar no lo borra, pero reconstruir el perfil sí. Todos los complementos de Claude for Microsoft 365 comparten el mismo almacén local (`pivot.claude.ai`); el de Outlook es independiente del de Excel, Word y PowerPoint.
- Con etiquetas de Purview (Enterprise), Claude no trabaja con correos bloqueados o que no pueda comprobar; comprobarlas exige antes el consentimiento de Graph. Con una etiqueta bloqueada, las búsquedas dejan fuera Elementos eliminados y Correo no deseado y el calendario no se comprueba.

### Inyección de instrucciones: el riesgo que la ayuda marca primero

El cuerpo y los adjuntos son entrada no confiable: pueden traer instrucciones ocultas para manipular a Claude, como un texto invisible que pide reenviar un hilo. Desconfía de remitentes externos y revisa cada borrador.

![Ilustración isométrica de una pila de sobres en blanco con un embudo coral, un candado, un escudo, un reloj de arena y tarjetas de correo vacías.](/images/post-claude-outlook-limites.jpg)

## ¿Se puede evitar que Claude borre correos?

Sí, en parte. Borrar está activado por defecto y un administrador puede apagarlo editando el manifiesto: añadir `&disabled_features=mail.delete` a cada URL que empiece por `https://pivot.claude.ai/?` y subirlo en el Centro de administración de Microsoft 365. Solo vale para el complemento desplegado desde ese archivo, así que retira el de la tienda y desactiva la instalación desde ella. Se comprueba pidiendo a Claude que borre un correo de prueba: responde que un administrador lo ha desactivado.

Dos límites: `mail.delete` no se puede poner en la consola de Enterprise (si apagas otra función allí, su lista sustituye a la del manifiesto y Claude vuelve a poder borrar) y no cubre al conector de Microsoft 365, donde hay que bloquear las herramientas `outlook_trash_thread`, `outlook_batch_delete_messages` y `outlook_delete_draft`.

## ¿Qué pasa si el botón no aparece o algo falla?

<table>
  <thead>
    <tr><th>Síntoma</th><th>Causa probable</th><th>Qué hacer</th></tr>
  </thead>
  <tbody>
    <tr><td>El botón Claude no aparece tras instalar</td><td>Aún no has abierto un mensaje o el complemento no se ha cargado</td><td>Abre o selecciona primero un correo, mira la ubicación del botón en tu cliente y reinicia Outlook</td></tr>
    <tr><td>«Obtenerlo ahora» no hace nada o vuelve a la misma página</td><td>Los complementos se instalan en el buzón, no en el dispositivo; o tu organización restringe las instalaciones</td><td>Inicia sesión en la ficha con la misma cuenta de Microsoft que usas en Outlook; si sigue, pide a TI el rol My Marketplace Apps o el despliegue central</td></tr>
    <tr><td>El panel queda en blanco o no carga</td><td>La red puede estar bloqueando <code>appsforoffice.microsoft.com</code>; o el Outlook es 2016 o 2019</td><td>Pide a TI que permita esa dirección y vuelve a abrir el panel; con 2016 o 2019 pasa a un Outlook de Microsoft 365 o a la web</td></tr>
    <tr><td>Las funciones de buzón no están disponibles</td><td>Falta el consentimiento de Graph o tu organización exige que te asignen acceso</td><td>Usa «Copy link for your admin» o «Continue without mailbox access»; luego pulsa «I've been approved» o «I've been assigned»</td></tr>
    <tr><td>No puede buscar, leer adjuntos ni cambiar un borrador</td><td>Chrome, Edge o WebView2 en la versión 137 o anterior, o un bloqueador de contenido</td><td>Actualiza el navegador o el runtime, o desactiva el bloqueador y recarga</td></tr>
    <tr><td>«Claude is unavailable for this email» o «Can't check this email's label»</td><td>Tu organización bloquea etiquetas de confidencialidad o no se pudo comprobar la etiqueta</td><td>Elige otro correo o pide a tu administrador que revise el consentimiento de Graph</td></tr>
    <tr><td>Claude se detiene al seleccionar otro correo</td><td>El panel no está fijado o se cruzó un borrador, un cambio de carpeta o una etiqueta bloqueada</td><td>Fija el panel con la chincheta; si se detuvo, revisa lo que ya hizo y repite la petición</td></tr>
    <tr><td>En plataforma de terceros fallan los mensajes o falta el menú de modelos</td><td>Outlook admite menos modelos que Excel, PowerPoint y Word en esas plataformas</td><td>Comprueba que la plataforma sirve Opus 4.7 o posterior y Sonnet 5 o posterior</td></tr>
  </tbody>
</table>

## ¿Qué cambió en 2026?

<table>
  <thead>
    <tr><th>Fecha</th><th>Qué llegó</th></tr>
  </thead>
  <tbody>
    <tr><td>7 de mayo de 2026</td><td>Claude for Excel, PowerPoint y Word salen de la beta y quedan disponibles de forma general; Outlook entra en beta pública; una conversación sirve en las cuatro apps</td></tr>
    <tr><td>13 de octubre de 2026</td><td>Microsoft termina el soporte de Office 2021 y Office LTSC 2021</td></tr>
    <tr><td>17 de noviembre de 2026</td><td>El registro de cambios da a Claude for Outlook por disponible de forma general en todos los planes de pago</td></tr>
    <tr><td>16 de diciembre de 2026</td><td>«Advancing Claude for Microsoft 365»: Outlook vuelve a presentarse como disponible de forma general en todos los planes de pago, con comentarios sobre el estilo de los borradores y reuniones recurrentes; rediseño de las líneas rojas en Word y diapositivas en paralelo en PowerPoint; en Enterprise, Compliance API, OpenTelemetry, claves gestionadas y etiquetas de Purview</td></tr>
    <tr><td>Septiembre y octubre de 2026 (actualizaciones 2608 y 2609 de Microsoft 365 en Windows)</td><td>A algunos usuarios les faltan el historial de chats y las skills subidas al complemento; Anthropic dice que trabaja con Microsoft en ello</td></tr>
  </tbody>
</table>

## Páginas oficiales que se contradicen (enero de 2027)

<table>
  <thead>
    <tr><th>Punto</th><th>Qué dice una página</th><th>Qué dice otra</th></tr>
  </thead>
  <tbody>
    <tr><td>Planes que incluyen el complemento</td><td>La ayuda y el registro de cambios dicen «Pro, Max, Team y Enterprise» y que Gratis no lo incluye</td><td>La tabla comparativa de precios marca Ultra como «Sí» y la página de producto en español dice «todos los planes de pago»</td></tr>
    <tr><td>Versiones de Outlook admitidas</td><td>La ayuda excluye Outlook 2016 y 2019 de licencia perpetua o por volumen y dice que no ha probado Outlook 2021 ni 2024</td><td>La ficha de certificación de Microsoft «Claude para Outlook» (ID WA200010724, actualizada el 4 de agosto de 2026) admite «Outlook 2016 o posterior en Windows, Outlook 2016 o posterior en Mac, Outlook en la Web»</td></tr>
    <tr><td>Fecha de disponibilidad general</td><td>El registro de cambios la fecha el 17 de noviembre de 2026</td><td>El anuncio del 16 de diciembre la presenta otra vez como «ya disponible de forma general en todos los planes de pago» y la prensa del 18 de diciembre la trata como estreno</td></tr>
    <tr><td>Nombre de la tienda</td><td>La ayuda dice «Microsoft AppSource» y aclara que Microsoft ahora la llama Microsoft Marketplace</td><td>El registro de cambios manda a instalarlo «desde Microsoft Marketplace»</td></tr>
    <tr><td>Nubes admitidas</td><td>La página de producto en español nombra «Amazon Bedrock, Gemini Enterprise Agent Platform y Microsoft Foundry»</td><td>La ayuda dice «Amazon Bedrock, Google Cloud Vertex AI, Microsoft Foundry o una pasarela» y anota que Azure AI Foundry es el nombre anterior de Microsoft Foundry</td></tr>
    <tr><td>Trabajo entre apps y conexión en la nube</td><td>La página de producto presenta «una conversación en todas tus aplicaciones» junto al acceso por la nube del cliente</td><td>La ayuda dice que el trabajo entre apps solo funciona con la sesión directa de Claude y no está soportado con Bedrock, Vertex AI, Foundry ni pasarela</td></tr>
    <tr><td>Retención de datos</td><td>La ayuda de Claude dice que las entradas y salidas se eliminan en el servidor en un máximo de 30 días</td><td>La ficha de certificación de Microsoft dice que lo que se envía a la API de Anthropic «se conserva como historial de conversaciones según la directiva de retención de datos de los términos comerciales de Anthropic» y responde que sí se almacenan datos de clientes de Microsoft</td></tr>
  </tbody>
</table>

## ¿Cuándo no vale la pena Claude en Outlook?

La ayuda no lo recomienda para envío desatendido, correspondencia con clientes sin leer el borrador ni para datos regulados sin controles adecuados. Tampoco sirve con cuentas Gmail, Yahoo, iCloud, IMAP o POP, en el celular ni con buzones compartidos.

## Lista de control antes de activar Claude en Outlook

- Confirma que tu buzón está en Exchange Online y en un cliente compatible.
- Instala la ficha **Claude for Outlook** y reinicia Outlook si el botón tarda.
- En Outlook clásico y en Mac, deja el panel de lectura a la derecha o abajo.
- Concede el consentimiento de Graph o elige «Continue without mailbox access».
- Fija el panel con la chincheta para que no se corte al cambiar de correo.
- Decide si «Always allow mailbox search» queda encendido; si compartes el equipo, apágalo, elige «Ask before edits» y revisa los conectores.
- En empresas: despliegue central, consentimiento y, si hace falta, `disabled_features=mail.delete`.
- Revisa cada borrador antes de Enviar y verifica los resúmenes contra los correos citados.

## Preguntas frecuentes

**¿Claude en Outlook es gratis?**
No. No tiene precio propio, pero pide una cuenta de Claude de pago (Pro, Max, Ultra, Team o Enterprise) y gasta los mismos límites de tu cuenta.

**¿Qué plan incluye Claude for Outlook?**
Pro, Max, Ultra, Team y Enterprise: la ayuda nombra Pro, Max, Team y Enterprise, la tabla de precios marca también Ultra y la página en español dice «todos los planes de pago».

**¿Funciona con una cuenta de Gmail, Yahoo o IMAP añadida a Outlook?**
No. Hace falta un buzón en Exchange Online; la ayuda excluye Gmail, Yahoo, iCloud, IMAP y POP.

**¿En qué versiones de Outlook funciona?**
En Outlook para la web, Outlook nuevo y clásico en Windows con Microsoft 365 y Outlook en Mac con Microsoft 365 y macOS 13.3 o posterior. No en 2016 y 2019 perpetuos, celular, Exchange local ni buzones compartidos o delegados.

**¿Claude puede enviar correos o invitaciones?**
No. Nunca envía y no solicita `Mail.Send`: cada borrador queda sin enviar en el formulario de Outlook. Un conector como el de Microsoft 365 sí puede enviar.

**¿Puede borrar correos?**
Sí, por defecto. Un administrador puede apagarlo con `disabled_features=mail.delete` en el manifiesto; no se puede poner en la consola de Enterprise y no cubre al conector de Microsoft 365.

**¿Por qué no aparece el botón Claude?**
Lo más común es que no hayas abierto un mensaje, que falte reiniciar Outlook o que tu organización no permita instalar complementos.

**¿Dónde se guarda el historial y cuánto tiempo se conservan mis correos?**
En el navegador del dispositivo (IndexedDB), sin sincronizar; se borra al cerrar sesión o en Configuración. En el servidor de Anthropic, en un máximo de 30 días; con la Compliance API de Enterprise quedan cubiertas.

Si quieres el mismo complemento en documentos, [Claude en Word](/posts/claude-en-word/) repasa las líneas rojas del 16 de diciembre y las páginas oficiales que se contradicen; para presentaciones, [Claude en PowerPoint](/posts/claude-en-powerpoint/) cubre las diapositivas en paralelo; para hojas de cálculo, [Claude en Excel](/posts/claude-en-excel/) explica sus fallos conocidos y el historial. Y si buscas redactar correos dentro del chat de Claude sin depender de Outlook, [correos de trabajo con ChatGPT](/posts/correos-de-trabajo-con-chatgpt/) reúne seis prompts y una lista de control.

*Última verificación: 2 de enero de 2027.*
