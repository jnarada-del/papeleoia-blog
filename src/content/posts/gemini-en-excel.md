---
title: "Gemini en Excel: ¿existe un complemento oficial? cómo usarlo (2026)"
description: "Gemini no tiene complemento oficial dentro de Excel: cómo usar Gemini con un .xlsx desde Hojas de cálculo o la app, planes incluidos y alternativas."
pubDate: 2026-12-31
category: "Excel y Automatización"
tags:
  - gemini
  - excel
  - hojas de calculo
  - complemento
  - ia
  - verificacion
heroImage: "/images/hero-gemini-excel.jpg"
draft: false
---

Buscas el botón de Gemini dentro de Excel y no está. La respuesta corta: a 31 de diciembre de 2026 Google no tiene un complemento oficial de Gemini para Microsoft Excel; Gemini para hojas de cálculo vive dentro de Hojas de cálculo de Google. Para usar Gemini con un archivo .xlsx hay dos caminos oficiales (guardarlo como hoja de cálculo de Google o subirlo a la app de Gemini), además de una muestra de código de Google Cloud y complementos de terceros que no son productos de Google.

Aquí separamos qué es oficial de qué no, qué planes lo incluyen, qué límites tiene y qué páginas oficiales se contradicen.

*Última verificación: 31 de diciembre de 2026, con la ayuda de Gemini en Hojas de cálculo (14356410), la función AI (15877199), los archivos adjuntos de Gemini (14903178), los planes (13952129 y 16275805), el repositorio GoogleCloudPlatform/gemini-for-microsoft-365 y la ayuda de Copilot en Excel consultadas ese día.*

## Respuesta rápida: ¿hay Gemini en Excel?

No. A 31 de diciembre de 2026 no existe un complemento oficial de Gemini dentro de Microsoft Excel: Gemini se integra en Hojas de cálculo de Google (panel lateral, =AI() o =Gemini() y Build o canvas). Lo que se presenta como «Gemini en Excel» es un complemento de terceros, una macro con tu clave de API o una muestra de código de Google Cloud.

Cinco cosas que se llaman parecido:

<table>
  <thead>
    <tr><th>Nombre</th><th>Quién lo hace</th><th>Dónde funciona</th><th>Qué es y qué necesitas</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Gemini en Hojas de cálculo de Google</strong></td><td>Google</td><td>Hojas de cálculo de Google (web), no en Excel</td><td>Integración oficial: panel «Pregunta a Gemini», función <code>=AI()</code> y creación o edición de hojas. Requiere plan apto de Google o de Workspace</td></tr>
    <tr><td><strong>App de Gemini con un archivo adjunto</strong></td><td>Google</td><td>gemini.google.com (web) y app en Android o iOS</td><td>Subes una copia del .xlsx para analizarla, resumirla o hacer gráficos. No edita el libro que tienes abierto</td></tr>
    <tr><td><strong>Repositorio «Gemini for Microsoft 365»</strong></td><td>Google Cloud (GitHub)</td><td>Complemento de muestra para Word, PowerPoint, Excel y Outlook</td><td>Muestra de código abierto del 5 de noviembre de 2026. El propio README dice que no es un producto de Google oficialmente soportado</td></tr>
    <tr><td><strong>Complementos de terceros</strong></td><td>Empresas como Talarian (Autosheet) u OpenDocBot</td><td>Complemento dentro de Excel</td><td>Usan modelos de Gemini (y de otros proveedores) con su cuenta o tu clave de API. No son de Google</td></tr>
    <tr><td><strong>Macros VBA con una clave de API</strong></td><td>Plantillas de terceros</td><td>Excel de escritorio para Windows</td><td>Llaman a la API de Gemini desde una función. Puedes pagar las llamadas y exponer la clave si compartes el archivo</td></tr>
  </tbody>
</table>

Si lo que necesitas es un asistente dentro de Excel, la opción oficial de Microsoft es Copilot en Excel; OpenAI tiene el complemento ChatGPT para Excel y Anthropic, Claude para Excel.

![Ilustración isométrica de una cuadrícula de hoja de cálculo de arcilla y cuatro caminos que salen hacia paneles y fichas de IA.](/images/post-gemini-excel-rutas.jpg)

## ¿Por qué no aparece Gemini en Excel?

Porque Gemini en hojas de cálculo se diseñó para archivos nativos de Hojas de cálculo de Google. La ayuda oficial lo dice: «Esta función va mejor con archivos nativos de Hojas de cálculo de Google. Para usar las funciones de Gemini en un archivo de Excel (.xlsx), selecciona Archivo > Guardar como hoja de cálculo de Google».

No es un botón oculto ni un problema de licencia: con un .xlsx abierto en Excel no hay panel de Gemini que abrir. La lista de funciones de Workspace con Gemini recorre Gmail, Calendar, Chat, Documentos, Drive, Formularios, Meet, Hojas de cálculo, Presentaciones, Vids y Google Pics; Excel no aparece.

## ¿Qué IA sí funciona dentro de Excel en 2026?

<table>
  <thead>
    <tr><th>Herramienta</th><th>Compañía</th><th>Dónde funciona</th><th>Planes o requisitos</th><th>Qué esperar</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Gemini en Hojas de cálculo</strong></td><td>Google</td><td>Hojas de cálculo de Google (computadora)</td><td>Google AI Pro o Ultra; Workspace Business Standard o Plus, Enterprise Standard o Plus; Experiments</td><td>Panel lateral, <code>=AI()</code>, análisis, tablas, gráficos y creación de hojas. No existe en Excel</td></tr>
    <tr><td><strong>Copilot en Excel</strong></td><td>Microsoft</td><td>Excel en Windows, Mac y web (modos editar, plan y chat); iPad, iPhone y Android con modos limitados</td><td>Microsoft 365 Personal o Familia con créditos de IA, Microsoft 365 Premium, Copilot comercial o plan empresarial apto para Copilot Chat</td><td>Edita el libro, genera fórmulas, tablas dinámicas, gráficos y busca en la web. Admite modelos GPT y Claude</td></tr>
    <tr><td><strong>ChatGPT para Excel</strong></td><td>OpenAI</td><td>Complemento en Excel de escritorio y web</td><td>Gratis y Go con uso limitado; Plus, Pro, Business, Enterprise, Edu y K-12</td><td>Crea y edita hojas, explica fórmulas y, en la versión nueva de diciembre, sincroniza el historial</td></tr>
    <tr><td><strong>Claude para Excel</strong></td><td>Anthropic</td><td>Complemento en Excel web, Windows y Mac</td><td>Pro, Max, Ultra, Team o Enterprise; Excel 2016 o 2019 perpetuo no</td><td>Panel lateral que cita celdas, corrige cálculos y edita valores sin romper fórmulas</td></tr>
  </tbody>
</table>

La diferencia práctica: Copilot, ChatGPT y Claude trabajan sobre el libro abierto; Gemini necesita que la hoja esté en Google. Si el archivo tiene que seguir en Excel, hoy el camino oficial pasa por uno de esos tres asistentes. Si estás dispuesto a trabajar en una copia de Google, Gemini te cubre casi lo mismo.

## Ruta oficial 1: convertir el .xlsx a Hojas de cálculo y usar Gemini

La forma oficial de usar Gemini con datos de Excel es convertir el archivo a hoja de cálculo de Google: abre el .xlsx en Drive, elige Archivo > Guardar como hoja de cálculo de Google y trabaja en la copia nueva. El archivo original no se modifica.

1. Sube el .xlsx a Google Drive o ábrelo desde ahí con doble clic.
2. En Hojas de cálculo, elige Archivo > Guardar como hoja de cálculo de Google. Se crea una copia nativa en la misma carpeta.
3. Abre la copia y pulsa Pregunta a Gemini, arriba a la derecha. Atajos: Ctrl + Alt + N para resumir y Ctrl + Alt + G para pedir una fórmula en Windows y ChromeOS; en Mac, ⌘ + Ctrl + N y ⌘ + Ctrl + G.
4. Escribe la petición y pulsa Intro. Para conservar el resultado, pulsa Insertar: el historial del panel se pierde si recargas, cierras el archivo o te quedas sin conexión.
5. Con varias pestañas, marca en el menú del panel solo las que quieras usar; Restablecer todas las fuentes las vuelve a seleccionar todas.
6. Para texto o clasificación en columna, escribe =AI("petición", A2) o =Gemini("petición", A2), selecciona las celdas y pulsa Generar e insertar; Actualizar e insertar refresca el resultado.
7. Para volver a Excel, usa Archivo > Descargar > Microsoft Excel (.xlsx) o Archivo > Enviar por correo electrónico como archivo adjunto > Microsoft Excel.

En la copia, Gemini crea tablas, fórmulas, análisis y gráficos, y aplica formato condicional, tablas dinámicas, desplegables, filtros, búsqueda y sustitución o relleno de rangos. Con Build crea una hoja nueva o completa una tarea de principio a fin; con Sheets canvas convierte los datos en una miniaplicación interactiva que actualiza la hoja.

### Lo que conviene saber antes de convertir

- Google recomienda convertir cuando el conjunto tiene 20 millones de celdas o menos. Si supera esa cifra, usas el complemento Hyperion o gráficos poco habituales (pirámide 3D, circulares con subgráficos), conviene seguir en Excel.
- La función AI no ve toda la hoja ni tus archivos de Drive: solo el rango que le pasas. No se puede anidar dentro de otra fórmula.
- «Función AI no disponible» puede deberse a que falta un plan apto, a la configuración del administrador, al idioma de la cuenta o a un límite de generación (tras el límite diario, reintenta tras 24 horas).
- La lista de idiomas de la función AI incluye español (es-419), no español de España; el panel lateral sí admite español.
- Los gráficos generados no se actualizan solos si cambian los datos originales; al insertarlos se crean en una pestaña nueva con sus datos debajo.

![Ilustración isométrica de una cuadrícula grande de celdas de arcilla frente a una tira pequeña resaltada, con un candado, un reloj de arena y un marco de gráfico vacío.](/images/post-gemini-excel-limites.jpg)

## Ruta oficial 2: subir el Excel a la app de Gemini

La app de Gemini acepta hojas de cálculo como archivo adjunto. Gemini lee una copia para responder, resumir o crear gráficos; no edita el .xlsx abierto ni devuelve fórmulas a tu libro.

1. Entra en gemini.google.com en la computadora (o usa la app en Android o iOS).
2. Pulsa Añadir archivos > Subir archivos y elige el .xlsx. Desde Drive, usa Añadir desde Drive; necesitas Historial activado y Google Workspace conectado.
3. Escribe qué quieres y pulsa Enviar. Puedes pedir un resumen, anomalías o un gráfico; el gráfico se edita con Editar y se actualiza con Actualizar.
4. Con cuenta de trabajo, el administrador de Workspace debe tener habilitado el acceso a las aplicaciones en Gemini para usar archivos de Drive.

<table>
  <thead>
    <tr><th>Límite de la app de Gemini (archivo adjunto)</th><th>Qué dice la ayuda</th></tr>
  </thead>
  <tbody>
    <tr><td>Archivos por petición</td><td>Hasta 10 archivos de los tipos admitidos, sujeto a disponibilidad</td></tr>
    <tr><td>Tamaño</td><td>Hasta 100 MB por archivo; los vídeos tienen límites propios (2 GB)</td></tr>
    <tr><td>Ventana de contexto</td><td>32.000 tokens sin plan de IA; 128.000 con Google AI Plus; 1 millón con Google AI Pro o Ultra</td></tr>
    <tr><td>Límites de uso</td><td>Se renuevan cada 5 horas hasta el tope semanal; AI Plus, 2 veces lo estándar; AI Pro, 4 veces; AI Ultra, 5 o 20 veces</td></tr>
    <tr><td>Archivos con conversaciones</td><td>Hay un tope de conversaciones con archivos por periodo y un almacenamiento propio de Gemini, separado del de Drive</td></tr>
  </tbody>
</table>

Desde el 29 de octubre de 2026, la app también genera y previsualiza archivos en el chat: las hojas y tablas se crean en la web y se abren en Hojas de cálculo de Google. Sirve para partir de cero, no para rescatar tu libro de Excel.

## El repositorio «Gemini for Microsoft 365» de Google: qué es y qué no es

Es una muestra de código abierto de Google Cloud en GitHub (GoogleCloudPlatform/gemini-for-microsoft-365, creada el 5 de noviembre de 2026, licencia Apache 2.0) que integra Gemini mediante Discovery Engine en Word, PowerPoint, Excel y Outlook. No es un producto de Google soportado: el README lo califica de demostración y arquitectura de referencia y avisa de que no está pensado para producción sin una revisión de seguridad independiente.

Pide Google Cloud SDK, Node.js 18+, Python 3.10+, una aplicación en Microsoft Entra ID, servicios de Cloud Run y un proyecto de Gemini Enterprise o Discovery Engine. El complemento se instala subiendo un manifiesto XML en Office en la web o desde el centro de administración de Microsoft 365. A finales de diciembre tenía 6 estrellas, 2 bifurcaciones y 11 incidencias abiertas.

Sirve a equipos de ingeniería que quieran un piloto con Gemini Enterprise dentro de Microsoft 365; no es un complemento que se instale desde una tienda para una cuenta de Gemini o Workspace.

## Complementos de terceros: Autosheet, OpenDocBot y macros con tu clave

Si necesitas Gemini dentro de Excel sí o sí, existen complementos de terceros que ofrecen modelos de Google. Ninguno es de Google: cada uno tiene sus permisos, su precio y su tratamiento de datos.

<table>
  <thead>
    <tr><th>Opción</th><th>Quién la hace</th><th>Cómo se instala</th><th>Modelos y planes</th><th>Datos y límites</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Autosheet</strong> (GPT for Excel – Autosheet)</td><td>Talarian</td><td>Microsoft Marketplace; Excel 2016 o posterior en Mac, Windows y web</td><td>Modelos de OpenAI, Anthropic, Google Gemini, Perplexity y Parallel; suscripción por asiento con uso incluido y créditos extra</td><td>Según la certificación de Microsoft, guarda datos de autenticación en EE. UU. y comparte datos con terceros o subprocesadores. El fabricante dice que no entrena con tus datos</td></tr>
    <tr><td><strong>OpenDocBot</strong></td><td>OpenDocBot</td><td>Inicio > Complementos en Excel, Word o PowerPoint</td><td>Preajuste de Google Gemini con tu clave de Google AI Studio y el modelo que elijas</td><td>Según el fabricante: sin servidor intermedio, gratis para particulares y equipos de hasta 30 usuarios, con modo de aprobación humana y modo de sugerencias en comentarios</td></tr>
    <tr><td><strong>Macros VBA con la API de Gemini</strong></td><td>Plantillas como la de pythonandvba</td><td>Importar módulos y guardar como complemento .xlam</td><td>Clave de Google AI Studio; cada recálculo es una solicitud a la API</td><td>Solo Excel de escritorio para Windows; no funciona en Mac ni en la web; no es un producto de Google</td></tr>
  </tbody>
</table>

Autosheet añadió Gemini 4 Neon y Gemini 4 Hydrogen el 1 de diciembre de 2026 y Gemini Helium el 23 de diciembre. Su página de benchmark dice que supera a Claude, ChatGPT, Copilot y Gemini, pero es una prueba del propio fabricante, no independiente. Que un complemento esté certificado por Microsoft no lo convierte en producto de Google: la ficha de certificación recoge la información que aporta el desarrollador.

## ¿Es gratis? Qué plan necesitas para cada ruta

Gemini en Hojas de cálculo no es gratis en cuenta personal: exige Google AI Pro o Google AI Ultra. Google AI Plus no incluye Hojas de cálculo; en Workspace, las funciones aparecen en Business Standard o Plus y Enterprise Standard o Plus, no en Business Starter ni Enterprise Starter. La app de Gemini con archivos adjuntos sí es gratis, con límites estándar.

<table>
  <thead>
    <tr><th>Cuenta o plan</th><th>¿Gemini en Hojas de cálculo?</th><th>Qué conviene saber</th></tr>
  </thead>
  <tbody>
    <tr><td>Cuenta personal sin plan</td><td>No para el panel; Build y canvas, hasta 3 veces al mes según la ayuda</td><td>La ayuda en inglés dice «might be able to»: no está garantizado en todas las cuentas</td></tr>
    <tr><td>Google AI Plus</td><td>No</td><td>Incluye Gemini en Gmail; la tabla de planes deja Hojas de cálculo fuera</td></tr>
    <tr><td>Google AI Pro</td><td>Sí</td><td>Incluye panel, función AI, Build y canvas; límites de uso</td></tr>
    <tr><td>Google AI Ultra</td><td>Sí</td><td>Límites más altos y contexto de 1 millón de tokens en la app</td></tr>
    <tr><td>Workspace Business Starter o Enterprise Starter</td><td>No aparece en la tabla</td><td>No forma parte de las ediciones que listan las funciones de Hojas de cálculo</td></tr>
    <tr><td>Workspace Business Standard o Plus; Enterprise Standard o Plus</td><td>Sí</td><td>Requiere que el administrador tenga activadas las funciones inteligentes</td></tr>
    <tr><td>Google Workspace Experiments</td><td>Sí</td><td>Programa de pruebas para cuentas personales y de organizaciones</td></tr>
  </tbody>
</table>

La ayuda de Workspace con Gemini pide 18 años o más; en la app de Gemini con un plan de IA de Google, 13 años en la mayoría de países y 18 en el EEE, Reino Unido y Suiza. Si tu organización lo permite, puedes desactivar algunas funciones de IA desde la consola de administración.

## Qué cambió en 2026 (cronología)

<table>
  <thead>
    <tr><th>Fecha</th><th>Cambio</th></tr>
  </thead>
  <tbody>
    <tr><td>27 de enero</td><td>Microsoft anuncia la disponibilidad general del modo agente de Copilot en Excel para Windows y Mac, tras la web</td></tr>
    <tr><td>22 de abril</td><td>Gemini en Hojas de cálculo aprende a crear y editar hojas completas (Build); lanzamiento en EE. UU. y solo en inglés</td></tr>
    <tr><td>18 de junio</td><td>Build y edición de hojas completas llegan a 28 idiomas más, entre ellos español</td></tr>
    <tr><td>13 de agosto</td><td>Llega Sheets canvas, una miniaplicación interactiva sobre los datos de la hoja (web, inglés)</td></tr>
    <tr><td>20 y 28 de octubre</td><td>La función AI añade citas web por celda y amplía la capacidad a 3.000 celdas por petición</td></tr>
    <tr><td>29 de octubre</td><td>La app de Gemini genera, previsualiza y edita archivos en el chat; las hojas se abren en Hojas de cálculo</td></tr>
    <tr><td>5 de noviembre</td><td>Google Cloud publica el repositorio de muestra gemini-for-microsoft-365 en GitHub</td></tr>
    <tr><td>2 y 7 de diciembre</td><td>Sheets canvas se expande a 28 idiomas más, entre ellos español</td></tr>
    <tr><td>18 de diciembre</td><td>Gemini Helium llega a Gemini en Workspace, incluida la creación de hojas en Hojas de cálculo</td></tr>
  </tbody>
</table>

## Páginas oficiales que se contradicen (31 de diciembre de 2026)

Estas son las diferencias que encontramos entre páginas oficiales ese día:

<table>
  <thead>
    <tr><th>Punto</th><th>Qué dice una página</th><th>Qué dice otra</th></tr>
  </thead>
  <tbody>
    <tr><td>El repositorio de Google</td><td>Se titula «Gemini for Microsoft 365 (Word, PowerPoint, Excel, Outlook)» y se presenta como complemento empresarial</td><td>El propio README dice: «This is not an officially supported Google product» y que es solo demostración y arquitectura de referencia</td></tr>
    <tr><td>Planes de Workspace</td><td>La página de producto de Gemini en Hojas de cálculo dice que las funciones de IA premium «ahora se incluyen en los planes de Google Workspace»</td><td>La tabla de funciones (13952129) solo lista Business Standard o Plus y Enterprise Standard o Plus; Starter no aparece</td></tr>
    <tr><td>Abrir un .xlsx en Hojas de cálculo</td><td>La ayuda de Excel y Hojas de cálculo (9331167) explica que puedes editar un .xlsx en Hojas de cálculo y que los cambios se guardan en el formato original de Excel</td><td>La ayuda de Gemini (14356410) pide que, para usar Gemini en un .xlsx, lo guardes como hoja de cálculo de Google</td></tr>
    <tr><td>Celdas por petición de la función AI</td><td>La ayuda de la función AI (15877199) dice que solo se generan las 350 primeras celdas seleccionadas</td><td>El blog de actualizaciones de Workspace (28 de octubre) habla de capacidad ampliada a 3.000 celdas por petición</td></tr>
    <tr><td>Google AI Plus</td><td>Las preguntas frecuentes de los planes de Google One dicen que Plus incluye «Gemini en Gmail y otros productos»</td><td>La página de ventajas de AI Plus solo nombra Gemini en Gmail y la tabla de funciones de Workspace reserva Hojas de cálculo a AI Pro y Ultra</td></tr>
    <tr><td>Foro de la comunidad</td><td>Una respuesta de experto de producto en el foro de soporte de Gemini (11 de agosto) recomienda instalar complementos de terceros de la tienda de Microsoft para usar Gemini dentro de Excel</td><td>La ayuda oficial no anuncia complemento de Excel y remite a Hojas de cálculo; el propio foro avisa de que el contenido puede no estar verificado</td></tr>
    <tr><td>El complemento Autosheet</td><td>La ficha de Microsoft Learn mantiene el nombre «GPT for Excel Word – Autosheet» y la fecha de actualización del 17 de junio</td><td>El fabricante renombró el producto el 22 de octubre y sus notas de versión de diciembre ya lo llaman «GPT for Excel – Autosheet»</td></tr>
  </tbody>
</table>

Si dos páginas oficiales no coinciden, guíate por lo que veas en tu cuenta y por la ayuda más reciente.

## Un prompt para copiar y cómo revisar la fórmula

Cuando pidas una fórmula para Excel, di la versión, el idioma y el separador de tu país; pruébala en una copia.

```prompt
Actúa como asistente de hojas de cálculo. Quiero una fórmula de Excel, no un script.
Versión e idioma: Microsoft Excel 365 en español, interfaz en español, separador de argumentos punto y coma (;).
Separador decimal: coma.
Objetivo: [describe qué quieres calcular o filtrar].
Datos reales: columnas y rangos [A2:D500].
Entrega: la fórmula en una línea, la explicación de cada argumento y los supuestos.
Si hay celdas vacías, números guardados como texto o errores, dímelo en lugar de inventar.
No inventes cifras: si falta un dato, escribe «falta confirmar».
Al final, dime cómo comprobar el resultado con una fila de prueba.
```

Lista de control antes de confiar en el resultado:

- Duplica el archivo y trabaja en la copia.
- Comprueba si tu Excel usa coma o punto y coma como separador.
- Revisa el separador decimal y el formato de fechas de tu país.
- Verifica que los rangos cubren todas las filas y columnas.
- Contrasta sumas y porcentajes con una tabla dinámica o con FILTER.
- Prueba la fórmula en 5 o 10 filas antes de arrastrarla.
- Genera por lotes de 350 celdas si el límite de la función AI te corta.
- Inserta cada resultado en la hoja antes de cerrar o recargar el panel.
- En un complemento de terceros, revisa el fabricante, los permisos y a dónde van los datos.

## ¿Cuándo no conviene usar Gemini para Excel?

- Si el libro supera los 20 millones de celdas, usa Hyperion o gráficos poco comunes: Google recomienda seguir en Excel.
- Si dependes de macros, complementos o formatos que no quieres convertir: usa un asistente que trabaje dentro de Excel.
- Si el archivo no puede salir de tu organización: evita subirlo a la app de Gemini o a complementos de terceros y trabaja en la hoja de Google dentro del entorno gestionado.
- Si necesitas que la función AI respete el español de España: la lista oficial solo incluye español (es-419).
- Si buscas una fórmula puntual: basta un chat normal y pegar el resultado en una copia.

## Preguntas frecuentes

**¿Hay Gemini en Excel?**
No como complemento oficial de Google. Gemini está integrado en Hojas de cálculo de Google; con un .xlsx hay que guardarlo como hoja de cálculo de Google o subirlo a la app de Gemini.

**¿Cómo activo Gemini en Excel?**
No hay botón en Excel. Con plan apto, abre el .xlsx en Hojas de cálculo de Google, guárdalo como hoja de cálculo de Google y usa el panel Pregunta a Gemini o =AI(). Si tienes que quedarte en Excel, usa Copilot, ChatGPT para Excel o Claude para Excel.

**¿Gemini en Excel es gratis?**
No existe una versión oficial gratuita dentro de Excel. Gemini en Hojas de cálculo pide Google AI Pro o Ultra, o Business Standard o Plus y Enterprise Standard o Plus en Workspace. La app de Gemini con archivos adjuntos es gratis con límites estándar.

**¿Puedo abrir un .xlsx en Hojas de cálculo y usar Gemini sin convertirlo?**
La ayuda pide, para un .xlsx, Archivo > Guardar como hoja de cálculo de Google; funciona mejor con archivos nativos.

**¿Gemini puede editar mi .xlsx sin convertirlo?**
No. La app de Gemini analiza una copia y no modifica el libro abierto; los complementos de terceros sí escriben en tu libro, bajo su propio fabricante.

**¿Qué es el repositorio gemini-for-microsoft-365?**
Una muestra de código de Google Cloud para integrar Gemini Enterprise en Word, PowerPoint, Excel y Outlook; requiere Google Cloud, Cloud Run, Discovery Engine y Microsoft Entra ID. No es un producto de Google soportado.

**¿La función =AI() funciona en español?**
Está listada para español (es-419), no español de España; el panel lateral sí admite español. Si aparece «Función AI no disponible», revisa el idioma de la cuenta y la configuración del administrador.

**¿Qué alternativa oficial tengo si quiero quedarme en Excel?**
Copilot en Excel, ChatGPT para Excel y Claude para Excel. Los tres trabajan sobre el libro abierto; sus planes y límites están en las guías enlazadas.

Si quieres ver la ruta completa en Hojas de cálculo, [Gemini en Google Sheets](/posts/gemini-en-google-sheets/) repasa activación, planes y límites; [Claude en Excel](/posts/claude-en-excel/) y [ChatGPT en Excel](/posts/chatgpt-en-excel/) explican los complementos oficiales que sí viven dentro de Excel; y [mejor IA para Excel](/posts/mejor-ia-para-excel/) propone siete pruebas antes de pagar otra licencia. Para el asistente de Microsoft dentro de Excel, [Copilot en Excel](/posts/copilot-en-excel/) repasa los tres modos, los modelos GPT y Claude y los límites técnicos.

*Última verificación: 31 de diciembre de 2026.*
