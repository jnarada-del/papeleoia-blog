---
title: "Claude en PowerPoint: cómo instalarlo, qué hace y límites (2026)"
description: "Claude en PowerPoint es el complemento oficial de Anthropic: cómo instalarlo, versiones, diapositivas en paralelo y páginas oficiales que no coinciden."
pubDate: 2026-12-30
category: "Herramientas IA"
tags:
  - claude
  - powerpoint
  - complemento
  - ia
  - presentaciones
  - verificación
heroImage: "/images/hero-claude-powerpoint.jpg"
draft: false
---

Abres una presentación de PowerPoint y no encuentras a Claude en la cinta. La respuesta corta: funciona con el complemento oficial **Claude for PowerPoint**, que se instala desde Microsoft AppSource dentro de la ficha **Claude for Microsoft 365** y pide un plan de pago. No viene instalado.

En diciembre de 2026 hay dos novedades que las guías en español de octubre y noviembre no recogen: el 16 de diciembre Anthropic empezó a generar varias diapositivas a la vez y seis puntos de la documentación oficial no coinciden entre sí.

*Última verificación: 30 de diciembre de 2026, con la ayuda de Claude para PowerPoint, la página de planes, la página de producto en español, el registro de cambios y la ficha de certificación de Microsoft Learn (WA200010725) consultadas ese día.*

## Respuesta rápida: ¿qué es Claude en PowerPoint y cómo se usa?

Claude en PowerPoint es un complemento de Anthropic que abre un panel lateral dentro de PowerPoint (en la web, en Windows con Microsoft 365 y en Mac). Ve la presentación abierta con su patrón de diapositivas y su plantilla: crea diapositivas nuevas, edita solo la que seleccionas, convierte viñetas en diagramas y gráficos nativos y reordena la historia sin tocar el diseño.

Cuatro nombres que suenan parecido:

<table>
  <thead>
    <tr><th>Nombre</th><th>Quién lo hace</th><th>Dónde vive</th><th>Qué necesitas</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Claude for PowerPoint</strong> (dentro de Claude for Microsoft 365)</td><td>Anthropic</td><td>Panel dentro de PowerPoint (web, Windows con Microsoft 365 y Mac)</td><td>Plan de pago (Pro, Max, Team o Enterprise) y un PowerPoint compatible</td></tr>
    <tr><td><strong>Claude Slides</strong> (chat de Claude)</td><td>Anthropic</td><td>Conversación en la web, el escritorio o el celular</td><td>Disponible también en el plan Gratis; las diapositivas se crean en el chat, no en el archivo abierto</td></tr>
    <tr><td><strong>ChatGPT en PowerPoint</strong></td><td>OpenAI</td><td>Complemento aparte desde Microsoft Marketplace</td><td>Plan de ChatGPT y el complemento instalado</td></tr>
    <tr><td><strong>Copilot en PowerPoint</strong></td><td>Microsoft</td><td>Integrado en PowerPoint</td><td>Licencia o plan de Microsoft 365 con Copilot</td></tr>
  </tbody>
</table>

Para Google Slides es otro producto: Gemini en Google Slides vive dentro de Slides y pide una cuenta de Google.

## ¿Claude en PowerPoint es gratis? Qué planes lo incluyen

No. El complemento se instala sin coste y no tiene precio propio, pero se inicia sesión con una cuenta de Claude de pago y su uso gasta los mismos límites de tu cuenta, como en Excel o en Word.

<table>
  <thead>
    <tr><th>Plan de Claude</th><th>Precio de referencia (dic. 2026)</th><th>¿Incluye Claude for Microsoft 365?</th><th>Qué esperar</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis</td><td>0 US$</td><td>No</td><td>La tabla comparativa de la página de planes lo marca «No»; queda el chat de Claude</td></tr>
    <tr><td>Pro</td><td>20 US$/mes; 17 US$/mes con pago anual (200 US$ por adelantado)</td><td>Sí</td><td>Acceso al complemento; mismos límites de uso que tu plan</td></tr>
    <tr><td>Max</td><td>100 US$/mes</td><td>Sí</td><td>5 veces el uso de Pro; el mismo complemento</td></tr>
    <tr><td>Ultra</td><td>200 US$/mes</td><td>Sí (la tabla comparativa lo marca; la ayuda del complemento no lo nombra)</td><td>10 veces el uso semanal de Pro; sin límite de 5 horas en cuentas verificadas</td></tr>
    <tr><td>Team</td><td>Asiento estándar 20 US$/asiento/mes anual (25 mensual); Premium 100 US$/anual (125 mensual)</td><td>Sí</td><td>Administración central; el trabajo entre archivos viene desactivado por defecto</td></tr>
    <tr><td>Enterprise</td><td>20 US$/asiento/mes + uso a tarifas de API, mínimo 20 asientos</td><td>Sí</td><td>Compliance API, OpenTelemetry, claves gestionadas y etiquetas de Purview</td></tr>
  </tbody>
</table>

La ayuda nombra «Pro, Max, Team y Enterprise»; la tabla de precios incluye Ultra y la página de producto dice «todos los planes de pago».

### Si no quieres pagar

Con el plan Gratis el complemento no está. La tabla de planes marca disponible «Claude Slides» también en Gratis: describes la presentación en el chat y la trabajas ahí, no sobre el archivo abierto en PowerPoint.

## ¿En qué versiones de PowerPoint funciona (y en cuáles no)?

La ayuda oficial lo concreta en la primera sección: corre en PowerPoint para la web, en Windows con Microsoft 365 y en Mac, con compilaciones mínimas.

<table>
  <thead>
    <tr><th>Versión de PowerPoint</th><th>¿Funciona?</th><th>Requisito</th></tr>
  </thead>
  <tbody>
    <tr><td>PowerPoint para la web</td><td>Sí</td><td>Cuenta de Microsoft con acceso a PowerPoint en la web</td></tr>
    <tr><td>PowerPoint para Windows con Microsoft 365</td><td>Sí</td><td>Compilación 16.0.13127.20296 o posterior</td></tr>
    <tr><td>PowerPoint para Mac</td><td>Sí</td><td>Versión 16.46 o posterior y macOS 13.3 o posterior</td></tr>
    <tr><td>PowerPoint 2016 y 2019 de licencia perpetua o por volumen</td><td>No</td><td>La ayuda los excluye; no hay forma de activarlo en esa licencia</td></tr>
    <tr><td>PowerPoint en iPad</td><td>No</td><td>No está soportado</td></tr>
    <tr><td>PowerPoint en Android</td><td>No</td><td>No está soportado</td></tr>
    <tr><td>Compilaciones de Microsoft 365 anteriores</td><td>No</td><td>La ayuda habla de «compilaciones anteriores por debajo del umbral de SharedRuntime»</td></tr>
    <tr><td>macOS anterior a 13.3</td><td>No en la app</td><td>La ayuda propone usar PowerPoint para la web en un navegador actualizado</td></tr>
  </tbody>
</table>

Con PowerPoint 2016 o 2019 de pago único el complemento no aparecerá: abre la presentación en PowerPoint para la web. Con un macOS anterior al 13.3, la ayuda da la misma salida.

## ¿Cómo se instala Claude en PowerPoint paso a paso?

1. Abre la ficha **Claude for Microsoft 365** en Microsoft AppSource (la que cubre Excel, PowerPoint y Word).
2. Pulsa **Obtenerlo ahora** (Get it now) e instálalo con tu cuenta de Microsoft.
3. Abre PowerPoint, activa el complemento e inicia sesión con tu cuenta de Claude: en Windows, **Inicio → Complementos**; en Mac, **Herramientas → Complementos**.

No hay instalador .exe que descargar: si una web ofrece una «descarga gratis de Claude para PowerPoint», revisa el editor.

### Si es el PowerPoint de tu empresa: instalación centralizada

1. En el Centro de administración de Microsoft 365, activa «Permitir que los usuarios accedan a Office Store» en **Configuración → Configuración de la organización → Aplicaciones y servicios de propiedad del usuario**.
2. En **Configuración → Aplicaciones integradas → Complementos**, busca «Claude for Microsoft 365» y asígnalo a toda la organización, a usuarios o a grupos.
3. Con Microsoft Entra Privileged Identity Management (PIM), el despliegue falla si el rol de administrador no es permanente (problema conocido de Microsoft, identificador 11126536).
4. Si la tienda está bloqueada, sube el manifiesto XML oficial en **Aplicaciones integradas → Cargar aplicaciones personalizadas → Complemento de Office**; puede tardar hasta 72 horas en aparecer.

Después, cada persona lo activa desde **Herramientas → Complementos** en Mac o **Inicio → Complementos** en Windows e inicia sesión. Si la empresa enruta la IA por Amazon Bedrock, Google Cloud Vertex AI, Microsoft Foundry o una pasarela propia, el administrador puede desplegarlo sin cuentas de Claude individuales, aunque el trabajo entre apps no funciona en ese modo.

![Ilustración isométrica de una cinta de herramientas en blanco con iconos vacíos y una pieza de rompecabezas que se desliza en un panel lateral junto a una diapositiva vacía.](/images/post-claude-powerpoint-instalar.jpg)

## ¿Qué puede hacer Claude dentro de tu presentación?

La ayuda propone estas tareas. Así se piden y así se revisan:

<table>
  <thead>
    <tr><th>Tarea</th><th>Cómo pedírselo</th><th>Qué revisar después</th></tr>
  </thead>
  <tbody>
    <tr><td>Crear diapositivas con tu plantilla</td><td>«Añade una diapositiva de resumen ejecutivo con el diseño de contenido a una columna»</td><td>Que use patrones, fuentes y colores del patrón de diapositivas</td></tr>
    <tr><td>Editar una sola diapositiva</td><td>«Simplifica el texto de esta diapositiva»; «Añade un gráfico con la tendencia trimestral»</td><td>Que solo cambie lo seleccionado y se conserve el formato</td></tr>
    <tr><td>Generar una presentación completa</td><td>«Crea una presentación de 10 diapositivas sobre las hipótesis de entrada al mercado»</td><td>Que la estructura y las cifras sean correctas</td></tr>
    <tr><td>Convertir viñetas en diagramas y gráficos nativos</td><td>«Convierte estas viñetas en un diagrama de proceso»</td><td>Que el gráfico sea nativo y editable, no una imagen pegada</td></tr>
    <tr><td>Reestructurar la historia</td><td>«Reordena las diapositivas para empezar por las recomendaciones»; «Une las diapositivas 5 y 6 en un resumen»</td><td>Que el orden y los saltos entre secciones tengan sentido</td></tr>
    <tr><td>Traer contexto de otros archivos</td><td>«Resume este documento de Word en tres diapositivas»</td><td>Que las cifras coincidan con el archivo de origen</td></tr>
  </tbody>
</table>

Claude sabe qué diapositiva y qué objeto tienes seleccionados; puedes adjuntar archivos con el botón «+». Además:

- **Instructions**: campo en Configuración del panel; se aplica solo a las conversaciones en PowerPoint (separado de Excel y Word).
- **Conectores y skills**: conectores de contexto externo desde el botón «+» y skills que se invocan con `/`, como `/deck-check`.
- **Búsqueda de iconos**: las búsquedas de iconos en la biblioteca de Microsoft pasan por el servidor de Anthropic; la solicitud a Microsoft no lleva tu cuenta ni tu correo y no está en plataformas de terceros.
- **Modelos y sesiones**: un subconjunto de modelos de Claude para Office, compactación automática de conversaciones largas y dictado por voz.

### Las diapositivas en paralelo (16 de diciembre de 2026)

El 16 de diciembre de 2026 («Advancing Claude for Microsoft 365» y el registro de cambios), Claude for PowerPoint empezó a construir varias diapositivas a la vez, usando la primera como guía de estilo para el resto del mazo. También mejora el seguimiento de las plantillas de la empresa y la elección de gráficos según los datos. Está en Pro, Max, Team y Enterprise, en la web, Windows y Mac, y gasta los mismos límites de tu cuenta.

Dos cautelas: el anuncio no da cifras de cuántas diapositivas construye a la vez ni de cuánto más rápido termina, y la página de ayuda del 30 de diciembre todavía no lo describe. Si tu panel sigue yendo diapositiva por diapositiva, puede que el despliegue no haya llegado a tu cuenta.

![Ilustración isométrica de varias diapositivas en blanco que se arman a la vez con dos brazos de robot, una barra de gráfico de arcilla y una flecha coral que marca el orden.](/images/post-claude-powerpoint-diapositivas.jpg)

## ¿Cómo funciona entre PowerPoint, Excel, Word y Outlook?

Claude for PowerPoint comparte contexto con Excel, Word y Outlook: lleva cifras de un libro abierto a una diapositiva, actualiza un gráfico con datos de Excel, resume un documento de Word en diapositivas o lee una presentación para llenar una hoja. Condiciones que fija la ayuda:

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
    <tr><td>11 de marzo de 2026</td><td>Claude for Excel y Claude for PowerPoint comparten el contexto de la conversación en todos los archivos abiertos; llegan las Skills y el uso con Amazon Bedrock, Google Cloud Vertex AI y Microsoft Foundry</td></tr>
    <tr><td>7 de mayo de 2026</td><td>Excel, PowerPoint y Word salen de la beta y quedan disponibles de forma general; Outlook entra en beta pública; una conversación sirve en las cuatro apps</td></tr>
    <tr><td>17 de noviembre de 2026</td><td>Claude for Outlook queda disponible de forma general en todos los planes de pago</td></tr>
    <tr><td>16 de diciembre de 2026</td><td>«Advancing Claude for Microsoft 365»: diapositivas en paralelo, mejor seguimiento de plantillas y elección de gráficos en PowerPoint, rediseño de las líneas rojas en Word y Outlook disponible general; en Enterprise, Compliance API, OpenTelemetry, claves gestionadas y etiquetas de Purview; el centro de seguridad cubre los complementos de Microsoft 365</td></tr>
    <tr><td>Septiembre y octubre de 2026 (versiones 2608 y 2609 de Microsoft 365 en Windows)</td><td>A algunas personas les faltan el historial de chats y las skills que subieron al complemento</td></tr>
  </tbody>
</table>

Tras las actualizaciones de Microsoft 365 en Windows de septiembre y octubre de 2026, Office puede abrir el complemento con un almacenamiento nuevo y vacío: desaparecen el historial, las skills subidas y el campo Instructions. Nada se borró: el almacén anterior sigue en el equipo. No borres la caché de complementos de Office; guarda las skills con **Save to claude.ai**, descarga las conversaciones con **⋮ → Download Transcript** y pide a TI que restaure el almacén anterior.

## ¿Es seguro? Qué pasa con los datos de tu presentación

Claude for PowerPoint envía a Anthropic la conversación, los adjuntos y lo que Claude lee de la presentación abierta. La ayuda de datos y retención añade:

- Las entradas y salidas se eliminan en el servidor en un máximo de 30 días, salvo los casos de la política de retención; después quedan en caché unas horas.
- Los archivos que adjuntas con sesión de Claude se suben a Anthropic y caducan 28 días después.
- El historial vive en el navegador del dispositivo (IndexedDB): máximo 50 conversaciones por usuario, organización y app. No se sincroniza y se borra en Configuración; borrarlo elimina solo la copia local.
- No hereda las reglas de retención de tu organización y su actividad no entra en los registros de auditoría de Enterprise; con la Compliance API activada, sí queda cubierta.
- En Enterprise se pueden bloquear etiquetas de confidencialidad de Purview: con una etiqueta bloqueada, el complemento no trabaja con esa presentación ni la sube.
- La sesión caduca a los 27–30 días. En Office en la web el almacenamiento es de terceros: Safari o una ventana privada lo descartan, así que trátalo como temporal.
- En Windows el almacén está dividido por la cuenta de Office; en macOS, por app. Con la memoria activada, puede guardar notas en el dispositivo.

### Lo que el complemento escribe en tu presentación

Al abrir el panel, el complemento escribe hasta dos valores en el propio archivo .pptx: `claude.fileId` (identificador aleatorio para reconocer el archivo tras renombrarlo y reabrir su última conversación) y `Office.AutoShowTaskpaneWithDocument` (abrir el panel al abrir la presentación; Microsoft solo lo admite en complementos desplegados centralmente o instalados a mano). No guardan contenido de la conversación, pero viajan con la presentación cuando la compartes.

### Inyección de instrucciones: el riesgo que la ayuda marca primero

Usa el complemento solo con presentaciones de confianza. Una plantilla descargada, el archivo de un proveedor o una presentación compartida pueden llevar instrucciones ocultas que hagan que Claude extraiga datos, cambie cifras o borre diapositivas; en las pruebas de Anthropic pasó cuando se le dejaba actuar sin verificar. Claude pide confirmación antes de las operaciones riesgosas: léela. Y si la presentación lleva datos confidenciales de otras personas, pregunta antes en tu trabajo si puedes usarla.

## Páginas oficiales que se contradicen (diciembre de 2026)

El 30 de diciembre de 2026 encontramos seis diferencias entre páginas oficiales:

<table>
  <thead>
    <tr><th>Punto</th><th>Qué dice una página</th><th>Qué dice otra</th></tr>
  </thead>
  <tbody>
    <tr><td>Planes que incluyen el complemento</td><td>La ayuda, la página de trabajo entre apps y el registro de cambios del 16 de diciembre nombran Pro, Max, Team y Enterprise</td><td>La tabla comparativa de precios marca Ultra como «Sí» y la página de producto en español dice «todos los planes de pago»; Gratis figura como «No»</td></tr>
    <tr><td>Versiones de PowerPoint admitidas</td><td>La ayuda excluye PowerPoint 2016 y 2019 de licencia perpetua o por volumen y pide la compilación 16.0.13127.20296 en Windows y la versión 16.46 en Mac</td><td>La ficha de certificación de Microsoft Learn (Claude para Microsoft 365, ID WA200010725, actualizada por el desarrollador el 4 de agosto de 2026) admite «PowerPoint 2016 o posterior» en Mac, Windows y la web; la ficha de la tienda de Office dice lo mismo</td></tr>
    <tr><td>Umbral de compilación en Windows</td><td>La ayuda pide la compilación 16.0.13127.20296 o posterior</td><td>La misma página, en «versiones no admitidas», habla de «compilaciones anteriores de Microsoft 365 por debajo del umbral de SharedRuntime», sin dar el número</td></tr>
    <tr><td>PowerPoint para la web</td><td>El artículo del 7 de mayo de 2026 dice que los complementos están «open to Mac and Windows users on any paid plan»</td><td>El registro de cambios del 16 de diciembre y la ayuda actual dicen «on the web, Windows, and Mac»: la web también se admite</td></tr>
    <tr><td>Nube de terceros y trabajo entre apps</td><td>La página de producto en español presenta «una conversación en todas tus aplicaciones» y el acceso por «Microsoft Foundry, Amazon Bedrock o Gemini Enterprise Agent Platform»</td><td>La ayuda dice que el trabajo entre apps no está soportado con Bedrock, Vertex AI, Foundry ni pasarela, y la nube que nombra es «Google Cloud Vertex AI»</td></tr>
    <tr><td>Diapositivas en paralelo</td><td>El registro de cambios del 16 de diciembre las anuncia y las marca como disponibles en general</td><td>La página de ayuda de Claude for PowerPoint consultada el 30 de diciembre no menciona la creación en paralelo</td></tr>
  </tbody>
</table>

Cuando dos páginas oficiales no coinciden, lo más fiable es lo que veas en tu cuenta tras activar el complemento.

## Un prompt para copiar

```prompt
Tarea: crea una presentación de [N] diapositivas sobre [tema] para [público].
Plantilla: usa la plantilla ya cargada en el archivo; no cambies el patrón de diapositivas, las fuentes ni los colores.
Fuentes: toma las cifras solo de @[archivo de Excel o Word abierto]; no inventes datos.
Estructura: portada, resumen ejecutivo con 3 conclusiones, [secciones], próximos pasos.
Normas: una idea por viñeta, máximo 6 viñetas por diapositiva y un gráfico nativo cuando haya datos.
Antes de editar: muéstrame el plan de diapositivas y espera a que lo apruebe.
Al terminar: resume qué diapositivas creaste o cambiaste y qué datos no pudiste verificar.
```

Los ejemplos de la ayuda están en inglés y funcionan tal cual: «Create a market sizing section, 3 slides covering TAM, SAM, SOM with supporting visuals», «Turn these bullets into a process flow diagram». Para editar: «Simplifica el texto de esta diapositiva», «Reordena las diapositivas para empezar por las recomendaciones». La ayuda no dice en qué idioma están los menús del complemento.

## Lista de control antes de presentar

- Duplica la presentación antes de la primera edición.
- Aplica la plantilla antes de pedir contenido.
- Comprueba cada cifra contra la fuente original: la IA puede rellenar huecos con datos falsos.
- Revisa que los gráficos sean nativos y editables, no imágenes pegadas.
- Guarda las Instructions y las skills (copia del texto o Save to claude.ai) antes de reinstalar o cambiar de equipo.
- Si falta el historial tras una actualización de Windows, no borres la caché de complementos de Office.
- No uses plantillas de terceros sin revisar y lee las confirmaciones antes de aceptar.

## ¿Cuándo no merece la pena Claude en PowerPoint?

La ayuda no lo recomienda para entregables finales sin revisión humana, datos muy sensibles o regulados sin controles, ni para sustituir tu criterio de diseño y de hilo narrativo. Y si tu empresa ya paga Copilot o ChatGPT en PowerPoint, compara antes de sumar otra suscripción.

## Preguntas frecuentes

**¿Claude en PowerPoint es gratis?**
No. Se instala gratis, pero pide un plan de pago (Pro, Max, Team o Enterprise) y gasta los mismos límites de tu cuenta. En Gratis no está; queda Claude Slides en el chat.

**¿Funciona en PowerPoint 2016 o 2019?**
No. La ayuda excluye las licencias perpetuas o por volumen. Necesitas PowerPoint para la web, Windows con Microsoft 365 (compilación 16.0.13127.20296 o posterior) o Mac 16.46 con macOS 13.3 o posterior.

**¿Sirve en Mac?**
Sí, con PowerPoint para Mac 16.46 o posterior y macOS 13.3 o posterior; con un macOS anterior, usa PowerPoint para la web.

**¿Puede cambiar solo una diapositiva sin rehacer todo el mazo?**
Sí. Selecciona la diapositiva y pide el cambio: la ayuda dice que edita esa diapositiva sin regenerar el resto y conserva el formato.

**¿Qué cambió el 16 de diciembre de 2026?**
Claude for PowerPoint empezó a construir varias diapositivas a la vez, usando la primera como guía de estilo, y mejora el seguimiento de plantillas y la elección de gráficos. La ayuda aún no lo describe y el registro de cambios no da cifras de velocidad.

**¿Puede usar las cifras de un Excel abierto?**
Sí, si tienes plan de pago, los cuatro complementos instalados y «Let Claude work across files» encendido en cada uno, con sesión directa de Claude y los archivos abiertos. Con Bedrock, Vertex AI, Foundry o pasarela no funciona.

**¿Dónde se guarda el historial de chats?**
En el navegador del dispositivo (IndexedDB), máximo 50 conversaciones por usuario, organización y app; no se sincroniza, se borra en Configuración y la sesión caduca a los 27–30 días. Borrarlo elimina solo la copia local.

**¿Por qué no aparece el complemento?**
Lo más común es que el administrador de Microsoft 365 bloquee la tienda de Office; también con PowerPoint 2016 o 2019 permanente, iPad, Android o compilaciones antiguas. Instala la ficha «Claude for Microsoft 365» y actívalo en Inicio → Complementos (Windows) o Herramientas → Complementos (Mac).

Si buscas el mismo complemento en documentos, [Claude en Word](/posts/claude-en-word/) repasa las líneas rojas del 16 de diciembre y qué páginas oficiales se contradicen; para hojas de cálculo, [Claude en Excel](/posts/claude-en-excel/) explica sus fallos conocidos y el historial. Para comparar con el de OpenAI, [ChatGPT en PowerPoint](/posts/chatgpt-en-powerpoint/) repasa sus planes y límites, y para Google Slides, [Gemini en Google Slides](/posts/gemini-en-google-slides/) cuenta cómo activarlo y qué pide cada plan. Para el correo y el calendario, [Claude en Outlook](/posts/claude-en-outlook/) repasa el mismo complemento en Outlook: versiones compatibles, consentimiento de Microsoft Graph y páginas oficiales que se contradicen.

*Última verificación: 30 de diciembre de 2026.*
