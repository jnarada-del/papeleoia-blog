---
title: "Claude en Word: complemento oficial, cómo usarlo y límites (2026)"
description: "Claude en Word es el complemento oficial de Anthropic: cómo instalarlo, versiones compatibles, cómo revisa cambios y qué no hace (diciembre de 2026)."
pubDate: 2026-12-28
category: "Herramientas IA"
tags:
  - claude
  - word
  - complemento
  - ia
  - documentos
  - verificación
heroImage: "/images/hero-claude-word.jpg"
draft: false
---

Buscas a Claude dentro de Word y no aparece en la cinta. La respuesta corta: funciona con el complemento oficial **Claude for Word**, que se instala desde Microsoft AppSource como parte de la ficha **Claude for Microsoft 365** y pide un plan de pago. No viene instalado.

En diciembre de 2026 hay dos novedades que casi ninguna guía en español recoge: el 16 de diciembre Anthropic rediseñó las líneas rojas para revisarlas en un solo listado con un panel al lado del chat, y varias páginas oficiales no coinciden en planes, versiones de Word y conexión en la nube.

*Última verificación: 28 de diciembre de 2026, con la documentación oficial de Claude para Word, la página de planes, la página de producto en español y la ficha de Microsoft AppSource consultadas ese día.*

## Respuesta rápida: ¿qué es Claude en Word y cómo se usa?

Claude en Word es un complemento de Anthropic que abre un panel lateral dentro de Word (web, Windows con Microsoft 365 y Mac). Lee el documento abierto —texto, comentarios, control de cambios, notas al pie, tablas y marcadores—, responde con citas que llevan a la sección exacta y edita lo que seleccionas como una revisión que tú aceptas o rechazas.

Cuatro cosas que suenan parecido:

<table>
  <thead>
    <tr><th>Nombre</th><th>Quién lo hace</th><th>Dónde vive</th><th>Qué necesitas</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Claude for Word</strong> (dentro de Claude for Microsoft 365)</td><td>Anthropic</td><td>Panel dentro de Word (web, Windows con Microsoft 365 y Mac)</td><td>Plan de pago (Pro, Max, Team o Enterprise) y un Word compatible</td></tr>
    <tr><td><strong>Claude en el chat</strong> (claude.ai)</td><td>Anthropic</td><td>Conversación en la web, el escritorio o el móvil; el documento se adjunta</td><td>Cualquier plan, incluido Gratis; trabaja sobre una copia, no sobre el archivo abierto</td></tr>
    <tr><td><strong>Claude for Google Workspace</strong> (beta)</td><td>Anthropic</td><td>Panel dentro de Docs, Sheets y Slides</td><td>Beta para planes de pago; solo archivos nativos de Google</td></tr>
    <tr><td><strong>Copilot en Word</strong></td><td>Microsoft</td><td>Integrado en Word</td><td>Licencia o plan de Microsoft 365 con Copilot</td></tr>
  </tbody>
</table>

## ¿Claude en Word es gratis? Qué planes lo incluyen

No. El complemento se instala sin coste y no tiene precio propio, pero se inicia sesión con una cuenta de Claude de pago y su uso gasta los mismos límites de tu cuenta.

<table>
  <thead>
    <tr><th>Plan de Claude</th><th>Precio de referencia (dic. 2026)</th><th>¿Incluye Claude for Microsoft 365?</th><th>Qué esperar</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis</td><td>0 US$</td><td>No</td><td>La tabla comparativa de la página de planes lo marca «No»; queda el chat de Claude</td></tr>
    <tr><td>Pro</td><td>20 US$/mes; 17 US$/mes con pago anual (200 US$ por adelantado)</td><td>Sí</td><td>Acceso al complemento; mismos límites de uso que tu plan</td></tr>
    <tr><td>Max</td><td>100 US$/mes</td><td>Sí</td><td>5 veces el uso de Pro; el mismo complemento</td></tr>
    <tr><td>Ultra</td><td>200 US$/mes</td><td>Sí (la tabla comparativa lo marca; la ayuda del complemento no lo nombra)</td><td>10 veces el uso semanal de Pro; sin límite de 5 horas en cuentas verificadas</td></tr>
    <tr><td>Team</td><td>Asiento estándar 20 US$/asiento/mes anual (25 mensual); Premium 100 US$/anual (125 mensual)</td><td>Sí</td><td>Administración central; el trabajo entre apps viene desactivado por defecto</td></tr>
    <tr><td>Enterprise</td><td>20 US$/asiento/mes + uso a tarifas de API, mínimo 20 asientos</td><td>Sí</td><td>Compliance API, OpenTelemetry, claves gestionadas y etiquetas de Purview</td></tr>
  </tbody>
</table>

La ayuda nombra «Pro, Max, Team y Enterprise»; la tabla comparativa de precios incluye Ultra y la página de producto en español dice «todos los planes de pago». Si tienes Ultra y el panel te deja fuera, escribe a soporte con una captura.

### Si no quieres pagar

Con el plan Gratis el complemento no está. La ruta gratuita es el chat de Claude: adjuntas el documento y pides lo que necesites; trabaja sobre una copia, no sobre el archivo que tienes abierto en Word.

## ¿En qué versiones de Word funciona (y en cuáles no)?

La ayuda oficial lo dice en la primera sección: corre en Word para la web, en Windows con Microsoft 365 y en Mac, con compilaciones mínimas concretas.

<table>
  <thead>
    <tr><th>Versión de Word</th><th>¿Funciona?</th><th>Requisito</th></tr>
  </thead>
  <tbody>
    <tr><td>Word para la web</td><td>Sí</td><td>Cuenta de Microsoft con acceso a Word en la web</td></tr>
    <tr><td>Word para Windows con Microsoft 365</td><td>Sí</td><td>Versión 2205, compilación 15202.10000 o posterior</td></tr>
    <tr><td>Word para Mac</td><td>Sí</td><td>Versión 16.61, compilación 22040100 o posterior, y macOS 13.3 o posterior</td></tr>
    <tr><td>Word 2016 y 2019 de licencia perpetua o por volumen</td><td>No</td><td>La ayuda los excluye; no hay forma de activarlo en esa licencia</td></tr>
    <tr><td>Word en iPad</td><td>No</td><td>No está soportado</td></tr>
    <tr><td>Word en Android</td><td>No</td><td>No está soportado</td></tr>
    <tr><td>Compilaciones de Microsoft 365 anteriores</td><td>No</td><td>Actualiza Office antes de culpar al complemento</td></tr>
    <tr><td>Archivos antiguos <code>.doc</code></td><td>No</td><td>Guárdalos antes como <code>.docx</code></td></tr>
  </tbody>
</table>

Con Word 2016 o 2019 de pago único el complemento no aparecerá nunca: pasa el archivo a `.docx` y ábrelo en Word para la web. Si tu Mac tiene un macOS anterior al 13.3, la ayuda propone lo mismo.

## ¿Cómo se instala Claude en Word paso a paso?

1. Abre la ficha **Claude for Microsoft 365** en Microsoft AppSource (la tienda de complementos de Microsoft). Es la que cubre Excel, PowerPoint y Word.
2. Pulsa **Obtenerlo ahora** (Get it now) e instálalo con tu cuenta de Microsoft.
3. Abre Word, activa el complemento e inicia sesión con tu cuenta de Claude: en Windows, **Inicio → Complementos**; en Mac, **Herramientas → Complementos**.

No hay instalador .exe que descargar: si una web ofrece una «descarga gratis de Claude para Word», revisa el editor. En AppSource quedan fichas antiguas solo para Word; la documentación manda a la que cubre Excel, PowerPoint y Word.

### Si es el Word de tu empresa: instalación centralizada

1. Centro de administración de Microsoft 365 → **Configuración → Configuración de la organización → Aplicaciones y servicios de propiedad del usuario**: activar «Permitir que los usuarios accedan a Office Store».
2. **Configuración → Aplicaciones integradas → Complementos**: buscar «Claude for Microsoft 365» y asignarlo a toda la organización, a usuarios o a grupos.
3. Con Microsoft Entra Privileged Identity Management (PIM), el despliegue falla si el rol de administrador no es permanente (problema conocido de Microsoft, identificador 11126536).
4. Si la tienda está bloqueada, sube el manifiesto XML oficial en **Aplicaciones integradas → Cargar aplicaciones personalizadas → Complemento de Office**. Puede tardar hasta 72 horas en aparecer.

Después, cada persona lo activa desde **Herramientas → Complementos** en Mac o **Inicio → Complementos** en Windows e inicia sesión. Si la empresa enruta la IA por Amazon Bedrock, Google Cloud Vertex AI, Microsoft Foundry o una pasarela propia, el administrador puede desplegarlo sin cuentas de Claude individuales.

![Ilustración isométrica de una página de documento en blanco con una barra de herramientas de iconos vacíos y una pieza de rompecabezas que se desliza en un panel lateral.](/images/post-claude-word-instalar.jpg)

## ¿Qué puede hacer Claude dentro de tu documento?

La documentación oficial propone estas tareas. Así se piden y así se revisan:

<table>
  <thead>
    <tr><th>Tarea</th><th>Cómo pedírselo</th><th>Qué revisar después</th></tr>
  </thead>
  <tbody>
    <tr><td>Entender y citar</td><td>«¿Cuál es el límite de responsabilidad y es mutuo?»</td><td>Que la cita clicable lleve a la sección correcta</td></tr>
    <tr><td>Editar la selección</td><td>«Quita la voz pasiva de este párrafo y simplifícalo para alguien que no es técnico»</td><td>Que solo cambie la selección y se conserven estilos, numeración y formato</td></tr>
    <tr><td>Control de cambios</td><td>«Reescribe la sección 4.2 con control de cambios»</td><td>Que lo original aparezca como eliminación y lo nuevo como inserción</td></tr>
    <tr><td>Hilos de comentarios</td><td>«Atiende mis comentarios abiertos uno por uno»</td><td>Que responda en cada hilo con lo que cambió y edite el texto correcto</td></tr>
    <tr><td>Resumir las líneas rojas de la otra parte</td><td>«Resume qué cambió la otra parte y marca lo que conviene discutir»</td><td>Que agrupe por gravedad y que ninguna marca sea inventada</td></tr>
    <tr><td>Rellenar plantillas</td><td>«Redacta la sección Riesgos con cuatro puntos, con el estilo de la plantilla»</td><td>Que títulos, viñetas y tablas hereden tus estilos sin descolocar el diseño</td></tr>
    <tr><td>Navegación semántica</td><td>«Busca todas las cláusulas que hablen de conservación de datos»</td><td>Que incluya pasajes sin la palabra exacta y que el clic lleve al lugar correcto</td></tr>
    <tr><td>Revisión de consistencia</td><td>«¿Hay términos definidos que cambian de nombre o saltos en la numeración?»</td><td>Que las referencias cruzadas y la numeración existan de verdad</td></tr>
  </tbody>
</table>

La ayuda reconoce patrones de contrato (numeración legal multinivel, términos definidos, referencias cruzadas) y avisa de que compruebes si la salida encaja con los requisitos de tu empresa; los ejemplos oficiales son contratos e informes financieros.

### El rediseño de las líneas rojas (16 de diciembre de 2026)

El 16 de diciembre de 2026, en «Advancing Claude for Microsoft 365», cambió la revisión en Word: los cambios con seguimiento se listan en un solo lugar para aceptar o rechazar cada uno, con un panel ampliado junto al chat, y puedes pedirle que trabaje sobre las marcas de la otra parte. Está en Pro, Max, Team y Enterprise. No aprueba cambios por ti ni hace el texto legalmente correcto; aceptar es permanente, así que Claude consulta antes de cambiar el modo de edición o de aceptar («Permitir una vez»). Se deshace con Ctrl+Z o Cmd+Z.

### Instructions, conectores y skills

- **Instructions**: campo en Configuración del panel; se aplica a todas las conversaciones en Word y es solo de Word (separado de Excel y PowerPoint).
- **Conectores y skills**: admite conectores de contexto externo y skills que se invocan con `/`.
- **Modelos**: un subconjunto de modelos de Claude elegido para Office; la lista puede ser más corta que en Claude.ai.
- **Sesiones largas y dictado**: compacta la conversación automáticamente y acepta dictado por voz.

## Un prompt para revisar un documento con control de cambios

```prompt
Tarea: revisa el borrador de este documento y corrige solo lo que pido.
Documento: informe de 8 páginas con secciones 1 a 5 y seis comentarios abiertos.
Antes de empezar: activa el Control de cambios y avísame antes de cambiar el modo de edición.
Qué conservar: estilos, numeración de listas, títulos y todas las cifras y fechas.
Qué hacer: atiende los comentarios abiertos uno por uno; responde en cada hilo qué cambiaste.
Entregable: resume al final los cambios agrupados por sección y espera mi revisión; no aceptes ningún cambio sin que yo lo pida.
```

## ¿Cómo funciona entre Word, Excel, PowerPoint y Outlook?

Claude for Word comparte contexto con Excel, PowerPoint y Outlook: puede llevar cifras de un libro abierto a un memo de Word o resumir un documento en diapositivas. Condiciones que fija la ayuda:

- Plan de pago y los cuatro complementos instalados y activados al menos una vez.
- Interruptor **«Let Claude work across files»** encendido en cada complemento; es por dispositivo, activado en Pro y Max y desactivado en Team y Enterprise.
- Solo con la sesión directa de Claude: no funciona con Bedrock, Vertex AI, Foundry ni pasarela.
- Solo archivos abiertos; no puede crear, abrir, cerrar ni cambiar de archivo.
- En Team y Enterprise, el administrador lo regula en **Configuración de la organización → Productos → Office Agents**.

## ¿Qué cambió en 2026?

<table>
  <thead>
    <tr><th>Fecha</th><th>Qué llegó</th></tr>
  </thead>
  <tbody>
    <tr><td>7 de mayo de 2026</td><td>Claude for Excel, PowerPoint y Word salen de la beta y quedan disponibles de forma general; Outlook entra en beta pública; una conversación sirve en las cuatro apps</td></tr>
    <tr><td>17 de noviembre de 2026</td><td>Claude for Outlook queda disponible de forma general en todos los planes de pago: los cuatro complementos de Microsoft 365 lo están</td></tr>
    <tr><td>16 de diciembre de 2026</td><td>«Advancing Claude for Microsoft 365»: Outlook disponible general, rediseño de las líneas rojas en Word, mejoras en PowerPoint y, en Enterprise, Compliance API, OpenTelemetry, claves gestionadas por el cliente y etiquetas de Purview</td></tr>
    <tr><td>Septiembre y octubre de 2026 (actualizaciones 2608 y 2609 de Microsoft 365 en Windows)</td><td>A algunos usuarios les faltan el historial de chats y las skills subidas al complemento</td></tr>
  </tbody>
</table>

Tras las actualizaciones de Microsoft 365 en Windows de septiembre y octubre de 2026, a algunas personas les falta el historial de chats o no ven las skills que subieron. Anthropic dice que trabaja con Microsoft en ello. Una pista útil de la ayuda: en Windows el almacén está dividido por la cuenta de Office; si falta el historial, comprueba con qué cuenta estás dentro y vuelve a entrar con la original. Reinstalar no borra los datos; reconstruir o borrar el perfil del equipo, sí.

## ¿Es seguro? Qué pasa con los datos de tu documento

Claude for Word envía a Anthropic la conversación, los adjuntos y lo que Claude lee del documento abierto (texto, comentarios, control de cambios, notas al pie, tablas y marcadores).

- Las entradas y salidas se eliminan en el servidor en un máximo de 30 días, salvo los casos de la política de retención; después quedan en caché unas horas.
- El historial vive en el navegador del dispositivo (IndexedDB), no se sincroniza y se borra en Configuración; borrarlo elimina solo la copia local.
- No hereda las reglas de retención de tu organización y su actividad no entra en los registros de auditoría de Enterprise; con la Compliance API activada, sí queda cubierta.
- En Enterprise se pueden bloquear etiquetas de confidencialidad de Purview: con una etiqueta bloqueada, el complemento no trabaja con ese archivo.
- La sesión caduca a los 27–30 días; en Word para la web el almacenamiento es de terceros y Safari o una ventana privada lo descartan: trátalo como temporal.
- Con la memoria activada y sesión de Claude, puede guardar notas en el dispositivo.

### Lo que el complemento escribe en tu documento

Al abrir el panel, el complemento escribe hasta dos valores en el propio archivo, y en Word un tercero: <code>claude.fileId</code> (identificador aleatorio para reconocer el archivo tras renombrarlo o hacer Guardar como y reabrir su última conversación), <code>Office.AutoShowTaskpaneWithDocument</code> (pedir a Office que abra el panel al abrir el documento; Microsoft solo lo admite en complementos desplegados centralmente o instalados a mano) y <code>claude.trackingSwitchedOn</code> (en Word, al aplicar un lote de sugerencias como control de cambios con este desactivado: lo enciende y lo retira después si el panel sigue en el mismo perfil, la ruta no cambia y el lote empezó hace menos de 10 minutos). No guardan contenido de la conversación, pero viajan con el documento: el archivo muestra que se usó el complemento.

### Inyección de instrucciones: el riesgo que la ayuda marca primero

Usa el complemento solo con documentos de confianza. Una plantilla descargada, un archivo de la otra parte o un adjunto pueden llevar instrucciones ocultas en el texto, los comentarios, el control de cambios, los encabezados o los pies. En las pruebas de Anthropic, eso puede extraer información sensible, modificar términos de contrato o cifras, o ejecutar acciones destructivas sin verificación. Claude pide confirmación antes de las operaciones riesgosas: léela. Y revisa siempre el control de cambios antes de aceptarlo.

![Ilustración isométrica de una pila de páginas en blanco con un candado, una lupa, un embudo coral con tarjetas vacías, un reloj de arena, un escudo y una tarjeta lateral con tarjetas de revisión.](/images/post-claude-word-limites.jpg)

## Lista de control antes de aceptar cambios

- Duplica el documento antes de la primera edición.
- Trabaja con el Control de cambios activado.
- Pide un plan antes de cambios amplios.
- Revisa cada cambio antes de aceptarlo; aceptar es permanente.
- Comprueba una cifra clave contra el original.
- No lo uses para escritos judiciales o auditoría sin verificar.
- Exporta skills e instrucciones antes de reinstalar o cambiar de equipo.
- Si falta el historial tras una actualización de Windows, no borres la caché de complementos de Office.

## Páginas oficiales que se contradicen (diciembre de 2026)

<table>
  <thead>
    <tr><th>Punto</th><th>Qué dice una página</th><th>Qué dice otra</th></tr>
  </thead>
  <tbody>
    <tr><td>Planes que incluyen el complemento</td><td>La ayuda y el tutorial en español nombran Pro, Max, Team y Enterprise</td><td>La tabla comparativa de precios marca Ultra como «Sí» y la página de producto en español dice «todos los planes de pago»</td></tr>
    <tr><td>Versiones de Word admitidas</td><td>La ayuda excluye Word 2016 y 2019 de licencia perpetua o por volumen y pide la versión 2205 (compilación 15202.10000) en Windows y la 16.61 en Mac</td><td>La ficha de certificación de Microsoft para «Claude por Anthropic para Word» (ID WA200010453, actualizada el 28 de abril de 2026) admite «Word 2016 o posterior en Mac y en Windows»</td></tr>
    <tr><td>Descripción de la ficha de Word</td><td>Es un complemento para documentos de Word</td><td>La misma ficha de Microsoft describe su función básica como «analizar, editar y crear libros… diseñada específicamente para Excel»</td></tr>
    <tr><td>Fecha de disponibilidad general de Outlook</td><td>El registro de cambios la fecha el 17 de noviembre de 2026</td><td>El anuncio del 16 de diciembre vuelve a presentarla como «ya disponible de forma general en todos los planes de pago»</td></tr>
    <tr><td>Trabajo entre apps y conexión en la nube</td><td>La página de producto en español presenta «una conversación en todas tus aplicaciones» junto al acceso por Microsoft Foundry, Amazon Bedrock o «Gemini Enterprise Agent Platform»</td><td>La ayuda dice que el trabajo entre apps solo funciona con la sesión directa de Claude y no está soportado con Bedrock, Vertex AI, Foundry ni pasarela; la nube que nombra es Google Cloud Vertex AI</td></tr>
    <tr><td>APIs de Microsoft de la ficha</td><td>La ficha de certificación responde «Sí» a si se usan APIs adicionales de Microsoft</td><td>En la misma página, las notas dicen «Esta aplicación no tiene API adicionales» y «no utiliza Microsoft Graph»</td></tr>
  </tbody>
</table>

## ¿Cuándo no vale la pena Claude en Word?

La ayuda no lo recomienda para entregables finales a clientes sin revisión humana, escritos judiciales o documentos de auditoría sin verificar, sustituir el criterio legal o financiero, ni datos muy sensibles sin controles adecuados. Para una corrección puntual, el chat de Claude basta. Y si tu empresa ya paga Copilot o ChatGPT en Word, compara antes de sumar otra suscripción.

## Preguntas frecuentes

**¿Claude en Word es gratis?**
No. Se instala gratis, pero pide un plan de pago (Pro, Max, Team o Enterprise) y gasta los mismos límites de tu cuenta. Gratis no lo incluye.

**¿Funciona en Word 2016 o 2019?**
No. La ayuda excluye las licencias perpetuas o por volumen. Necesitas Word para la web, Windows con Microsoft 365 (versión 2205, compilación 15202.10000 o posterior) o Mac 16.61 (compilación 22040100) con macOS 13.3 o posterior.

**¿Sirve en Mac?**
Sí, con Word para Mac 16.61 o posterior y macOS 13.3 o posterior; con un macOS anterior, la ayuda propone Word para la web.

**¿Puede aprobar los cambios por mí?**
No. Cada edición vuelve como una revisión que tú aceptas o rechazas. Desde el 16 de diciembre de 2026 se listan en un solo lugar con el panel al lado del chat, pero nada se aprueba solo y aceptar es permanente.

**¿Es lo mismo que Copilot o que ChatGPT en Word?**
No. Copilot es el asistente de Microsoft, ChatGPT para Word es el complemento de OpenAI y Claude for Word es el de Anthropic; planes, instalación y límites no son iguales.

**¿Dónde se guarda el historial de chats?**
En el navegador del dispositivo (IndexedDB); no se sincroniza, se borra en Configuración y la sesión caduca a los 27–30 días. Borrarlo elimina solo la copia local.

**¿Por qué no aparece el complemento?**
Lo más común es que el administrador de Microsoft 365 no lo permita o bloquee la tienda de Office; también con Word 2016 o 2019 permanente, iPad, Android o compilaciones antiguas. Instala la ficha «Claude for Microsoft 365» y actívalo en Inicio → Complementos (Windows) o Herramientas → Complementos (Mac).

**¿Qué pasa si el documento viene de fuera?**
Que puede traer instrucciones ocultas en el texto, los comentarios o los pies. Úsalo solo con documentos de confianza y lee las confirmaciones antes de aceptar.

Si buscas el equivalente en hojas de cálculo, [Claude en Excel](/posts/claude-en-excel/) explica el mismo complemento para Microsoft 365 y sus fallos conocidos. Para el de OpenAI dentro de Word, [ChatGPT en Word](/posts/chatgpt-en-word/) repasa sus planes y el flujo con Codex, y si el asistente que no aparece es el de Microsoft, [Copilot en Word no aparece](/posts/copilot-en-word-no-aparece/) lista las causas por licencia y por versión. Y si lo que necesitas es adaptar un documento sin romper el formato ni las cifras, [traducir un documento con IA](/posts/traducir-documento-con-ia/) compara las rutas según el archivo. Para diapositivas, [Claude en PowerPoint](/posts/claude-en-powerpoint/) cubre el mismo complemento en PowerPoint: instalación, diapositivas en paralelo y páginas oficiales que se contradicen. Y para la bandeja de entrada, [Claude en Outlook](/posts/claude-en-outlook/) explica el mismo complemento en Outlook: instalación, consentimiento de Microsoft Graph y límites.

*Última verificación: 28 de diciembre de 2026.*
