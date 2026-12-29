---
title: "Claude en Google Sheets: cómo activarlo, qué hace y límites (2026)"
description: "Claude en Google Sheets llega con la extensión Claude para Google Workspace (beta, de pago) o con Claude Sheets (gratis). Instalación, límites y uso."
pubDate: 2026-12-26
category: "Excel y Automatización"
tags:
  - claude
  - google sheets
  - claude sheets
  - hojas de calculo
  - ia
heroImage: "/images/hero-claude-google-sheets.jpg"
draft: false
---

Abres una hoja de Google, buscas a Claude en Extensiones y no está. La respuesta corta: en Google Sheets, Claude solo vive en la extensión **Claude para Google Workspace** (beta, plan de pago). Con una cuenta gratuita hay dos puertas: **Claude Sheets** (una hoja dentro de Claude, gratis desde el 17 de diciembre de 2026) o subir el archivo a un chat.

Diciembre deja tres novedades que las guías de octubre no cuentan: Claude Sheets llegó a Gratis, el permiso de Sheets para gráficos nativos amplía lo que la extensión ve y dos páginas oficiales no coinciden sobre la búsqueda web.

*Última verificación: 26 de diciembre de 2026. Los planes, los menús y la disponibilidad cambian con frecuencia; si algo no aparece como dice esta guía, contrasta con la página de ayuda vigente antes de asumir que está roto.*

## Respuesta rápida: ¿qué es Claude en Google Sheets y qué necesitas?

Claude en Google Sheets es Claude trabajando sobre la hoja abierta: lee celdas, escribe y corrige fórmulas, limpia datos y crea pestañas y modelos. No es una función `=CLAUDE()` ni la app de Gemini. Antes de instalar, separa cinco nombres que suenan parecido:

<table>
  <thead>
    <tr><th>Nombre</th><th>Dónde vive</th><th>Qué hace</th><th>Plan o requisito</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Claude para Google Workspace</strong> (beta)</td><td>Barra lateral en Docs, Sheets y Slides (Extensiones &gt; Claude &gt; Abrir Claude)</td><td>Lee y edita la hoja abierta: fórmulas, modelos, datos, gráficos nativos</td><td>Pro, Max, Ultra, Team y Enterprise; Gratis no</td></tr>
    <tr><td><strong>Claude Sheets</strong></td><td>Hoja dentro de Claude, pestaña Artefactos</td><td>Crea una hoja nueva con Claude; importa desde Excel o Google Sheets y exporta</td><td>Todos los planes, incluido Gratis (disponible general desde el 17 de diciembre de 2026)</td></tr>
    <tr><td><strong>Conectores de Docs, Sheets y Slides</strong></td><td>Panel junto al chat de Claude (web o escritorio)</td><td>Editar un archivo de Google en directo desde la conversación</td><td>Cuenta de Claude y conectores activados</td></tr>
    <tr><td><strong>Claude en el chat con archivo</strong></td><td>Conversación con un .xlsx o CSV adjunto</td><td>Analiza una copia y devuelve otro archivo</td><td>Cualquier plan, incluido Gratis</td></tr>
    <tr><td><strong>Claude para Excel</strong></td><td>Panel dentro de Excel</td><td>Lo mismo que la primera fila, pero sobre libros de Excel</td><td>Pro, Max, Ultra, Team y Enterprise; no abre archivos de Google</td></tr>
  </tbody>
</table>

Si llegaste buscando «Claude for Sheets» y `=CLAUDE()`, es una extensión antigua de Anthropic que ya no aparece en el Marketplace.

## ¿Claude en Google Sheets es gratis? Qué incluye cada plan

No en la extensión. La página de planes (26 de diciembre de 2026) marca «Claude for Google Workspace (beta)» como «No» en Gratis y «Sí» desde Pro; la ayuda añade Team y Enterprise. Lo gratuito es Claude Sheets, que salió de la beta el 17 de diciembre.

<table>
  <thead>
    <tr><th>Plan</th><th>Claude para Google Workspace (beta)</th><th>Claude Sheets</th><th>Chat con archivo adjunto</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis</td><td>No</td><td>Sí</td><td>Sí</td></tr>
    <tr><td>Pro</td><td>Sí</td><td>Sí</td><td>Sí</td></tr>
    <tr><td>Max</td><td>Sí</td><td>Sí</td><td>Sí</td></tr>
    <tr><td>Ultra</td><td>Sí</td><td>Sí</td><td>Sí</td></tr>
    <tr><td>Team</td><td>Sí</td><td>Sí (activado por defecto)</td><td>Sí</td></tr>
    <tr><td>Enterprise</td><td>Sí</td><td>Sí (por defecto el 6 de enero de 2027 en la mayoría de organizaciones; desactivado por defecto con CMEK o ZDR de toda la organización y no disponible en HIPAA-ready)</td><td>Sí</td></tr>
  </tbody>
</table>

En empresas, tu administrador de Claude decide qué conectores y modelos ves, y el de Google Workspace decide si puedes instalar la extensión.

## ¿Cómo se activa Claude en Google Sheets? Cinco pasos

1. Abre la ficha de Claude en Google Workspace Marketplace y pulsa «Instalar».
2. Elige tu cuenta de Google y pulsa «Continuar» y «Permitir».
3. Recarga la hoja: los archivos abiertos antes de instalar no muestran el menú.
4. Ve a Extensiones > Claude > «Abrir Claude».
5. Inicia sesión con tu cuenta de Claude y pregunta «¿Qué calcula la columna F?».

Una instalación cubre Docs, Sheets y Slides. Para toda la organización, un superadministrador pulsa «Instalación de administrador» y elige «Todos en tu organización» o grupos; los usuarios solo recargan. Para quitarla: consola de administración de Google, Aplicaciones, Aplicaciones de Google Workspace Marketplace, Lista de aplicaciones, Claude y «Desinstalar aplicación».

![Ilustración de la instalación: una ventana de navegador con una pieza de rompecabezas que encaja en el lateral de una hoja de cálculo vacía.](/images/post-claude-sheets-instalar.jpg)

## ¿Qué puedes pedirle a Claude dentro de tu hoja?

Claude funciona mejor cuando le dices el resultado que quieres y lo dejas decidir los pasos. Selecciona celdas antes para señalar una parte exacta y revisa después lo que toca.

<table>
  <thead>
    <tr><th>Tarea</th><th>Petición de ejemplo</th><th>Qué revisar</th></tr>
  </thead>
  <tbody>
    <tr><td>Entender un cálculo</td><td>«Explícame cómo se calcula el total en H42 y señala cualquier cosa codificada»</td><td>Que las celdas citadas sean las correctas y que la cadena de fórmulas exista</td></tr>
    <tr><td>Crear un modelo</td><td>«Crea un modelo de tres estados en una pestaña nueva a partir de los supuestos en 'Inputs'»</td><td>Que no invente supuestos que no estén en la tabla de entrada</td></tr>
    <tr><td>Normalizar datos</td><td>«La columna D tiene fechas en tres formatos diferentes. Normalízalas a YYYY-MM-DD»</td><td>Una muestra de diez filas y las fechas límite (mes corto, año bisiesto)</td></tr>
    <tr><td>Arreglar un error</td><td>«Averigua por qué VLOOKUP en la pestaña Resumen devuelve #N/A para algunas filas y corrígelo»</td><td>Que no cambie tus claves ni rellene con valores aproximados</td></tr>
    <tr><td>Crear gráficos</td><td>«Añade una tabla de sensibilidad para precio y volumen, más un gráfico de ingresos por trimestre»</td><td>Que el rango del gráfico cubra todas las filas y no solo una parte</td></tr>
    <tr><td>Resumir con una tabla dinámica</td><td>«Crea una tabla dinámica con ventas totales por vendedor y un gráfico de barras»</td><td>Que los totales coincidan con una suma manual</td></tr>
  </tbody>
</table>

También puedes preguntar sin editar nada («¿Qué cambió entre las pestañas Q2 y Q3?») o pedir varios pasos: ordenar, filtrar, formato condicional, fórmulas, tablas dinámicas y gráficos nativos. El anuncio del 6 de octubre de 2026 añade que Claude puede llevar un rango a Python y devolverlo a la hoja. La fórmula que se rellena hacia abajo es otra cosa: `=CLAUDE()` está más abajo.

## Cómo trabaja Claude sobre la hoja abierta (y el permiso que debes mirar)

Claude lee las partes relevantes del archivo abierto y tu selección; no ve tu correo, tu calendario ni otros archivos de Drive salvo lo que aporten los conectores. Con el permiso de Sheets para gráficos nativos, puede leer, cambiar y eliminar cualquier hoja que puedas abrir desde las tres apps; revísalo cuando Google lo pida.

Las ediciones se hacen en el lugar y quedan en Archivo > Historial de versiones bajo tu nombre. Para deshacer, usa Deshacer o restaura una versión anterior (eso borra también lo tuyo posterior).

El selector de modo de la barra lateral tiene dos posiciones:

- **Preguntar antes de editar (predeterminado):** explica qué va a hacer y espera a «Permitir».
- **Aceptar todas las ediciones:** aplica cambios sin parar, pero se detiene ante enlaces, imágenes externas o cambios de acceso.

Siempre pide permiso antes de insertar una imagen desde una web, añadir un enlace o quitar acceso a alguien («Revisión de seguridad»), y está diseñado para rechazar compartir el archivo, dar acceso, cambiar el propietario o crear automatizaciones programadas. Admite hasta 20 archivos por mensaje (30 MB por documento, 10 MB por imagen), tiene casilla «Buscar en la web» y guarda el historial por archivo en el navegador.

## Límites de la versión beta en Google Sheets (diciembre de 2026)

La ayuda oficial lista estos límites; varios son deliberados, porque levantarlos ampliaría lo que la extensión ve.

<table>
  <thead>
    <tr><th>Límite</th><th>Qué hacer</th></tr>
  </thead>
  <tbody>
    <tr><td>Solo archivos nativos de Google Sheets; un .xlsx abierto en Drive no funciona</td><td>Archivo &gt; Guardar como Google Sheets y abre Claude en la copia</td></tr>
    <tr><td>Solo Chrome, Edge o Safari (la ayuda indica que Firefox no es compatible en esta beta)</td><td>Usa Chrome, Edge o Safari</td></tr>
    <tr><td>Una operación larga se corta a los 6 minutos</td><td>Divide por pestañas o en tandas de diez filas</td></tr>
    <tr><td>Las pestañas conectadas de Sheets (BigQuery en vivo) no se leen ni se editan</td><td>Datos &gt; Conectores de datos &gt; Extraer a una pestaña normal</td></tr>
    <tr><td>No abre, crea ni copia otros tipos de archivos de Drive; con el permiso de Sheets para gráficos nativos sí puede crear hojas de cálculo y leer, cambiar o eliminar cualquier hoja que puedas abrir. Tampoco exporta a PDF ni descarga</td><td>Descarga desde Archivo &gt; Descargar en Google Sheets</td></tr>
    <tr><td>Si cierras la barra lateral, se detiene la tarea</td><td>Déjala abierta hasta que termine</td></tr>
    <tr><td>No crea disparadores, menús personalizados ni actualizaciones programadas</td><td>Usa la apertura automática que actives y las acciones desde la hoja</td></tr>
    <tr><td>«Trabajar entre aplicaciones» (Excel, Word, PowerPoint) no existe en Workspace</td><td>Es una función de Microsoft 365</td></tr>
    <tr><td>La dictación por voz no está disponible en la barra lateral</td><td>Escribe la instrucción</td></tr>
  </tbody>
</table>

![Ilustración de los límites: una hoja de cálculo vacía rodeada por un candado, un escudo, una lupa, un reloj de arena y un interruptor.](/images/post-claude-sheets-limites.jpg)

## Claude Sheets: la hoja gratis dentro de Claude (desde el 17 de diciembre)

Claude Sheets es otra cosa: una hoja que se crea y edita dentro de Claude, en la pestaña Artefactos, y que Claude, tú y tu equipo tocan en las mismas celdas. Salió de la beta el 17 de diciembre de 2026 y está en todos los planes, incluido Gratis; se está implementando. En Team viene activada; en Enterprise, por defecto el 6 de enero de 2027 salvo que un propietario elija «Mantener desactivado» en Configuración de la organización > Artefactos (desde el 18 de diciembre). En organizaciones con CMEK o retención cero (ZDR) de toda la organización queda desactivada por defecto, y no está disponible en HIPAA-ready; son reglas de Claude Sheets, distintas de los permisos y la retención de la barra lateral de Workspace.

Se crea desde un chat («Crea un rastreador de campañas con propietarios, fechas y estado») o en Artefactos > Nuevo > Hojas. Admite más de 350 funciones, pestañas, formato condicional, listas desplegables, casillas, gráficos, tablas dinámicas y vistas de filtro; cada edición se resalta al caer. También puedes escribir «=» y describir la fórmula, pedir «Corregir con Claude» en una celda con error o marcar «Enviar a Claude» en un comentario. Cuenta para los límites de tu plan.

Importa CSV, Google Sheets y Excel, y exporta a .xlsx o CSV (a PDF todavía no); «Enviar a» pasa la hoja a Google Sheets, Airtable, Smartsheet, monday.com o Asana. Límites: 1 millón de celdas llenas; sin macros, VBA, Power Query, DAX ni diseño de impresión; web, escritorio, iOS y Android, no Claude Code. Desde el 17 de diciembre añade hojas conectadas, hojas dinámicas, visuales personalizados y recorridos guiados. Los datos de una hoja conectada los ve cualquiera que pueda abrirla.

<table>
  <thead>
    <tr><th>¿Cuál usar?</th><th>Claude Sheets</th><th>Claude para Google Workspace</th><th>Claude para Excel</th></tr>
  </thead>
  <tbody>
    <tr><td>Dónde trabaja</td><td>Dentro de Claude (Artefactos)</td><td>Barra lateral en Google Sheets</td><td>Panel dentro de Excel</td></tr>
    <tr><td>Dónde vive el archivo</td><td>En Claude; se exporta o se envía a Google Sheets</td><td>Tu hoja de Google</td><td>Tu libro de Excel</td></tr>
    <tr><td>Plan</td><td>Todos, incluido Gratis</td><td>Pro, Max, Ultra, Team y Enterprise</td><td>Pro, Max, Ultra, Team y Enterprise</td></tr>
    <tr><td>Mejor para</td><td>Rastreadores, presupuestos, planes y modelos que creas y actualizas con Claude</td><td>Trabajar sobre la hoja que ya compartes y mantienes en Google</td><td>Libros de Excel existentes</td></tr>
  </tbody>
</table>

## Editar Sheets desde el chat con los conectores de Google Workspace

Hay una tercera vía que se confunde con la extensión: los conectores de Docs, Sheets y Slides. Funcionan al revés: empiezas en Claude, pegas un enlace o pides «crea una hoja de Google con estos datos», y el archivo se abre en un panel junto al chat mientras Claude lo edita.

1. Haz clic en el signo más del chat, pasa el ratón por «Conectores» y activa Docs, Sheets y Slides (van separados de Gmail, Calendar y Drive).
2. Pega un enlace de Google Sheets o pide la hoja por su nombre; si pides un «documento» genérico, crea un archivo local.
3. El panel funciona en Claude en la web con Chrome y en Claude Desktop con navegador integrado; si no aparece, usa «Abrir en Google» en la tarjeta.

Los permisos de uso compartido de Google se aplican tal cual. En Team y Enterprise, un propietario habilita los conectores en Configuración de la organización > Conectores. Si tu organización usa Google Workspace y fallan, el administrador puede marcar Claude como aplicación de confianza en admin.google.com (Seguridad > Control de acceso y datos > Controles de API > Administrar acceso de aplicaciones de terceros). Desde el 16 de diciembre se pueden conectar varias cuentas de Google. Claude no añade gráficos a Slides y las ediciones de Slides pueden no verse en directo.

## Si Claude no aparece o no responde: nueve fallas y su solución

<table>
  <thead>
    <tr><th>Síntoma</th><th>Causa probable</th><th>Solución</th></tr>
  </thead>
  <tbody>
    <tr><td>No aparece en Extensiones</td><td>El archivo se abrió antes de instalar, o es de Word o Excel</td><td>Recarga; conviértelo con Archivo &gt; Guardar como Google Sheets; busca «Claude» con Alt+/ (Opción+/ en Mac)</td></tr>
    <tr><td>«Tu administrador no permite esta aplicación»</td><td>El administrador bloquea aplicaciones de Marketplace</td><td>Pide que añada Claude a la lista de permitidos o lo instale como administrador</td></tr>
    <tr><td>No aparece y tu cuenta es Gratis</td><td>La extensión pide un plan de pago</td><td>Prueba Claude Sheets o sube el archivo a un chat</td></tr>
    <tr><td>«Claude para Google Workspace necesita una cuenta de Claude»</td><td>Antes iniciaste sesión con clave de API, Bedrock, Vertex AI o una pasarela</td><td>Inicia sesión con tu cuenta de Claude: la extensión de Google solo admite ese camino</td></tr>
    <tr><td>La barra lateral abre pero no pasa nada</td><td>Navegador no compatible: la ayuda pide Chrome, Edge o Safari</td><td>Usa Chrome, Edge o Safari y recarga</td></tr>
    <tr><td>No lee ni cambia el archivo; todo falla</td><td>El navegador está conectado a más de una cuenta de Google</td><td>Abre la hoja en un perfil con una sola cuenta y reabre Claude</td></tr>
    <tr><td>«El script del complemento Claude de este documento está desactualizado»</td><td>Google sirve una versión anterior de la extensión</td><td>Recarga y reabre; si sigue, espera unos minutos</td></tr>
    <tr><td>«Se excedió el tiempo máximo de ejecución»</td><td>Pasó el tope de 6 minutos</td><td>Pide que continúe o divide la tarea por pestaña</td></tr>
    <tr><td>Dice que no puede leer una pestaña</td><td>Es una hoja conectada de BigQuery</td><td>Datos &gt; Conectores de datos &gt; Extraer y reintenta</td></tr>
  </tbody>
</table>

Si tu conversación desaparece, el historial vive en el navegador, por archivo: no estará en otro navegador, en una ventana privada ni en una copia.

## ¿Se pueden usar las funciones =CLAUDE() de la extensión antigua?

Si llegaste buscando «Claude for Sheets» y las funciones `=CLAUDE()` o `=CLAUDEMESSAGES()`, eso era otra extensión, de Anthropic (2023): se pegaba una clave de API de Claude Console y cada llamada se facturaba aparte. Su ficha del Marketplace ya no carga y la ayuda actual ya no la menciona (comprobado el 4 de diciembre de 2026). Hay complementos de terceros, como GPT for Sheets, con `=CLAUDE()` y tu clave de API en planes de pago.

Si tu hoja tiene fórmulas antiguas, usa Claude para Google Workspace o Claude Sheets. Y no pegues claves de API en una hoja compartida: cualquiera con acceso puede gastar tu cuenta.

## Privacidad, seguridad y lo que no cubre la beta

El contenido del archivo abierto, tus mensajes y los adjuntos se envían a Claude. Para Pro, Max y Ultra rigen los Términos de Consumidor y la Política de Privacidad; para Team y Enterprise, los Términos Comerciales y el Apéndice de Procesamiento de Datos. Anthropic no usa ese contenido para entrenar y el uso de datos sigue la Política de Datos de Usuario de Servicios de API de Google, con Uso Limitado.

La ayuda dice que las entradas y salidas se eliminan dentro de 30 días; la página técnica añade que los adjuntos caducan a los 28 días y que la retención depende del plan.

En Enterprise hay API de Cumplimiento, CMEK y auditoría OpenTelemetry. En esta beta no hay inferencia de terceros (Bedrock, Vertex AI, Foundry o pasarela): pide iniciar sesión con una cuenta de Claude. Tampoco hay retención cero ni cobertura HIPAA.

Los archivos pueden traer instrucciones ocultas en texto blanco; Claude las trata como datos, pero revisa sus propuestas, sobre todo en archivos de fuera.

## Páginas oficiales que no dicen lo mismo (diciembre de 2026)

Al comparar ayuda, blog y documentación aparecen cinco diferencias:

<table>
  <thead>
    <tr><th>Punto</th><th>Dice una página</th><th>Dice otra</th></tr>
  </thead>
  <tbody>
    <tr><td>Búsqueda web en la barra lateral</td><td>Ayuda (16951679): «Desactivado de forma predeterminada»</td><td>Documentación de almacenamiento: la búsqueda web y de páginas está activada por defecto; se apaga con + &gt; Search the web</td></tr>
    <tr><td>Planes de Claude Sheets</td><td>Blog del 10 de noviembre, nota del 17 de diciembre: todos los planes, incluido Gratis</td><td>El cuerpo del mismo artículo: disponibles «en todos los planes de pago»</td></tr>
    <tr><td>Retención</td><td>Ayuda: entradas y salidas se eliminan dentro de 30 días</td><td>Documentación: los adjuntos caducan a los 28 días; la retención depende del plan y los ajustes de retención de chats de Claude no se aplican a la extensión</td></tr>
    <tr><td>Edición en vivo desde el chat</td><td>Ayuda de conectores (19 de diciembre): Gmail, Calendar y Drive están para todos los usuarios; no aclara el plan de la edición en vivo</td><td>Blog del 6 de octubre: la beta de Claude para Google Workspace y los conectores de edición se anuncian «en todos los planes de pago»</td></tr>
    <tr><td>Nombre «Claude for Sheets»</td><td>Guías en español siguen describiendo <code>=CLAUDE()</code></td><td>La ayuda actual llama «Claude Sheets» a la hoja dentro de Claude; la extensión antigua ya no aparece</td></tr>
  </tbody>
</table>

## ¿Cuándo NO usar Claude en Google Sheets?

- Si el archivo tiene que quedarse en Excel (.xlsx): usa [Claude en Excel](/posts/claude-en-excel/); la extensión de Workspace no abre archivos de Office.
- Si la pestaña es una hoja conectada de BigQuery: extrae antes o usa otro camino.
- Si tu organización exige retención cero, CMEK o HIPAA: la beta no lo cubre.
- Si es una regla fija (un BUSCARV, un SI, una tabla dinámica): una fórmula a mano tarda menos.
- Si necesitas llenar miles de filas con una fórmula en la celda: la función `=CLAUDE()` de Anthropic ya no está publicada.

## Lista de control antes de confiar en las cifras

- Trabaja sobre una copia (Archivo > Hacer una copia) y deja el modo en «Preguntar antes de editar» hasta ver cómo trabaja.
- Revisa si diste el permiso de Sheets para gráficos nativos: amplía el acceso a cualquier hoja que puedas abrir.
- Pide que enumere pestañas, celdas y fórmulas que tocó.
- Comprueba una cifra clave con una suma manual aparte.
- Convierte en valores lo aprobado y guarda una versión antes de cambios grandes.
- Ten abierto Chrome, Edge o Safari y la barra lateral hasta que termine.

```
Actúa como revisor de esta hoja de cálculo de Google. Antes de cambiar nada:
1. Enumera las pestañas y el rango que has leído.
2. Explica con tus palabras qué calcula la columna que te indique y si hay valores escritos a mano.
3. Propón los cambios en una tabla: celda, valor antes, valor después, motivo.
4. No inventes datos: si falta un supuesto, márcalo como [FALTA].
5. Cambia una cosa a la vez, en una copia, y dime cómo comprobar el resultado.
```

## Preguntas frecuentes

**¿Claude en Google Sheets es gratis?**
No para la extensión: Gratis no la incluye y sí desde Pro (la ayuda añade Team y Enterprise). Lo gratuito es Claude Sheets, en todos los planes desde el 17 de diciembre de 2026, y subir un archivo a un chat.

**¿Qué diferencia hay entre Claude Sheets y Claude para Google Workspace?**
Claude Sheets es una hoja dentro de Claude, en la pestaña Artefactos; Claude para Google Workspace es una barra lateral dentro de tu hoja de Google.

**¿Funciona en Excel?**
No: solo abre archivos nativos de Docs, Sheets y Slides. Para Excel está Claude para Excel, desde Microsoft AppSource.

**¿Puede ver otras hojas de mi Drive?**
Solo con el permiso de Sheets para gráficos nativos, que permite leer, cambiar y eliminar cualquier hoja que puedas abrir. Sin él, solo ve el archivo abierto.

**¿Se puede usar en Firefox?**
No en esta beta: la ayuda oficial solo admite Chrome, Edge o Safari. Usa uno de esos navegadores.

**¿Las funciones =CLAUDE() ya no existen?**
La extensión antigua de Anthropic ya no aparece en el Marketplace según las comprobaciones de diciembre de 2026; hay complementos de terceros con ese nombre de función y tu clave de API.

**¿Los datos se usan para entrenar?**
Anthropic dice que no usa el contenido para entrenar y que el uso de datos cumple la política de datos de usuario de las API de Google.

**¿Puedo usar Claude Sheets con una cuenta gratuita?**
Sí: salió de la beta el 17 de diciembre de 2026 y está en todos los planes, incluido Gratis; consume los límites de tu plan.

Si trabajas con Excel, [Claude en Excel](/posts/claude-en-excel/) explica el complemento para Microsoft 365 y sus fallos conocidos. En la misma hoja, [Gemini en Google Sheets](/posts/gemini-en-google-sheets/) repasa qué plan lo incluye y cómo funciona `=AI()`. Si ya pagas ChatGPT, [ChatGPT en Excel](/posts/chatgpt-en-excel/) cuenta cómo instalar su complemento. Y si se rompe una tabla pegada desde un chat, [cómo pegar una tabla de ChatGPT en Excel](/posts/como-pegar-una-tabla-de-chatgpt-en-excel/) tiene el método. Y si usas el complemento de OpenAI en la misma hoja, [ChatGPT en Google Sheets](/posts/chatgpt-en-google-sheets/) reúne instalación, planes y límites.

*Última verificación: 26 de diciembre de 2026.*
