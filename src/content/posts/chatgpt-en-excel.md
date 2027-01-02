---
title: "ChatGPT en Excel: complemento oficial, cómo usarlo y límites (2026)"
description: "ChatGPT en Excel es oficial: cómo instalar el complemento, qué planes lo incluyen, qué no puede hacer y cómo revisar las cifras antes de fiarte."
pubDate: 2026-12-20
category: "Excel y Automatización"
tags:
  - chatgpt
  - excel
  - complemento
  - ia
  - hojas de calculo
heroImage: "/images/hero-chatgpt-excel.jpg"
draft: false
---

Tienes Excel abierto, pagas ChatGPT y alguien te dijo que la IA ya vive dentro de la hoja. Buscas el botón, no está. La respuesta corta: ChatGPT funciona en Excel mediante un complemento oficial que hay que añadir desde el Marketplace de Microsoft; no viene instalado y no es lo mismo que Copilot.

En diciembre OpenAI actualizó la ayuda y empezó a desplegar una nueva versión del complemento de Excel. Eso cambia dos cosas que las guías antiguas cuentan al revés: el historial y la conexión con Codex. Esta guía recoge cómo instalarlo, qué planes lo incluyen, qué límites tiene y cómo comprobar las cifras.

*Última verificación: diciembre de 2026. Los planes, los menús y el reparto de funciones cambian con frecuencia; si algo no aparece como dice esta guía, contrasta con la ayuda oficial antes de asumir que está roto.*

## Respuesta rápida: ¿qué es ChatGPT en Excel y cómo se usa?

ChatGPT para Excel es un complemento oficial de OpenAI que se abre como barra lateral dentro de Excel, tanto en la versión de escritorio como en la web. Se instala desde **Inicio → Complementos**, buscando ChatGPT, y se abre después desde la cinta de opciones con la misma cuenta de ChatGPT que ya usas.

No es un asistente separado ni un chat externo: por la barra lateral pueden crearse hojas desde cero, leer varias pestañas, explicar fórmulas, corregir errores y actualizar datos en lenguaje natural. La misma ayuda aclara que ChatGPT para Excel y ChatGPT para Hojas de cálculo de Google son dos herramientas independientes, aunque resuelven tareas parecidas.

Antes de instalar, conviene separar cuatro cosas que se llaman parecido:

<table>
  <thead>
    <tr><th>Herramienta</th><th>Quién la hace</th><th>Dónde vive</th><th>Qué necesitas</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>ChatGPT para Excel</strong></td><td>OpenAI</td><td>Complemento en Excel (escritorio y web)</td><td>Cuenta de ChatGPT con plan compatible; Gratis y Go, con uso limitado</td></tr>
    <tr><td><strong>Copilot en Excel</strong></td><td>Microsoft</td><td>Integrado en Excel</td><td>Licencia o plan de Microsoft 365 con Copilot</td></tr>
    <tr><td><strong>Gemini en Hojas de cálculo</strong></td><td>Google</td><td>Hojas de cálculo de Google</td><td>Plan apto de Google o de Workspace; la cuenta gratuita tiene un uso muy limitado</td></tr>
    <tr><td><strong>GPT for Excel y similares</strong></td><td>Empresas terceras</td><td>Otros complementos de Excel y Sheets</td><td>Cuenta aparte de esa empresa; no es OpenAI</td></tr>
  </tbody>
</table>

## ¿Cuánto cuesta y qué planes lo incluyen?

La ayuda oficial dice que está disponible en todo el mundo para Gratis, Go, Plus, Pro, Business, Enterprise, ChatGPT Edu y K-12. **Gratis y Go tienen uso limitado**; Plus y Pro están sujetos a los límites de su plan, y en Business, Enterprise y Edu funciona según los créditos contratados.

No repito los importes porque cambian por país y temporada: están en la página de planes de OpenAI. El periodo de prueba gratuito para Business, Enterprise, Edu y K-12 terminó el **2 de junio de 2026**.

Las dos páginas oficiales no dicen lo mismo: la del producto todavía se presenta como «versión beta» para Plus, Pro, Business, Enterprise, Edu y K-12, mientras la ayuda reciente añade Gratis y Go. Si dependes de un área de trabajo, prueba primero y pregunta por el estado de tu cuenta.

<table>
  <thead>
    <tr><th>Plan</th><th>Qué esperar con el complemento</th><th>Lo que conviene revisar</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis y Go</td><td>Acceso con límites de uso</td><td>Reserva las tareas largas para cuando no tengas una entrega encima</td></tr>
    <tr><td>Plus y Pro</td><td>Acceso sujeto a los límites del plan; las tareas de hoja consumen la misma cuota que ChatGPT y Codex</td><td>Los libros grandes y las ediciones de varios pasos gastan más cuota</td></tr>
    <tr><td>Business (autoservicio)</td><td>Cuota compartida en los asientos Standard y Premium elegibles; propietarios y administradores pueden fijar límites de gasto</td><td>Solo el propietario puede comprar créditos del área de trabajo</td></tr>
    <tr><td>Enterprise, Edu y K-12</td><td>Según los créditos o límites del plan; los administradores habilitan el complemento y el acceso por roles</td><td>En Enterprise el complemento viene desactivado por defecto</td></tr>
  </tbody>
</table>

## ¿Cómo se instala ChatGPT en Excel en tres pasos?

El camino normal sirve para Excel de escritorio y para la web:

1. Abre Microsoft Excel.
2. Ve a **Inicio → Complementos**, busca **ChatGPT** y añádelo.
3. Ábrelo desde la cinta e inicia sesión con la cuenta de ChatGPT de tu plan.

Si tu empresa no puede acceder a Microsoft Store, un administrador de Microsoft 365 puede desplegarlo con un archivo de manifiesto XML. En Hojas de cálculo de Google se instala desde Google Workspace Marketplace y se abre desde **Extensiones**.

Con el cambio de diciembre, cuando tengas la versión actualizada, los chats nuevos de Excel aparecerán en tu historial de ChatGPT. Si no los ves ahí, sigues en la versión clásica, que sigue funcionando. La actualización no afecta a Hojas de cálculo de Google.

## ¿Qué puede hacer dentro de tu hoja?

La ayuda oficial resume las funciones en tres: crear hojas desde cero, hacer preguntas sobre hojas existentes y actualizarlas en lenguaje natural. Con libros de varias pestañas lee fórmulas, referencias y supuestos; según la página del producto, explica lo que hace, enlaza las celdas que consulta, conserva fórmulas y formato y pide permiso antes de modificar.

Estos son los usos que la propia documentación propone, con una idea de lo que se le puede pedir en cada caso:

<table>
  <thead>
    <tr><th>Tarea</th><th>Cómo pedírselo</th><th>Qué revisar después</th></tr>
  </thead>
  <tbody>
    <tr><td>Empezar una hoja</td><td>«Crea un presupuesto mensual con formato, categorías, totales y gráficos»</td><td>Que las categorías y las fórmulas de total coincidan con lo que usas</td></tr>
    <tr><td>Arreglar un error</td><td>«¿Por qué aparece un error en la celda B145? Explica la cadena de fórmulas y propón una solución»</td><td>Que la fórmula propuesta dé el mismo resultado que conoces a mano</td></tr>
    <tr><td>Resumir varias pestañas</td><td>«Resume las tendencias de estas tres pestañas y destaca cualquier dato inusual»</td><td>Que los números citados existan en el libro y no en la respuesta</td></tr>
    <tr><td>Limpiar una hoja</td><td>«Organiza esta hoja: unifica el formato, corrige las etiquetas incoherentes y elimina los duplicados»</td><td>Que no haya perdido filas válidas al eliminar duplicados</td></tr>
    <tr><td>Cambiar supuestos</td><td>«Actualiza esta tabla para reflejar los nuevos supuestos y después enumera exactamente qué ha cambiado»</td><td>Que la lista de cambios coincida con las celdas tocadas</td></tr>
    <tr><td>Comparar escenarios</td><td>«Crea una nueva pestaña de escenarios que compare el escenario base, el optimista y el pesimista»</td><td>Que cada escenario use de verdad tus datos y no valores inventados</td></tr>
  </tbody>
</table>

Dos trucos de la ayuda: menciona pestañas concretas con **@** para centrar la petición, y el complemento puede buscar en la web. Antes de cambios importantes, pide un plan: «Antes de editar, detalla exactamente qué pestañas o rangos vas a modificar».

### El prompt que funciona mejor: qué conservar y qué entregar

Los prompts que fallan suelen decir solo «arréglame esto». Si indicas contexto, qué conservar y qué esperas de vuelta, es menos probable que toque lo que no debía:

```
Tarea: revisa el error de la celda B145 en la hoja «Ventas».
Contexto: el libro tiene tres pestañas: «Datos», «Ventas» y «Resumen».
Qué conservar: no cambies el formato ni el nombre de las columnas.
Antes de editar: enumera las celdas y los rangos que vas a tocar y espera mi confirmación.
Entregable: explica la cadena de fórmulas, propón la fórmula corregida y una forma de comprobarla.
```

![Ilustración de la instalación del complemento: una hoja de cálculo vacía con su barra de herramientas y una pieza de rompecabezas que encaja en el lateral.](/images/post-chatgpt-excel-instalar.jpg)

## Lo nuevo de diciembre de 2026: historial y Codex

Dos cambios recientes no aparecen en las guías publicadas antes de diciembre.

**1. El historial cambia según la versión.** En la versión actualizada de Excel, ChatGPT procesa la solicitud en la nube con el contenido que necesita y los chats nuevos se guardan en el historial de ChatGPT. En la clásica y en Hojas de cálculo de Google, los chats se almacenan de forma local. La página del producto todavía dice que el complemento «funciona por separado del historial»; esa frase describe la versión anterior.

**2. Codex puede trabajar con el libro abierto.** La ayuda describe un flujo nuevo: usar Codex en la app de escritorio para trabajar sobre un libro abierto a través del complemento. Codex puede revisar y actualizar hojas, fórmulas, valores, formato y gráficos, y usar archivos locales si lo pides. Por ahora solo funciona con Microsoft Excel.

Para conectarlo:

- Inicia sesión en el complemento con la misma cuenta de ChatGPT (y el mismo espacio de trabajo) que usas en Codex.
- Abre el libro en Excel y, en la app de ChatGPT, selecciona Codex y menciona **@Microsoft Excel**.
- Revisa los cambios antes de guardar.

Si Codex no lo encuentra, comprueba la cuenta y el espacio de trabajo, activa **Permitir el control de Codex** en el menú (•••) del complemento y mantén abiertos el libro y el panel.

## ¿Qué no puede hacer todavía?

La página del producto enumera las funciones de Excel que aún no están soportadas. Conviene leerlas antes de organizar un flujo alrededor del complemento:

<table>
  <thead>
    <tr><th>Función de Excel</th><th>Estado</th><th>Qué significa en la práctica</th></tr>
  </thead>
  <tbody>
    <tr><td>Office Scripts y Power Query</td><td>No compatibles</td><td>Las consultas y automatizaciones de Power Query se siguen armando a mano</td></tr>
    <tr><td>Tablas dinámicas y modelo de datos</td><td>No compatibles</td><td>Puede proponerte los campos, pero la tabla dinámica real hay que crearla después</td></tr>
    <tr><td>Validación de datos y administrador de rangos con nombre</td><td>No compatibles</td><td>Las listas desplegables y los nombres se configuran fuera del complemento</td></tr>
    <tr><td>Segmentaciones, líneas de tiempo y conexiones externas</td><td>No compatibles</td><td>Los filtros interactivos de un panel se añaden desde Excel</td></tr>
    <tr><td>Gráficos avanzados</td><td>Solo el conjunto admitido</td><td>Si el tipo de gráfico no está soportado, pídelo de otra forma o insértalo tú</td></tr>
    <tr><td>Macros y VBA</td><td>Compatibilidad limitada</td><td>No cuentes con que edite o depure tus macros</td></tr>
    <tr><td>Libros muy grandes</td><td>Pueden no caber completos</td><td>Algunos datos pueden quedar fuera del contexto y el resultado ser parcial</td></tr>
    <tr><td>Memoria de ChatGPT</td><td>No disponible en los chats de hoja</td><td>Tus preferencias guardadas en ChatGPT no se usan dentro del complemento</td></tr>
  </tbody>
</table>

A eso se suman dos avisos de la propia documentación: en la versión clásica de Excel y en Hojas de cálculo de Google, los chats y los datos de la hoja no se sincronizan con ChatGPT; y ChatGPT no es un asesor financiero, jurídico ni fiscal, así que sus respuestas no deben tomarse como consejo.

## ¿Es seguro? Qué pasa con los datos de tu libro

ChatGPT para Excel se ejecuta en Microsoft Excel y el de Google Sheets en Hojas de cálculo, y el uso se rige por tus acuerdos con cada proveedor. Según los términos del Marketplace de Microsoft, **Microsoft puede leer el contenido del libro, los adjuntos y los prompts**. Para responder, OpenAI procesa el prompt, los adjuntos y el contexto relevante de la hoja, y puede conservar algunos registros 30 días por seguridad e integridad.

Antes de subir un libro de la empresa, ten en cuenta:

- Según la página del producto, los datos no se usan para mejorar los modelos en Business, Enterprise, Edu y docentes.
- En Enterprise el complemento viene desactivado por defecto; un administrador lo activa y controla el acceso por roles.
- En la versión actualizada de Excel el procesamiento es en la nube; en la clásica y en Sheets los chats se guardan en el dispositivo y se pueden borrar o descargar en Configuración.

Si el libro tiene datos personales, nóminas o clientes, trabaja sobre una copia, quita nombres y correos antes de la primera prueba y no pegues lo que no harías salir de la empresa.

![Dos hojas de cálculo vacías sobre una mesa, una lupa y fichas de verificación para comprobar las cifras antes de dar por buena una edición.](/images/post-chatgpt-excel-limites.jpg)

## Lista de control antes de confiar en las cifras

- Duplica el archivo antes de la primera edición.
- Pide un plan y léelo antes de aprobar cambios grandes.
- Pide que enumere las pestañas, rangos y celdas que tocó.
- Comprueba una cifra clave filtrando a mano en los datos originales.
- Si el libro es grande, pide el análisis por pestañas.
- Copia como valores lo que ya hayas aprobado.
- Recuerda que tablas dinámicas, Power Query y macros se mantienen fuera.

## ¿Cuándo no vale la pena?

Si la tarea es una regla fija —un `BUSCARV`, un `SI` o una tabla dinámica—, el complemento añade un paso que puede cambiar entre ejecuciones. Tampoco conviene si el libro lo audita otra persona o si trabajas con Excel 2016 o 2019 de licencia permanente: ahí el camino realista es Excel para la web o subir el archivo a un chat fuera de la hoja.

## Preguntas frecuentes

**¿ChatGPT en Excel es gratis?**
Sí, con matices. La ayuda lo incluye en Gratis y Go con uso limitado; Plus y Pro tienen acceso sujeto a los límites de su plan. Para una fórmula de vez en cuando alcanza; para revisar un modelo cada semana, cuenta con la cuota compartida con ChatGPT y Codex.

**¿Es lo mismo que Copilot?**
No. ChatGPT para Excel es un complemento de OpenAI que se instala desde el Marketplace de Microsoft. Copilot es el asistente de Microsoft, integrado en Excel y ligado a una licencia de Microsoft 365.

**¿Sirve en escritorio y en la web?**
Sí. La ayuda indica que el complemento está en Microsoft Excel, en escritorio y en la web, con los mismos pasos desde Inicio → Complementos.

**¿Y en Google Sheets?**
Hay un complemento independiente, que se instala desde Google Workspace Marketplace y se abre desde Extensiones. La actualización de diciembre no se aplica a Sheets y sus chats no se sincronizan con el historial de ChatGPT.

**¿Puede cambiar mi hoja sin avisar?**
La página del producto dice que pide permiso antes de cambiar y conserva fórmulas y formato, pero advierte de que una solicitud poco clara puede borrar o modificar un dato por accidente. Trabaja sobre una copia, pide un plan y revisa las celdas modificadas.

**¿Qué pasa con la privacidad?**
El complemento se rige por los acuerdos de Microsoft o Google. Según los términos del Marketplace, Microsoft puede leer el contenido, los adjuntos y los prompts; OpenAI procesa lo necesario y puede conservar registros 30 días por seguridad. En Business, Enterprise, Edu y docentes no se usan para entrenar por defecto.

**¿Cómo sé si ya tengo la versión actualizada?**
Si los chats nuevos de Excel aparecen en tu historial de ChatGPT, tienes la versión actualizada; si no, sigues en la clásica y el complemento funciona igual, con los chats guardados en el dispositivo.

Si lo que buscas es el equivalente de Microsoft dentro de Excel, el problema habitual es otro: [Copilot en Excel no aparece](/posts/copilot-en-excel-no-aparece/) repasa las causas por licencia y por versión. Para Google Sheets, [Gemini en Google Sheets](/posts/gemini-en-google-sheets/) explica qué plan lo incluye y cómo funciona la función `=AI()`. Y si dudas entre herramientas antes de añadir otra suscripción, [mejor IA para Excel](/posts/mejor-ia-para-excel/) propone siete pruebas para hacer sobre una copia de tu propio libro. Si la tabla que te da ChatGPT se pega toda en una columna, el método está en [cómo pegar una tabla de ChatGPT en Excel](/posts/como-pegar-una-tabla-de-chatgpt-en-excel/). Y si el documento que preparas está en Word, [ChatGPT en Word](/posts/chatgpt-en-word/) sigue los mismos pasos con el mismo complemento de Microsoft. Para diapositivas, [ChatGPT en PowerPoint](/posts/chatgpt-en-powerpoint/) explica qué cambia en esa app, qué planes lo incluyen y por qué el flujo con Codex no está disponible allí. Y si prefieres probar el complemento de Anthropic, [Claude en Excel](/posts/claude-en-excel/) cuenta cómo instalarlo, qué planes lo incluyen y qué cambió en diciembre de 2026. Para su versión en Google Sheets, [Claude en Google Sheets](/posts/claude-en-google-sheets/) reúne la instalación, los planes, los límites y las diferencias entre páginas oficiales. Y para el complemento de OpenAI en la misma hoja, [ChatGPT en Google Sheets](/posts/chatgpt-en-google-sheets/) repasa la instalación, los planes y los límites. Y para Gemini con tus datos de Excel, [Gemini en Excel](/posts/gemini-en-excel/) separa lo oficial de los complementos de terceros. Y si ya tienes Copilot, [Copilot en Excel](/posts/copilot-en-excel/) repasa los tres modos, la licencia que pide y las páginas oficiales que no coinciden.

*Última verificación: diciembre de 2026.*
