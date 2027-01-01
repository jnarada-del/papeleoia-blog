---
title: "ChatGPT en Google Sheets: cómo instalarlo, qué hace y límites (2026)"
description: "ChatGPT en Google Sheets es el complemento oficial de OpenAI: instalación, planes, límites, privacidad y páginas oficiales que no coinciden (2026)."
pubDate: 2026-12-29
category: "Excel y Automatización"
tags:
  - chatgpt
  - google sheets
  - hojas de calculo
  - complemento
  - ia
heroImage: "/images/hero-chatgpt-google-sheets.jpg"
draft: false
---

Buscas ChatGPT en el menú Extensiones de Hojas de cálculo de Google y no aparece. La respuesta corta: sí existe un complemento oficial de OpenAI —se instala desde Google Workspace Marketplace y abre ChatGPT en una barra lateral dentro de la hoja—, pero no se comporta igual que el de Excel. La ayuda oficial, actualizada el 19 de diciembre de 2026, aclara que la actualización que sincroniza el historial con ChatGPT se aplica solo al complemento de Excel, no a Hojas de cálculo de Google.

Además, la página de producto en español sigue diciendo «versión beta» y deja fuera los planes Gratis y Go, mientras la página de ayuda y la versión en inglés ya los incluyen. Esta guía reúne lo que dicen las páginas oficiales a diciembre de 2026 y las contradicciones que vas a encontrar entre ellas.

*Última verificación: 29 de diciembre de 2026, con la página de ayuda de OpenAI sobre ChatGPT para Excel y Google Sheets, la página de producto en español y en inglés, la ficha de Google Workspace Marketplace, la página de precios y el anuncio de OpenAI del 5 de marzo de 2026 con sus notas del 22 de abril y del 5 de mayo.*

## Respuesta rápida: ¿qué es ChatGPT en Google Sheets?

ChatGPT para Google Sheets es un complemento de OpenAI que vive en la barra lateral de la hoja. Lee la hoja abierta, crea pestañas, escribe y explica fórmulas, limpia datos y resume varias pestañas en lenguaje natural. No es una función de celda como `=AI()` de Google —eso es Gemini— ni un complemento de terceros con funciones tipo `=GPT()`.

<table>
  <thead>
    <tr><th>Nombre</th><th>Dónde vive</th><th>Qué hace</th><th>Quién lo publica y qué plan pide</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>ChatGPT para Google Sheets</strong></td><td>Barra lateral dentro de la hoja (Extensiones &gt; ChatGPT)</td><td>Crea, edita y explica la hoja abierta</td><td>OpenAI. Planes Gratis, Go, Plus, Pro, Business, Enterprise, Edu y K-12</td></tr>
    <tr><td><strong>ChatGPT para Excel</strong></td><td>Barra lateral en Excel</td><td>Tareas parecidas sobre libros de Excel; es una experiencia independiente</td><td>OpenAI. Aquí sí llega la actualización que sincroniza el historial de chats</td></tr>
    <tr><td><strong>Chat de ChatGPT</strong> (web o app)</td><td>chatgpt.com</td><td>Puedes adjuntar archivos (Excel, CSV, TSV o IIF, hasta 20 por mensaje y 25 MB cada uno)</td><td>OpenAI. No edita la hoja de Google en vivo</td></tr>
    <tr><td><strong>Gemini en Google Sheets</strong></td><td>Panel y función <code>=AI()</code> dentro de Sheets</td><td>Genera contenido en celdas con la IA de Google</td><td>Google. Es otra herramienta y otro plan</td></tr>
    <tr><td><strong>Complementos de terceros</strong></td><td>Google Workspace Marketplace</td><td>Funciones propias, a veces del tipo <code>=GPT()</code>, con tu clave de API</td><td>Otro desarrollador: mira quién es el editor antes de instalar</td></tr>
  </tbody>
</table>

## ¿ChatGPT en Google Sheets es gratis? Qué incluye cada plan

Sí, con matices. La ayuda oficial dice que el complemento está disponible en todo el mundo para los planes Gratis, Go, Plus, Pro, Business, Enterprise, ChatGPT Edu y K-12. Gratis y Go tienen acceso con límites de uso; Plus y Pro dependen del límite de uso del plan, y en Business, Enterprise, Edu y K-12 se aplican los créditos y condiciones de cada plan. La prueba gratuita para Business, Enterprise, Edu y K-12 terminó el 2 de junio de 2026.

<table>
  <thead>
    <tr><th>Plan</th><th>¿Incluye el complemento?</th><th>Cómo consume el uso</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis</td><td>Sí, con límites</td><td>Uso limitado (la fila «Excel, Word, PowerPoint, and Google Sheets extensions» de la página de precios marca «Limited»)</td></tr>
    <tr><td>Go</td><td>Sí, con límites</td><td>Igual: «Limited» en la tabla de planes</td></tr>
    <tr><td>Plus</td><td>Sí</td><td>Sujeto a los límites del plan; en cuentas Plus con uso compartido, comparte cuota con ChatGPT y Codex</td></tr>
    <tr><td>Pro</td><td>Sí</td><td>Las tareas toman la misma cuota que ChatGPT y Codex</td></tr>
    <tr><td>Business (asientos Standard y Premium de autoservicio elegibles)</td><td>Sí</td><td>Consume créditos del espacio de trabajo; dueños y administradores pueden fijar límites de gasto y solo los dueños compran créditos</td></tr>
    <tr><td>Enterprise, Edu y K-12</td><td>Sí</td><td>Créditos del plan; si Enterprise se factura en créditos, el saldo se amplía con el equipo de cuenta de OpenAI</td></tr>
  </tbody>
</table>

OpenAI no publica un número de «tareas gratis»: el consumo depende del tamaño del libro y de la complejidad de la petición. La página de precios marca la fila de extensiones como «Limited» en Gratis y Go, «Yes» en Plus y «Expanded» en Pro. Y si la cuenta es de una organización, el administrador puede apagar el complemento o limitarlo por usuario.

## ¿Cómo instalar ChatGPT en Google Sheets? Cuatro pasos

1. Instala ChatGPT desde Google Workspace Marketplace. Comprueba que el editor sea OpenAI: hay complementos de terceros con nombres parecidos.
2. Abre Hojas de cálculo de Google, en una hoja nueva o en una copia.
3. Abre ChatGPT desde el menú Extensiones de Hojas de cálculo de Google.
4. Inicia sesión con la cuenta de ChatGPT que tenga tu plan compatible.

La ficha del Marketplace (actualizada el 31 de mayo de 2026) muestra los permisos que pide: ver y gestionar las hojas en las que se ha instalado el complemento, mostrar y ejecutar contenido web de terceros en paneles laterales, ver el correo principal de tu cuenta de Google y ver tu información personal pública.

![Ilustración de la instalación: una pieza de rompecabezas que encaja en el lateral de una hoja de cálculo vacía, con un cursor y una pequeña ventana de navegador.](/images/post-chatgpt-sheets-instalar.jpg)

### Si tu organización usa control de acceso basado en roles (RBAC)

En espacios de trabajo con RBAC, un administrador tiene que habilitar el complemento: Configuración del área de trabajo &gt; Permisos y roles &gt; ChatGPT para Excel y Hojas de cálculo de Google &gt; Habilitar ChatGPT para Excel y Hojas de cálculo. El mismo interruptor cubre Excel y Hojas de cálculo. En ChatGPT Enterprise la función viene deshabilitada por defecto: los administradores la activan y deciden quién la usa con controles de acceso basados en roles. La ayuda de OpenAI no detalla qué controles pone el administrador de Google Workspace para bloquear complementos del Marketplace.

## ¿Qué puedes pedirle a ChatGPT dentro de Google Sheets?

OpenAI recomienda dos hábitos antes de tocar nada: ser específico con lo que quieres cambiar (qué conservar, qué sobrescribir y dónde) y pedir un plan antes de una edición grande. También puedes mencionar con @ pestañas concretas del libro para centrar la petición, y el complemento puede buscar información en la web para incorporarla a la hoja.

<table>
  <thead>
    <tr><th>Tarea</th><th>Petición de ejemplo (de la ayuda oficial)</th><th>Qué revisar</th></tr>
  </thead>
  <tbody>
    <tr><td>Crear desde cero</td><td>«Crea un presupuesto mensual con formato que incluya categorías, totales y gráficos»</td><td>Que las fórmulas apunten a tus celdas y no a supuestos inventados</td></tr>
    <tr><td>Arreglar un error</td><td>«¿Por qué aparece un error en la celda B145? Explica la cadena de fórmulas y propón una solución»</td><td>Que la solución no cambie tus datos fuente</td></tr>
    <tr><td>Resumir pestañas</td><td>«Resume las tendencias de estas tres pestañas y destaca cualquier dato inusual»</td><td>Que las cifras citadas coincidan con la hoja</td></tr>
    <tr><td>Limpiar la hoja</td><td>«Organiza esta hoja: unifica el formato, corrige las etiquetas incoherentes y elimina los duplicados»</td><td>Una muestra de filas y los duplicados que decidiste conservar</td></tr>
    <tr><td>Actualizar supuestos</td><td>«Actualiza esta tabla para reflejar los nuevos supuestos y después enumera exactamente qué ha cambiado»</td><td>El listado de cambios y las celdas modificadas</td></tr>
    <tr><td>Comparar escenarios</td><td>«Crea una nueva pestaña de escenarios que compare el escenario base, el optimista y el pesimista»</td><td>Que el escenario base reproduzca tu número actual</td></tr>
  </tbody>
</table>

Para una edición grande, la ayuda propone pedir el plan primero: «Antes de editar, detalla exactamente qué pestañas o rangos vas a modificar». El flujo con Codex en la app de escritorio —Codex trabaja sobre un libro abierto de Excel— la ayuda lo limita a Microsoft Excel; para Google Sheets no se describe.

### Un prompt para copiar antes de editar

```
Antes de tocar nada, revisa esta hoja y respóndeme en este orden:
1. Qué pestañas hay y qué contiene cada una (una línea por pestaña).
2. Qué fórmulas crees que están rotas o son frágiles, con la celda exacta.
3. Qué datos parecen duplicados, vacíos o con formato incoherente.
4. Un plan de cambios en pasos, indicando pestaña y rango de cada paso.
No edites todavía: espera a que yo apruebe el plan.
```

![Ilustración del uso: una hoja de cálculo vacía con una barra lateral de chat, un cursor que pide un plan y una burbuja con viñetas de comprobación.](/images/post-chatgpt-sheets-uso.jpg)

## Habilidades y aplicaciones: qué puedes enganchar a la barra lateral

ChatGPT para Excel y Google Sheets admite habilidades y aplicaciones. Las habilidades son guías de trabajo reutilizables (flujos, formatos y pasos de revisión); se abren con el botón + o se invocan con @ en el prompt. La ayuda dice que vienen habilidades predeterminadas para crear modelos financieros y aplicar formatos de finanzas corporativas.

Las aplicaciones de tu cuenta de ChatGPT —la ficha del Marketplace menciona Gmail, Stripe o SharePoint— también pueden usarse en la hoja, siempre que lo permitan tu plan, la configuración del administrador, tus permisos y el acceso a la fuente de datos. En herramientas MCP, la ayuda exige que las herramientas estén anotadas como de solo lectura y no destructivas; las que no tienen anotación explícita pueden tratarse con cautela y no aparecer en estas interfaces.

## Límites reales de ChatGPT en Google Sheets (diciembre de 2026)

<table>
  <thead>
    <tr><th>Límite</th><th>Qué significa</th><th>Qué hacer</th></tr>
  </thead>
  <tbody>
    <tr><td>Historial de chats separado</td><td>En Hojas de cálculo de Google, los chats y los datos de la hoja no se sincronizan con ChatGPT y se almacenan localmente en tu dispositivo</td><td>Si necesitas continuar una conversación, usa el complemento actualizado de Excel</td></tr>
    <tr><td>Memoria limitada</td><td>Los chats de la hoja no tienen acceso a la memoria de ChatGPT</td><td>Escribe el contexto en cada petición</td></tr>
    <tr><td>Funciones avanzadas</td><td>La ayuda avisa de que VBA y las macros pueden no ser totalmente compatibles; en Sheets, el equivalente son las macros de Apps Script</td><td>Prueba primero en una copia de la hoja</td></tr>
    <tr><td>Resultados incompletos o incorrectos</td><td>Puede fallar fórmulas, cálculos, citas o celdas cambiadas</td><td>Revisa fórmulas, cálculos, citas y celdas modificadas; duplica el archivo antes de un trabajo importante</td></tr>
    <tr><td>Libros muy grandes</td><td>Algunos conjuntos de datos pueden no caber en la ventana de contexto</td><td>Divide por pestañas o por rangos</td></tr>
    <tr><td>Adjuntos</td><td>Hasta 20 archivos por mensaje y 25 MB por archivo</td><td>Divide los archivos grandes</td></tr>
  </tbody>
</table>

No hay botón para deshacer el criterio: la misma ayuda pide duplicar el archivo antes de un trabajo importante para poder volver atrás. En Hojas de cálculo, además, los cambios quedan en el historial de versiones de la propia hoja (Archivo &gt; Historial de versiones).

## ¿Qué datos se procesan? Privacidad y seguridad

Para responderte, OpenAI procesa tu prompt, los archivos adjuntos y el contexto pertinente de la hoja de cálculo. En Hojas de cálculo de Google los chats se almacenan localmente en tu dispositivo, y puedes eliminarlos o descargarlos en Configuración. OpenAI dice que puede conservar algunos registros de datos durante 30 días por motivos de seguridad e integridad.

La ficha del Marketplace lo describe de otra forma: algunos datos —chats, adjuntos y contenido del libro— «pueden compartirse con Google y OpenAI» para leer y actualizar tus hojas. No es una contradicción total, pero conviene leer las dos frases: la ayuda habla de almacenamiento local y la ficha, de datos que se comparten para procesar la hoja.

Para organizaciones, la ayuda añade controles de nivel de espacio de trabajo: residencia de datos y de inferencia donde esté disponible, gestión de claves empresariales, controles de acceso basados en roles, y prompts y respuestas disponibles en la API de cumplimiento normativo. En Business, Enterprise, Edu y Teachers, los datos compartidos con ChatGPT no se usan para mejorar los modelos de forma predeterminada.

## Páginas oficiales que no dicen lo mismo (diciembre de 2026)

<table>
  <thead>
    <tr><th>Punto</th><th>Lo que dice una página</th><th>Lo que dice otra</th></tr>
  </thead>
  <tbody>
    <tr><td>Versión beta y planes</td><td>Página de producto en español: «en versión beta» y solo Business, Enterprise, Edu, Docentes, K-12, Pro y Plus</td><td>Ayuda (19 de diciembre de 2026) y página en inglés: disponible en todo el mundo para Gratis, Go, Plus, Pro, Business, Enterprise, Edu y K-12. El anuncio de OpenAI del 5 de mayo de 2026 dice que Excel y Google Sheets están disponibles de forma general en todos los planes</td></tr>
    <tr><td>Con qué cuenta se inicia sesión</td><td>Ficha del Marketplace (31 de mayo de 2026): «inicia sesión con la cuenta de OpenAI asociada a tu plan Plus o Pro»</td><td>Dos líneas antes, la misma ficha dice que requiere un plan Free, Go, Pro o Plus activo; la ayuda incluye Gratis y Go con límites de uso</td></tr>
    <tr><td>¿Beta o disponible general?</td><td>Página de producto en español: mantiene la pregunta frecuente «¿Qué significa beta?»</td><td>La ayuda ya no habla de beta: llama «versión clásica del complemento de Excel» a la anterior y separa la actualización de Excel de Hojas de cálculo</td></tr>
    <tr><td>Ruta de instalación</td><td>Página de producto en español: «Página principal &gt; Extensiones &gt; Complementos &gt; Obtener complementos»</td><td>Ayuda: instala desde Google Workspace Marketplace, abre Hojas de cálculo y entra en el menú Extensiones</td></tr>
    <tr><td>Historial y memoria</td><td>Página de producto en español: «Las conversaciones y los datos en Excel no se comparten con tus chats de ChatGPT» (solo habla de Excel)</td><td>Ayuda y página en inglés: el complemento actualizado de Excel sí continúa conversaciones y guarda los chats nuevos en el historial; Hojas de cálculo sigue sin sincronizarse ni usar la memoria</td></tr>
  </tbody>
</table>

Ninguna de estas diferencias rompe el uso diario, pero explican por qué dos guías de octubre dicen cosas distintas: la página en español se quedó en la etapa beta y la ayuda en inglés se actualizó el 19 de diciembre de 2026.

## ¿Cuándo NO conviene usar ChatGPT en Google Sheets?

- Si necesitas que la conversación continúe en ChatGPT o que use tu memoria: en Hojas de cálculo no ocurre.
- Si tu automatización depende de macros o Apps Script: la ayuda solo dice que VBA y las macros pueden no ser compatibles.
- Si la hoja es tan grande que el conjunto de datos no cabe en la ventana de contexto: divide por pestañas o trabaja en Excel.
- Si tu administrador de Workspace bloquea complementos del Marketplace, o en Enterprise el complemento sigue deshabilitado por defecto.
- Si la hoja tiene nóminas, datos de clientes sin autorización o datos bancarios: revisa antes qué permisos concede el complemento.
- Si solo te hace falta una fórmula suelta: el chat normal de ChatGPT o una función de celda de Google pueden bastar.

<table>
  <thead>
    <tr><th>Lo que necesitas</th><th>Herramienta que encaja mejor</th></tr>
  </thead>
  <tbody>
    <tr><td>Una función de IA dentro de la celda</td><td><a href="/posts/gemini-en-google-sheets/">Gemini en Google Sheets</a>: panel y función <code>=AI()</code></td></tr>
    <tr><td>Barra lateral que lea y edite la hoja (beta, de pago)</td><td><a href="/posts/claude-en-google-sheets/">Claude en Google Sheets</a> y su hoja gratuita Claude Sheets</td></tr>
    <tr><td>Historial de chats sincronizado y flujo con Codex</td><td><a href="/posts/chatgpt-en-excel/">ChatGPT en Excel</a>, con el complemento actualizado</td></tr>
    <tr><td>Comparar las cuatro opciones antes de pagar</td><td><a href="/posts/mejor-ia-para-excel/">Mejor IA para Excel</a>: siete pruebas sobre una copia de tu libro</td></tr>
  </tbody>
</table>

## Lista de comprobación antes de usar ChatGPT en Google Sheets

- Confirma que tu plan incluye el complemento (Gratis y Go: uso limitado).
- Instala el complemento cuyo editor es OpenAI.
- Duplica la hoja original y trabaja sobre la copia.
- Si la prueba es con un archivo real, quita antes datos personales.
- Pide primero el plan y después la edición.
- Especifica qué conservar, qué sobrescribir y dónde.
- Usa @ para limitar la petición a una pestaña concreta.
- Revisa a mano los totales de una muestra.
- Revisa fórmulas, citas y celdas modificadas antes de compartir.
- Si administras un espacio con RBAC, habilita «ChatGPT para Excel y Hojas de cálculo de Google».

## Preguntas frecuentes

**¿ChatGPT en Google Sheets es gratis?**
Sí, con límites. Gratis y Go tienen acceso con límites de uso; Plus y Pro dependen del límite del plan; Business, Enterprise, Edu y K-12 usan créditos y condiciones del plan. La prueba gratuita para Business, Enterprise, Edu y K-12 terminó el 2 de junio de 2026.

**¿Por qué no me aparece ChatGPT en Extensiones?**
Porque falta instalarlo desde Google Workspace Marketplace o porque la cuenta con la que iniciaste sesión no tiene un plan compatible. En organizaciones con RBAC, el administrador tiene que habilitarlo en Configuración del área de trabajo &gt; Permisos y roles.

**¿Los chats de Google Sheets aparecen en mi historial de ChatGPT?**
No. En Hojas de cálculo de Google los chats y los datos de la hoja no se sincronizan con ChatGPT y se almacenan localmente en tu dispositivo. La actualización que sincroniza el historial se aplica al complemento de Excel, no a Sheets.

**¿ChatGPT para Google Sheets usa mi memoria de ChatGPT?**
No. La ayuda dice que los chats de la hoja no tienen acceso a la memoria de ChatGPT: si necesitas contexto, escríbelo en la petición.

**¿Puede buscar en la web dentro de la hoja?**
Sí. La ayuda dice que ChatGPT para Excel y Google Sheets puede buscar información en la web para incorporarla a tu libro.

**¿Funciona con macros o Apps Script?**
La ayuda solo dice que funciones como VBA y las macros pueden no ser totalmente compatibles; no promete compatibilidad con las macros de Hojas de cálculo. Prueba en una copia antes de depender de ello.

**¿Se puede usar en todo el mundo y en español?**
La ayuda dice que está disponible en todo el mundo, y la versión en español incluye peticiones de ejemplo en español.

**¿Qué pasa con mis datos si trabajo en una empresa?**
En Business, Enterprise, Edu y Teachers, los datos compartidos con ChatGPT no se usan para mejorar los modelos de forma predeterminada. Enterprise añade residencia de datos e inferencia donde esté disponible, gestión de claves empresariales y RBAC; los prompts y las respuestas están disponibles en la API de cumplimiento normativo.

## Para cerrar

ChatGPT en Google Sheets sirve para trabajar sobre la hoja abierta sin cambiar de pestaña: crear una pestaña, explicar una fórmula o limpiar datos. Lo que no hace es sincronizar el historial ni usar la memoria de ChatGPT, y la página en español todavía lo presenta como beta. Instálalo, trabaja sobre una copia y revisa lo que cambia.

Si quieres el mismo complemento dentro de Excel, [ChatGPT en Excel](/posts/chatgpt-en-excel/) cuenta cómo instalarlo y qué cambió el 19 de diciembre. Para la comparación con la extensión de Anthropic en la misma hoja, [Claude en Google Sheets](/posts/claude-en-google-sheets/) separa la beta de pago de Claude Sheets, que es gratis. Si lo que buscas es una función dentro de la celda, [Gemini en Google Sheets](/posts/gemini-en-google-sheets/) explica qué plan incluye `=AI()`. Y si todavía dudas entre herramientas antes de pagar otra suscripción, [mejor IA para Excel](/posts/mejor-ia-para-excel/) propone siete pruebas para hacer sobre tu propio libro. Para usar el complemento con varias personas del equipo, [ChatGPT Business](/posts/chatgpt-business/) repasa las licencias Estándar y Premium, sus límites y su precio.

*Última verificación: 29 de diciembre de 2026.*
