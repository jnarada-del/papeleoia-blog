---
title: "Automatizar WhatsApp Business con IA: qué es gratis y qué cobra Meta"
description: "Qué puedes automatizar gratis en WhatsApp Business, cuándo cobra Meta, las reglas de consentimiento y ventana de 24 horas, y qué no delegar."
pubDate: 2026-12-13
category: "Pequeños negocios"
tags:
  - whatsapp business
  - ia
  - automatizacion
  - pequeños negocios
  - atencion al cliente
heroImage: "/images/hero-whatsapp-ia.jpg"
draft: false
---

El cliente escribe a las nueve de la noche, pregunta el precio y no recibe respuesta hasta la mañana siguiente. La venta se fue a otro lado. Automatizar WhatsApp Business con IA parece la salida obvia, hasta que llegan las propuestas: una plataforma con cuota mensual, una agencia que factura por conversación, un tutorial que promete "un agente que atiende todo".

El problema casi nunca es la herramienta. Es que la automatización choca con reglas de Meta que nadie explica antes de venderte el plan: quién puede escribir primero, cuánto dura la ventana para responder, qué mensajes se cobran y qué uso del número termina en bloqueo.

Esta guía va al revés: primero las reglas y el costo real, después la herramienta. Datos verificados en diciembre de 2026.

## ¿Cuánto cuesta automatizar WhatsApp Business con IA?

Depende de por dónde sale el mensaje. Lo que envía la app de WhatsApp Business desde el celular es gratis. Lo que se envía por la API oficial (la Cloud API) se cobra por mensaje entregado, según la categoría y el país del destinatario.

Desde el 1 de julio de 2025 Meta cobra por mensaje y no por conversación. Y desde el 1 de octubre de 2026 volvió a cobrar las respuestas de servicio después de un tramo gratuito por número. Las categorías son cinco y cada mensaje entra en una sola:

| Categoría | Ejemplo | Cómo se cobra |
| --- | --- | --- |
| Servicio | Responder en la conversación abierta: "tu pedido sale mañana" | Primeros 1.000 mensajes de servicio al mes por número, gratis. Desde el 1.001, por entregado |
| Marketing | Promoción, novedad, carrito abandonado | Por mensaje entregado, tarifa propia por mercado |
| Utilidad | Confirmación de pedido, recordatorio de cita | Por entregado, tarifa por mercado y tramos por volumen |
| Autenticación | Código de verificación | Por entregado, tarifa por mercado y tramos por volumen |
| Meta Business Agent | Respuestas del agente de IA de Meta | Por tokens: 2 dólares por millón, unos 4 o 5 centavos por mensaje. Sin tramo gratuito |

Tres detalles que cambian la cuenta:

- **Los mensajes que escribe el cliente nunca se cobran.** Solo se factura lo que envía el negocio.
- **El tramo de 1.000 mensajes de servicio no se acumula:** se reinicia cada mes por número. Sin método de pago cargado, Meta entrega esos 1.000 y deja de entregar el resto.
- **Ventana de punto de entrada gratuito.** Si alguien llega desde un anuncio que lleva a WhatsApp, los mensajes de marketing, utilidad, autenticación y servicio no se cobran hasta siete días. Los de Meta Business Agent sí.

Para un negocio pequeño, responder dentro de la conversación cuesta cero o casi cero; lo caro son las campañas que tú inicias.

## Qué puedes automatizar gratis hoy, sin tocar la API

La app de WhatsApp Business trae tres automatizaciones nativas y las tres son gratuitas: **mensaje de bienvenida** (se envía solo cuando alguien inicia la conversación), **mensaje de ausencia** (responde fuera de horario, en vacaciones o cuando lo actives) y **respuestas rápidas** (atajos como `/horario` que pegan un texto ya escrito; no se envían solas).

| Herramienta | Qué resuelve | Dónde se queda corta |
| --- | --- | --- |
| Mensaje de bienvenida | Primer contacto y horario | Un solo texto: no lee la pregunta ni la responde |
| Mensaje de ausencia | Fuera de horario y fines de semana | No distingue una consulta de precio de un reclamo |
| Respuestas rápidas | Repetición al escribir | Dependen de que alguien las dispare a mano |
| Catálogo y etiquetas | Mostrar productos y ordenar chats | No responden nada por sí solos |

Con estas tres, un negocio que recibe veinte o cuarenta conversaciones al día resuelve buena parte del trabajo. Si tu caso es ese, no necesitas API ni agente: necesitas escribir bien tres mensajes. La IA empieza a tener sentido cuando el volumen supera lo que una persona contesta.

## Las cinco reglas de Meta que deciden si la automatización aguanta

Estas reglas casi no aparecen en los tutoriales y son las que separan un bot que dura años de uno que termina con el número limitado.

### 1. Consentimiento antes del primer mensaje

Desde la actualización de noviembre de 2024 de la política de mensajería, no puedes escribir a alguien si no te dio su número **y** no aceptó recibir tus mensajes o llamadas. El consentimiento puede ser general y no exclusivo de WhatsApp, pero debe decir que la persona acepta recibir comunicación del negocio y el nombre de ese negocio.

Sirve un formulario web, un SMS, una llamada con menú o un papel firmado en el local. No sirve importar la agenda del celular y mandar la promoción: eso es mensaje no solicitado, y el castigo llega como caída de calidad y bloqueo, no como aviso.

### 2. La ventana de 24 horas

Cuando un cliente te escribe se abre una ventana de 24 horas. Mientras está abierta puedes responder con mensajes libres, sin plantilla ni aprobación previa; cada mensaje nuevo del cliente reinicia el contador. Cerrada la ventana, solo puedes escribir con una plantilla aprobada.

Esto define el diseño de cualquier agente: todo lo que quieras preguntar tiene que entrar en esa conversación. Un recordatorio para la semana siguiente no puede ir como mensaje libre, y ahí se rompen la mayoría de los flujos.

![Reloj sin números junto a una ventana por la que pasan burbujas de chat: la ventana de 24 horas](/images/post-whatsapp-ia-ventana.jpg)

### 3. Plantillas aprobadas y su calidad

Fuera de la ventana el único camino son plantillas de marketing, utilidad o autenticación. Meta las revisa al crearlas o editarlas y puede rechazarlas, pausarlas o retirar la aprobación después. Cada plantilla tiene una puntuación de calidad que influye en tus límites de mensajería.

Un rechazo frecuente no viene del texto sino de la categoría: si una promoción va como "utilidad" para pagar menos, Meta la reclasifica y te la cobra como marketing.

### 4. Rutas de escalamiento humano, obligatorias

Si respondes con automatización dentro de la ventana de 24 horas, la política de WhatsApp Business exige vías de escalamiento rápidas, claras y directas: pasar a un chat con una persona, un teléfono, un correo, soporte en tu web, visita al local o formulario de ayuda.

No es una recomendación de experiencia de usuario, es una condición de la plataforma. Un agente que nunca deriva no solo atiende mal: queda fuera de la política.

![Robot asistente entregando una burbuja de chat a una persona: el traspaso a un humano](/images/post-whatsapp-ia-derivacion.jpg)

### 5. Límites de mensajería y verificación del negocio

Cada cartera de negocio arranca con un límite de 250 usuarios únicos a los que puedes escribir fuera de la ventana en 24 horas. Para subir a 2.000 hay dos caminos: verificar el negocio o entregar 2.000 mensajes de plantilla con buena calidad en 30 días. Después los aumentos son automáticos —10.000, 100.000, sin límite— si mantienes la calidad y usas al menos la mitad del límite en siete días.

Traducido: una cuenta nueva no lanza una campaña a 5.000 contactos la primera semana ni con el dinero para pagarla. El límite es de entrega, no de facturación.

## La trampa que más números bloquea

Hay herramientas que se anuncian como "conecta tu WhatsApp en cinco minutos, sin API" y funcionan con una sesión de WhatsApp Web o algo instalado en el celular. No son la API oficial y van contra los términos de Meta. Cuando fallan no muestran un error: el número queda bloqueado, con la cartera de clientes adentro.

La vía oficial es la API de WhatsApp Business: cuenta de Meta Business con datos reales del negocio, políticas aceptadas y un número. Puede ser el que ya usas, aunque si lo migras la app deja de funcionar en él y el historial no pasa a la API.

Antes de elegir herramienta pregunta una cosa: ¿trabaja con la Cloud API oficial? Si la respuesta es "nos conectamos por WhatsApp Web", la decisión ya está tomada.

## Tabla de decisión: qué automatizar y qué no

La regla es una: automatiza lo que se repite y se contesta con un dato; deja a una persona lo que mueve dinero o emociones.

| Tarea | ¿Automatizar con IA? | Por qué |
| --- | --- | --- |
| Horarios, dirección, formas de pago, disponibilidad | Sí | Información fija y verificable |
| Calificación inicial: qué necesita y para cuándo | Sí | Ahorra tiempo; el cierre lo hace una persona |
| Confirmación de pedido y recordatorio de cita | Sí, con plantilla de utilidad | El caso de uso más rentable de la API |
| Reclamo, producto dañado, devolución | No | Una respuesta automática mal redactada escala el problema |
| Descuentos fuera de política o negociación | No | El agente no tiene autoridad para ceder |
| Datos de salud, documentos de identidad, tarjeta | No | No deben pasar por un chat automatizado |

### Cuándo no usar automatización

Si atiendes menos de diez conversaciones al día y contestas en menos de una hora, la app gratis con tres mensajes bien escritos rinde más que cualquier agente. Y si tus precios o tu stock cambian cada semana, automatizar antes de ordenar la información solo acelera el error: el bot repetirá el precio viejo con total seguridad.

## Cómo empezar sin pagar nada

1. **Mide una semana antes de decidir.** Conversaciones al día, cuántas fuera de horario y cuáles son las diez preguntas que más se repiten.
2. **Escribe las tres automatizaciones gratis** con la información real del negocio y actualízalas el día en que cambien los precios.
3. **Si todavía falta, elige motor.** Una plataforma cerrada es más simple y cobra plan mensual; n8n o Make dan más control. En los dos casos, confirma que trabajen con la API oficial.
4. **Prueba con conversaciones reales:** treinta o cuarenta mensajes escritos como escriben tus clientes, con errores y con audios. Define por escrito en qué punto el bot deriva y a quién le llega.

Antes de conectar nada a producción, comprueba: que el consentimiento existe y se puede demostrar; que sabes qué mensajes tuyos van con plantilla; que ninguna plantilla está pausada por calidad; que la ruta de escalamiento funciona fuera de horario; que el tramo de 1.000 mensajes está calculado por número y no por negocio; y que el agente no responde precios ni plazos que no estén en la información que le diste. Si el agente dejara de funcionar mañana, ¿el negocio sigue atendiendo? Si la respuesta es no, la automatización pasó de ser una ayuda a un punto único de falla.

## Lo nuevo de 2026: coexistencia y agente propio de Meta

### Un mismo número en la app y en la API

Antes había que elegir entre el número en la app o el número en la API. Con la incorporación de coexistencia, un mismo número puede seguir en la app de WhatsApp Business y estar conectado a la Cloud API a la vez. Lo configura un proveedor (Solution Partner o Tech Provider) con el flujo de Embedded Signup; no se activa desde un panel de ajustes por tu cuenta.

Los proveedores que lo implementan advierten, siguiendo la documentación de Meta, que se sincronizan los chats individuales de los últimos seis meses, que los grupos no se sincronizan, que las listas de difusión existentes pasan a solo lectura y que las herramientas de la app —catálogo, etiquetas, respuestas rápidas, mensajes de bienvenida y ausencia— no están disponibles del lado de la API. Si lo que buscas son esas etiquetas y ya no las encuentras, ahora se llaman listas: el paso a paso está en [etiquetas de WhatsApp Business, ahora Listas](/posts/etiquetas-whatsapp-business/). Y si quieres reservar el nombre de usuario de tu empresa, que es otra pieza del perfil, está en [nombre de usuario de WhatsApp Business](/posts/nombre-de-usuario-whatsapp-business/).

Dos consecuencias prácticas: los mensajes de la app siguen siendo gratuitos y los de la API siguen sus reglas y precios; y un mensaje enviado desde la app no abre ni extiende la ventana de 24 horas de la API.

### Meta Business Agent

En junio de 2026 Meta presentó su propio agente de IA para negocios dentro de la app: responde preguntas sobre tu negocio, recomienda productos del catálogo, agenda citas y deja que tú decidas cuándo interviene una persona. Empezar es gratis y Meta ha dicho que en los próximos meses se accederá por planes de suscripción.

Dos límites: no está en todos los países ni para todos los negocios —se abre de forma gradual y, si la opción no aparece en la pestaña de herramientas, se puede pedir la lista de espera— y no habla todos los idiomas, porque el idioma lo determina el número de teléfono. Si ya está disponible en tu mercado, probarlo es la vía más corta antes de montar n8n. Y si ya lo tienes conectado y quieres apagarlo, el paso a paso por nivel está en [cómo desactivar la IA de WhatsApp Business](/posts/desactivar-ia-whatsapp-business/). Eso es distinto de [ChatGPT en WhatsApp](/posts/chatgpt-en-whatsapp/): el contacto 1-800-CHATGPT es un asistente personal de OpenAI, no un canal de atención al cliente.

## Preguntas frecuentes

**¿Se puede automatizar WhatsApp Business gratis?** Sí, hasta cierto punto: la app incluye bienvenida, ausencia y respuestas rápidas sin costo, y la plataforma da 1.000 mensajes de servicio al mes por número. Un agente que responde preguntas abiertas ya requiere la API y un motor, y ahí empieza el gasto.

**¿Cuánto cuesta un agente de IA en WhatsApp?** Se cobran dos cosas: los mensajes entregados por Meta y el consumo del modelo que uses. Los de servicio dentro del tramo gratuito no cuestan; las plantillas de marketing y utilidad sí.

**¿Puedo usar la IA sin la API oficial?** No de forma segura. Las herramientas que se conectan por WhatsApp Web o con una app en el celular van contra los términos de Meta y el desenlace habitual es el número bloqueado.

**¿Necesito cambiar de número?** No necesariamente. Puedes migrar el actual a la API, sabiendo que el historial no pasa, o usar la coexistencia para mantenerlo en la app y en la API.

**¿Qué pasa si me equivoco de categoría en una plantilla?** Meta revisa y reclasifica: una promoción marcada como utilidad se cobra como marketing y puede afectar la calidad.

Si el siguiente paso es ordenar la parte comercial antes de automatizar, el [informe mensual de ventas con IA](/posts/informe-mensual-de-ventas-con-ia/) muestra qué cifras conviene tener limpias para saber si la conversación terminó en venta, y un [CRM mínimo en Notion para autónomos](/posts/notion-crm-para-autonomos/) evita que el bot resuelva la consulta y nadie registre el seguimiento. Para el texto de las respuestas sirve la misma lista de [correos de trabajo con ChatGPT](/posts/correos-de-trabajo-con-chatgpt/). Y si el bot deja al cliente esperando una respuesta pública en Google, en [responder reseñas de Google con IA](/posts/responder-resenas-de-google-con-ia/) está el reparto entre lo que redacta la IA y lo que aprueba una persona. Antes de configurar nada, el orden que evita prometer de más está en [atención al cliente con IA](/posts/atencion-al-cliente-con-ia/): tres niveles, el libro de respuestas aprobadas y cuatro números para medir. Y si todavía no sabes qué parte de tu semana merece un flujo, la auditoría de seis columnas de [automatizar tareas repetitivas con IA](/posts/automatizar-tareas-repetitivas-con-ia/) decide antes de abrir la herramienta. Para que el botón de mensaje de tu ficha de Google lleve a WhatsApp, [Gemini en tu Perfil de Empresa de Google](/posts/gemini-perfil-de-empresa-google/) explica el chat con WhatsApp y Messenger en Maps. Y si dudas entre la app gratuita y una suscripción de pago, [Meta One en WhatsApp Business](/posts/meta-one-whatsapp-business/) compara planes, precios y qué añade cada uno.

*Última verificación: diciembre de 2026. Precios, límites y funciones de Meta cambian por trimestre y por mercado; antes de contratar, contrasta la tarjeta de tarifas y la política de mensajería en la documentación oficial de WhatsApp Business.*
