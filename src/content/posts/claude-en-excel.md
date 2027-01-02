---
title: "Claude en Excel: complemento oficial, cómo usarlo y límites (2026)"
description: "Claude en Excel es el complemento oficial de Anthropic: cómo instalarlo, qué planes lo incluyen, qué hace, qué falla y cómo revisar las cifras."
pubDate: 2026-12-23
category: "Excel y Automatización"
tags:
  - claude
  - excel
  - complemento
  - ia
  - hojas de calculo
heroImage: "/images/hero-claude-excel.jpg"
draft: false
---

Buscas a Claude dentro de Excel y el botón no está. La respuesta corta: funciona mediante el complemento oficial **Claude for Excel**, que se instala desde Microsoft AppSource como parte de la ficha **Claude for Microsoft 365**. No viene instalado y no funciona con el plan gratuito.

En diciembre de 2026 cambiaron varias piezas: Outlook salió de la beta, Claude Sheets llegó a todos los planes y dos actualizaciones de Office en Windows dejaron a más de uno sin historial. Esta guía reúne instalación, planes, límites y cómo revisar las cifras.

*Última verificación: diciembre de 2026. Los planes, los menús y el reparto de funciones cambian con frecuencia; si algo no aparece como dice esta guía, contrasta con la documentación oficial antes de asumir que está roto.*

## Respuesta rápida: ¿qué es Claude en Excel y cómo se usa?

Claude en Excel es un complemento de Anthropic que abre un panel lateral dentro de Excel (web, Windows y Mac). Ve el libro abierto, responde citando las celdas exactas, corrige errores de cálculo y edita valores sin romper las fórmulas dependientes.

Nació como Claude for Excel y hoy es parte de **Claude for Microsoft 365**, junto con Word, PowerPoint y Outlook. Antes de instalar, separa cuatro cosas que suenan igual:

<table>
  <thead>
    <tr><th>Nombre</th><th>Quién lo hace</th><th>Dónde vive</th><th>Qué necesitas</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Claude for Excel</strong> (dentro de Claude for Microsoft 365)</td><td>Anthropic</td><td>Panel dentro de Excel (web, Windows con Microsoft 365 y Mac)</td><td>Plan de pago (Pro, Max, Ultra, Team o Enterprise) y un Excel compatible</td></tr>
    <tr><td><strong>Claude en el chat</strong> (claude.ai)</td><td>Anthropic</td><td>Conversación con archivo adjunto (.xlsx)</td><td>Cualquier plan, incluido Gratis; devuelve un archivo nuevo</td></tr>
    <tr><td><strong>Claude Sheets</strong></td><td>Anthropic</td><td>Hoja de cálculo dentro de Claude (pestaña Artifacts)</td><td>Todos los planes, incluido Gratis (disponible general desde el 17 de diciembre de 2026)</td></tr>
    <tr><td><strong>Claude for Google Workspace</strong> (beta)</td><td>Anthropic</td><td>Panel dentro de Docs, Sheets y Slides</td><td>Beta para Pro, Max, Ultra, Team y Enterprise; solo archivos nativos de Google</td></tr>
  </tbody>
</table>

Claude Sheets no es el complemento: es una hoja dentro de Claude que importa de Excel y exporta a .xlsx. Claude for Google Workspace trabaja en Google Sheets, no en Excel.

## ¿Claude en Excel es gratis? Qué planes lo incluyen

No. El complemento no tiene precio propio, pero se inicia sesión con una cuenta de Claude de pago y su uso consume los mismos límites del plan. El plan gratuito no lo incluye.

<table>
  <thead>
    <tr><th>Plan de Claude</th><th>¿Incluye Claude for Microsoft 365?</th><th>Qué esperar</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis</td><td>No</td><td>Solo chat con archivo adjunto y Claude Sheets</td></tr>
    <tr><td>Pro</td><td>Sí</td><td>Acceso al complemento; comparte el límite de uso de tu cuenta de Claude</td></tr>
    <tr><td>Max</td><td>Sí</td><td>Más uso que Pro; el mismo complemento</td></tr>
    <tr><td>Ultra</td><td>Sí</td><td>La página de planes lo incluye; la ayuda del complemento todavía no lo nombra</td></tr>
    <tr><td>Team</td><td>Sí</td><td>Asientos Standard o Premium, administración central; el trabajo entre apps viene desactivado por defecto</td></tr>
    <tr><td>Enterprise</td><td>Sí</td><td>Controles de administrador, etiquetas de confidencialidad, Compliance API y uso facturado a tarifa de API</td></tr>
  </tbody>
</table>

Los importes cambian por país y están en la página de planes. Ojo con una discrepancia: la ayuda dice «Pro, Max, Team y Enterprise», la página de planes incluye Ultra y la de producto en español resume «todos los planes de pago». Si tienes Ultra y el panel te deja fuera, escribe a soporte con una captura.

### Si no quieres pagar: qué se puede hacer gratis

El plan gratuito tiene dos caminos: subir el .xlsx a una conversación de Claude (devuelve un archivo nuevo) y Claude Sheets, disponible general desde el 17 de diciembre de 2026. El complemento trabaja sobre el libro abierto; el chat, sobre una copia.

## ¿En qué versiones de Excel funciona (y en cuáles no)?

La ayuda oficial lo dice en la primera pantalla: corre en Excel para la web, en Windows con Microsoft 365 y en Mac, con versiones mínimas concretas.

<table>
  <thead>
    <tr><th>Versión de Excel</th><th>¿Funciona?</th><th>Requisito</th></tr>
  </thead>
  <tbody>
    <tr><td>Excel para la web</td><td>Sí</td><td>Cuenta de Microsoft con acceso a Office en la web</td></tr>
    <tr><td>Excel para Windows con Microsoft 365</td><td>Sí</td><td>Compilación 16.0.13127.20296 o posterior</td></tr>
    <tr><td>Excel para Mac</td><td>Sí</td><td>Versión 16.46 o posterior (compilación 21011600) y macOS 13.3 o posterior</td></tr>
    <tr><td>Excel 2016 o 2019 de licencia permanente o por volumen</td><td>No</td><td>No hay forma de activarlo en esa licencia</td></tr>
    <tr><td>Excel para iPad</td><td>No</td><td>El complemento necesita una función (SharedRuntime) que iPad no ofrece</td></tr>
    <tr><td>Excel para Android</td><td>No</td><td>No está soportado</td></tr>
    <tr><td>Compilaciones antiguas de Microsoft 365</td><td>No</td><td>Actualiza Office antes de culpar al complemento</td></tr>
  </tbody>
</table>

Si tu licencia es Excel 2016 o 2019 de pago único, el complemento no aparecerá nunca: abre el libro en Excel para la web o pásalo por el chat de Claude.

## ¿Cómo se instala Claude en Excel en tres pasos?

1. Abre la ficha **Claude for Microsoft 365** en Microsoft AppSource (la tienda de complementos de Microsoft).
2. Pulsa **Obtenerlo ahora** (Get it now) e instálalo con tu cuenta de Microsoft.
3. Abre Excel, activa el complemento e inicia sesión con tu cuenta de Claude: en Windows, **Inicio → Complementos**; en Mac, **Herramientas → Complementos**.

No hay instalador .exe que descargar: si una web ofrece una «descarga gratis de Claude para Excel», revisa el editor. En la tienda pueden quedar fichas antiguas solo para Excel; la documentación manda a la que cubre Excel, PowerPoint y Word.

### Si es el Excel de tu empresa: instalación centralizada

Un administrador de Microsoft 365 puede distribuirlo a toda la organización o a grupos:

1. Centro de administración → **Configuración → Configuración de la organización → Aplicaciones y servicios de propiedad del usuario**: activar «Permitir que los usuarios accedan a Office Store».
2. **Configuración → Aplicaciones integradas → Complementos**: buscar «Claude for Microsoft 365» y asignarlo.
3. Si la tienda está bloqueada, desplegar con el manifiesto XML de Excel de Anthropic.

Con Microsoft Entra Privileged Identity Management (PIM), la página no reconoce los roles y la instalación falla (problema de Microsoft, identificador 11126536): despliega desde una cuenta con el rol permanente. Si la empresa enruta la IA por Bedrock, Vertex AI, Foundry o una pasarela, hay un camino sin cuentas de Claude con el plugin `claude-for-msft-365-install`; desde el 16 de diciembre también se administra en la Enterprise Admin Console (beta).

![Ilustración de la instalación del complemento: una hoja de cálculo vacía con su barra de herramientas y una pieza de rompecabezas que encaja en el lateral.](/images/post-claude-excel-instalar.jpg)

## ¿Qué puede hacer Claude dentro de tu libro?

La documentación oficial propone estas tareas; así se piden y así se revisan:

<table>
  <thead>
    <tr><th>Tarea</th><th>Cómo pedírselo</th><th>Qué revisar después</th></tr>
  </thead>
  <tbody>
    <tr><td>Entender un modelo</td><td>«Explícame cómo se calcula la celda C42 y qué supuestos lo alimentan»</td><td>Que las celdas citadas sean las correctas y que la cadena de fórmulas exista</td></tr>
    <tr><td>Cambiar supuestos</td><td>«Sube el tipo de descuento al 8 % y actualiza los cálculos dependientes»</td><td>Que los valores anteriores estén en una copia o en el historial de versiones</td></tr>
    <tr><td>Encontrar un error</td><td>«Busca el origen del error #REF! en la hoja Resumen»</td><td>Que la corrección propuesta dé el mismo resultado que conoces a mano</td></tr>
    <tr><td>Crear o rellenar modelos</td><td>«Rellena esta plantilla con un precio de compra de 500 y un apalancamiento de 6x»</td><td>Que no haya valores inventados donde debía usar tus datos</td></tr>
    <tr><td>Operar como en Excel</td><td>«Ordena por importe, filtra las ventas de marzo y aplica formato condicional»</td><td>Que los filtros y el orden no hayan dejado fuera filas válidas</td></tr>
    <tr><td>Traer contexto externo</td><td>Conectores como S&P Global, LSEG, Daloopa o conectores propios (MCP)</td><td>Que la fuente y la fecha del dato coincidan con lo que necesitas</td></tr>
  </tbody>
</table>

También crea listas desplegables de validación, edita tablas dinámicas existentes y guarda instrucciones persistentes en **Instructions**, que son por app. Las skills activadas se invocan con `/`.

```prompt
Tarea: revisa el error de la celda B145 en la hoja «Ventas».
Contexto: el libro tiene tres pestañas: «Datos», «Ventas» y «Resumen».
Qué conservar: no cambies el formato ni el nombre de las columnas.
Antes de editar: enumera las celdas y los rangos que vas a tocar y espera mi confirmación.
Entregable: explica la cadena de fórmulas, propón la fórmula corregida y una forma de comprobarla.
```

El complemento avisa antes de sobrescribir datos y compacta la sesión cuando se hace larga; aun así, trabaja sobre una copia.

## ¿Cómo funciona entre Excel, Word, PowerPoint y Outlook?

La conversación pasa de una app a otra: extraer cifras de un libro a una diapositiva, llevar un análisis de Excel a un memo de Word o redactar un correo en Outlook con ese contexto. Hacen falta los cuatro complementos instalados, los archivos abiertos y el interruptor **«Let Claude work across files»** en cada app.

Tres letras pequeñas: el interruptor es por dispositivo (activado en Pro y Max; desactivado en Team y Enterprise); el trabajo entre apps solo funciona con la sesión directa de tu cuenta, no por Bedrock, Vertex AI, Foundry ni pasarela; y Claude solo lee archivos ya abiertos. Los administradores lo regulan en **Organización → Productos → Office Agents**.

El 16 de diciembre de 2026 llegó «Advancing Claude for Microsoft 365»: Outlook en todos los planes de pago, control de cambios renovado en Word, mejores diapositivas en PowerPoint y, en Enterprise, Compliance API, OpenTelemetry, claves gestionadas y bloqueo de etiquetas de Purview. El centro de seguridad de Claude Enterprise empezó ese día a mostrar esos controles.

## Lo que no aparece en las guías antiguas

<table>
  <thead>
    <tr><th>Cambio</th><th>Fecha</th><th>Qué significa</th></tr>
  </thead>
  <tbody>
    <tr><td>Disponibilidad general de Excel, PowerPoint y Word</td><td>7 de mayo de 2026</td><td>Dejan la beta; Outlook sigue en beta pública; una conversación sirve en las cuatro apps</td></tr>
    <tr><td>Claude for Outlook disponible general</td><td>17 de noviembre de 2026</td><td>Los cuatro complementos de Microsoft 365 quedan disponibles en todos los planes de pago</td></tr>
    <tr><td>Claude Sheets disponible general</td><td>17 de diciembre de 2026</td><td>Hoja dentro de Claude en todos los planes, incluido Gratis; importa de Excel y exporta a .xlsx</td></tr>
    <tr><td>Actualización «Advancing Claude for Microsoft 365»</td><td>16 de diciembre de 2026</td><td>Outlook, control de cambios en Word, diapositivas en PowerPoint y controles de seguridad para Enterprise</td></tr>
    <tr><td>Fallo de historial tras actualizar Microsoft 365 en Windows</td><td>Actualizaciones 2608 y 2609 (septiembre y octubre de 2026)</td><td>A algunos usuarios se les abre el panel como recién instalado, sin historial ni skills</td></tr>
  </tbody>
</table>

### El fallo de Windows: historial y skills que desaparecen

Después de las actualizaciones de Microsoft 365 para Windows de septiembre y octubre de 2026 (versiones 2608 y 2609), Office puede abrir el complemento sobre una carpeta de almacenamiento nueva y vacía: no aparece el historial, faltan las skills, Instructions queda vacío y pide iniciar sesión otra vez.

**No se borró nada**: los datos siguen en la carpeta anterior del dispositivo, pero el complemento no llega a ella ni soporte puede restaurarlos. Mientras lo arreglan:

- No borres la caché de complementos de Office (eso sí los elimina).
- Guarda tus skills en la cuenta con el icono de la nube (**Save to claude.ai**).
- Descarga lo importante con **⋮ → Download Transcript** (no se puede volver a cargar).
- Copia el texto de **Instructions** de cada app en un documento.
- Pide a TI que restaure el almacén anterior con el procedimiento de PowerShell oficial; se puede deshacer.

En Windows el almacén va separado por cuenta de Office y el historial vive en el navegador, no en la nube. En Mac cada app tiene el suyo; en Excel para la web el navegador puede borrar el almacenamiento de terceros: trátalo como temporal.

## ¿Qué problemas aparecen y cómo se arreglan?

<table>
  <thead>
    <tr><th>Síntoma</th><th>Causa probable</th><th>Qué hacer</th></tr>
  </thead>
  <tbody>
    <tr><td>Claude no aparece en la cinta ni en Complementos</td><td>El complemento está oculto, instalado en otra cuenta o la tienda está bloqueada</td><td>Inicio → Complementos → Administrar mis complementos → Actualizar; confirma la cuenta de Office; busca la ficha exacta «Claude for Microsoft 365»</td></tr>
    <tr><td>Da error de permiso</td><td>Plan gratuito o el administrador no ha aprobado el complemento</td><td>Revisa tu plan de Claude; pide al administrador que lo apruebe en Aplicaciones integradas</td></tr>
    <tr><td>El panel queda en blanco o en «Cargando»</td><td>Bloqueo de red, compilación antigua de Office o caché</td><td>Cierra y reabre el panel; actualiza Office; prueba en Excel para la web para aislar el problema</td></tr>
    <tr><td>Pide iniciar sesión cada vez</td><td>Almacenamiento de terceros bloqueado, Safari o ventana privada en Excel para la web</td><td>Usa una ventana normal en otro navegador que conserve datos de sitios incrustados; la sesión caduca a los 27–30 días</td></tr>
    <tr><td>No ve un archivo abierto en otra app</td><td>El complemento no está activado en esa app o falta el interruptor</td><td>Activa el complemento allí y enciende «Let Claude work across files» en cada app</td></tr>
    <tr><td>No lee el libro</td><td>Una etiqueta de confidencialidad de Purview bloqueada por la empresa</td><td>El administrador decide qué etiquetas quedan fuera de límites</td></tr>
  </tbody>
</table>

## ¿Es seguro? Qué pasa con los datos de tu libro

Claude for Excel envía a Anthropic la conversación, los adjuntos y lo que Claude lee del libro abierto. Tres datos antes de abrir un archivo de la empresa:

- Las entradas y salidas se eliminan en el servidor en un máximo de 30 días, salvo retención de la organización.
- El historial se guarda **solo en el navegador del dispositivo** (IndexedDB), máximo 50 conversaciones por usuario, organización y app; no se sincroniza ni se respalda. Borrarlo en Ajustes elimina solo la copia local.
- Las sesiones no entran en los registros de auditoría ni en las exportaciones de Enterprise, y el complemento no hereda las reglas de retención de la organización; con la Compliance API activada sí quedan cubiertas. En Enterprise se pueden bloquear etiquetas de Purview.

Dos detalles más. El **registro de sesión** (session logging) viene apagado; si lo activas, crea una primera pestaña `Claude Log` con una fila por intercambio que viaja con el archivo aunque luego lo apagues. Y cuida la **inyección de instrucciones**: usa el complemento solo con hojas de confianza, porque una plantilla de terceros puede traer texto oculto que intente extraer datos o tocar celdas. Claude pide confirmación antes de operaciones riesgosas; léela con lupa.

![Dos hojas de cálculo vacías sobre una mesa, una lupa y fichas de verificación para comprobar las cifras antes de dar por buena una edición.](/images/post-claude-excel-limites.jpg)

## Lista de control antes de confiar en las cifras

- Duplica el libro antes de la primera edición.
- Pide un plan y léelo antes de aprobar cambios grandes.
- Pide que enumere pestañas, rangos y celdas que tocó.
- Comprueba una cifra clave filtrando a mano en los datos originales.
- Copia como valores lo que ya hayas aprobado.
- Recuerda que tablas de datos, macros y VBA no están soportadas.
- En Enterprise, guarda copia de tus Instructions y skills antes de un parche de Office.

## ¿Cuándo no vale la pena Claude en Excel?

Si la tarea es una regla fija —un `BUSCARV`, un `SI` o una tabla dinámica—, el complemento añade un paso que puede variar entre ejecuciones. Tampoco si el libro lo audita otra persona, si el cálculo es crítico y no lo vas a verificar, ni con Excel 2016 o 2019 permanente, iPad o Android. Ahí la ruta es Excel para la web, el chat o Claude Sheets. Si la empresa ya paga Copilot o ChatGPT, compara: Claude cita las celdas y conserva las fórmulas dependientes, pero comparte límites parecidos.

## Preguntas frecuentes

**¿Claude en Excel es gratis?**
No. Se instala sin coste, pero pide un plan de pago (Pro, Max, Ultra, Team o Enterprise) y consume los límites de tu cuenta. Gratis tiene el chat con archivo adjunto y Claude Sheets.

**¿Es lo mismo que Claude Sheets?**
No. Claude for Excel trabaja dentro de tu libro; Claude Sheets es una hoja que se crea dentro de Claude, salió de la beta el 17 de diciembre de 2026 y está en todos los planes, incluido Gratis.

**¿Funciona en Excel 2016 o 2019?**
No. La ayuda excluye las licencias permanentes o por volumen de 2016 y 2019. Tampoco funciona en iPad ni Android: necesitas Excel para la web, Windows con Microsoft 365 (compilación 16.0.13127.20296 o posterior) o Mac 16.46 o posterior.

**¿Sirve en Mac?**
Sí, con Excel para Mac 16.46 o posterior, compilación 21011600 y macOS 13.3 o posterior. Si tu Mac es más antigua, la ayuda propone usar Excel para la web.

**¿Es lo mismo que Copilot o que ChatGPT en Excel?**
No. Copilot es el asistente de Microsoft, integrado en Excel; ChatGPT para Excel es el complemento de OpenAI; Claude for Excel es el de Anthropic. Los planes, los límites y la instalación no son iguales.

**¿Puede cambiar mi libro sin avisar?**
Avisa antes de sobrescribir datos, pero puede cometer errores: no se recomienda para entregables sin revisión humana ni cálculos de auditoría sin verificar. Trabaja sobre una copia y revisa las celdas que tocó.

**¿Dónde se guarda mi historial de chat?**
En el navegador del dispositivo (IndexedDB), máximo 50 conversaciones por usuario, organización y app. No se sincroniza entre dispositivos; borrarlo en Ajustes elimina solo la copia local.

**¿Qué hago si perdí mi historial tras actualizar Microsoft 365 en Windows?**
No borres la caché de complementos de Office. Descarga las conversaciones con ⋮ → Download Transcript, guarda tus skills en claude.ai y pide a TI que restaure el almacén anterior. Nada se borró: el complemento abrió una carpeta de almacenamiento nueva.

Si buscas el equivalente de OpenAI dentro de Excel, [ChatGPT en Excel](/posts/chatgpt-en-excel/) explica el complemento oficial, sus planes y su flujo con Codex. Para el asistente de Microsoft, [Copilot en Excel no aparece](/posts/copilot-en-excel-no-aparece/) repasa las causas por licencia y por versión, y para Google, [Gemini en Google Sheets](/posts/gemini-en-google-sheets/) cuenta qué plan lo incluye y cómo funciona `=AI()`. Y si tu hoja es de Google y quieres probar a Claude, [Claude en Google Sheets](/posts/claude-en-google-sheets/) repasa la extensión Claude para Google Workspace (beta), Claude Sheets (gratis) y sus límites. Y si dudas entre las tres herramientas antes de pagar otra suscripción, [mejor IA para Excel](/posts/mejor-ia-para-excel/) propone siete pruebas sobre una copia de tu propio libro. Y si lo que escribes son documentos, [Claude en Word](/posts/claude-en-word/) repasa el mismo complemento en Word: versiones compatibles, control de cambios y páginas oficiales que se contradicen. Y para presentaciones, [Claude en PowerPoint](/posts/claude-en-powerpoint/) detalla el mismo complemento en PowerPoint y las diapositivas en paralelo del 16 de diciembre. Y si quieres usar Gemini con tus datos de Excel, [Gemini en Excel](/posts/gemini-en-excel/) explica por qué no tiene complemento oficial y qué rutas sí funcionan. Y para el correo, [Claude en Outlook](/posts/claude-en-outlook/) cubre el mismo complemento en Outlook: cómo instalarlo, el consentimiento de Microsoft Graph y las páginas oficiales que no coinciden. Y para el asistente de Microsoft, [Copilot en Excel](/posts/copilot-en-excel/) explica qué hace, los tres modos y por qué las páginas oficiales se contradicen.

*Última verificación: diciembre de 2026.*
