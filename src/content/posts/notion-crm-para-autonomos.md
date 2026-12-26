---
title: "Notion como CRM para autónomos: 3 bases y 20 minutos de montaje"
description: "Un CRM en Notion para autónomos que se mantiene: tres bases, una vista de seguimiento de hoy, la fórmula de días sin contacto y 10 minutos semanales."
pubDate: 2026-12-10
category: "Notion y Productividad"
tags:
  - notion
  - crm
  - autonomos
  - ventas
  - productividad
heroImage: "/images/hero-notion-crm.jpg"
draft: false
---

Un cliente potencial te escribió hace tres semanas. Respondiste, enviaste el presupuesto y ahí quedó. No lo perdiste por el precio: lo perdiste porque nadie puso una fecha para volver a escribir. Ese fallo es el que arregla un CRM, y para un autónomo no hace falta comprar uno: se monta en Notion en unos veinte minutos.

Esta guía monta solo la parte comercial —quién es el contacto, qué oportunidad hay abierta y qué pasó en la última conversación—: una libreta que dice cada mañana a quién escribir. Para proyectos, tareas y facturación ya está la guía de [un sistema mínimo de Notion para negocios pequeños](/posts/notion-para-pequenos-negocios/); monta primero uno de los dos, no los dos a la vez.

*Última verificación: diciembre de 2026. Notion cambia su interfaz y sus planes con frecuencia; si un botón no aparece donde dice esta guía, revisa la página oficial antes de asumir que algo está roto.*

## Qué debe hacer un CRM de autónomo (y qué no)

Un CRM de autónomo tiene que responder tres preguntas en menos de diez segundos: **¿con quién hablé, qué está pendiente con esa persona y a quién le toca hoy?** Todo lo que no ayude a responderlas es decoración.

Por eso este sistema no incluye embudos de ocho etapas, puntuaciones automáticas de leads ni paneles con doce gráficos. Un autónomo no tiene un equipo comercial mirando métricas: tiene dos horas entre proyectos y necesita saber a quién escribir antes de que se enfríe la conversación.

Lo que sí debe cumplir:

- **Una sola ficha por persona**, con el teléfono y el correo en el mismo sitio.
- **Un estado claro** de cada oportunidad y un campo de próximo paso con fecha.
- **Un historial corto** de lo hablado, para no preguntar dos veces lo mismo.
- **Una vista diaria** que se abra sin pensar, aunque tengas prisa.

### ¿Notion o un CRM dedicado?

La respuesta corta: Notion sirve si trabajas solo o con un socio, cierras entre dos y veinte proyectos al mes y no necesitas correos automáticos. Si vendes por secuencias de email, haces seguimiento de aperturas o gestionas un equipo con cuotas, un CRM dedicado ahorra más de lo que cuesta.

| Criterio | Notion como CRM | CRM dedicado |
|---|---|---|
| Costo | El plan que ya usas | Suscripción mensual por usuario |
| Curva de montaje | Tarde de 20 minutos, tú lo diseñas | Configuración guiada, más rígida |
| Seguimiento de correos abiertos | No | Sí |
| Secuencias automáticas de email | No (solo con Make, Zapier o n8n) | Sí |
| Registro de llamadas | Manual | A veces automático con telefonía |
| Libertad para adaptarlo | Total | Limitada al producto |
| Ideal para | Autónomos y negocios de servicios pequeños | Equipos de ventas con volumen |

Si la balanza se inclina a Notion, sigue. Si necesitas la columna derecha de la tabla, ninguna plantilla gratuita te va a resolver eso.

## Las tres bases del sistema

El CRM se sostiene en tres bases de datos relacionadas. Tres, no siete: cada base extra es un lugar más donde hay que acordarse de entrar.

![Tres bases conectadas —contactos, oportunidades e interacciones— bastan para no perder el hilo comercial.](/images/post-notion-crm-tres-bases.jpg)

### Base 1 — Contactos

Es el directorio. Una fila por persona, con nombre, empresa o proyecto, correo, teléfono y origen (de dónde llegó: recomendación, Instagram, formulario de la web, evento). El campo **Origen** parece decorativo hasta que llevas tres meses y descubres que la mitad de tus clientes vienen del mismo sitio.

Regla: si alguien te escribe y no está aquí, se crea la ficha antes de responder. Sin excepciones, porque el contacto que solo existe en WhatsApp no existe.

### Base 2 — Oportunidades

Es el corazón del CRM: cada fila es una venta posible, no una persona. Una misma persona puede tener dos oportunidades abiertas (una web y un mantenimiento, por ejemplo) y eso debe verse por separado.

| Propiedad | Tipo | Para qué sirve |
|---|---|---|
| Oportunidad | Título | Nombre corto: "Web tienda de Ana" |
| Contacto | Relación → Contactos | Une la venta con la persona |
| Etapa | Selección | Nuevo, Contactado, Reunión hecha, Propuesta enviada, Negociación, Ganado, Perdido |
| Valor estimado | Número | Sin moneda: solo el número, para sumar |
| Próxima acción | Texto | Lo concreto: "llamar el martes", "reenviar propuesta" |
| Próximo seguimiento | Fecha | La propiedad más importante de todo el sistema |
| Último contacto | Fecha | Se actualiza cada vez que hablas con la persona |
| Días sin contacto | Fórmula | Calcula sola cuánto tiempo lleva parada |
| Motivo de pérdida | Texto | Solo se rellena al pasar a Perdido |
| Notas | Texto | Tres líneas, no un diario |

Las etapas importan menos de lo que parece, pero tienen que ser **pocas y excluyentes**. Si «Contactado» y «En conversación» significan lo mismo, cada fila acabará en una etapa distinta y el tablero dejará de ser fiable.

### Base 3 — Interacciones

Aquí se registra lo que pasó: fecha, contacto, canal (llamada, correo, reunión, WhatsApp), un resumen de dos o tres líneas y el acuerdo al que llegasteis. Se relaciona con Contactos y con Oportunidades.

¿No es demasiado? Es la base que más se agradece a los tres meses: cuando alguien vuelve a las seis semanas y dice «como te comenté», lees en diez segundos qué te comentó. Y si entra un socio, el historial no vive solo en tu cabeza.

## Días sin contacto: la fórmula que decide a quién escribir hoy

La pregunta que rompe todos los CRM caseros es esta: *¿a quién tengo que escribir hoy?* Si la respuesta exige abrir cuatro vistas y pensar, no la vas a buscar. La solución son dos fechas y una fórmula.

1. **Último contacto**: la actualizas cada vez que hay una llamada, un correo o una reunión. Si te da pereza, actualízala al terminar la conversación, antes de mirar otra cosa.
2. **Días sin contacto**: una propiedad de tipo Fórmula que resta esa fecha a la fecha de hoy y devuelve los días transcurridos. En Notion se escribe con `dateBetween(now(), prop("Último contacto"), "days")`; si tu espacio usa el editor de fórmulas nuevo, el asistente te ofrece la función equivalente. Prueba con dos filas de fechas conocidas antes de confiar en el número.
3. **Próximo seguimiento**: la fecha en la que decidiste volver a escribir. Es una decisión humana, no un cálculo: la fórmula te avisa, pero tú eliges el día.

Con eso, la vista clave tiene un solo filtro: **Próximo seguimiento es hoy o anterior**, y la etapa no es Ganado ni Perdido. Se llama "Hoy", y es la primera pestaña que abres por la mañana. Si está vacía, tu día comercial está libre; si tiene cinco filas, ya sabes qué hacer antes de abrir el correo.

Un ajuste útil: trata aparte las oportunidades con **más de 14 días sin contacto**. Esas no necesitan un recordatorio amable, necesitan una decisión: un mensaje claro, un cierre o un «lo dejo estar». La peor opción es dejarlas meses fingiendo que siguen vivas.

## Las vistas que se usan de verdad

Tres vistas son suficientes. Cada una responde a una pregunta distinta y ninguna es decorativa.

| Vista | Tipo | Pregunta que responde |
|---|---|---|
| **Hoy** | Lista o tabla, filtrada por próximo seguimiento | ¿A quién escribo ahora? |
| **Embudo** | Tablero agrupado por Etapa | ¿Cuánto tengo abierto y dónde se atasca? |
| **Cerradas** | Tabla filtrada por Ganado o Perdido | ¿Qué pasó y por qué? |

![Un tablero por etapas muestra dónde se atascan las oportunidades; la vista de hoy dice qué hacer primero.](/images/post-notion-crm-embudo.jpg)

El tablero se mira una vez por semana. Su valor está en lo que revela: si cinco oportunidades llevan dos semanas en «Propuesta enviada», el problema no es tu seguimiento, es lo que envías en la propuesta.

La vista de cerradas es la que casi nadie crea y la que más enseña. Anotar el motivo de pérdida en una línea —precio, momento, eligió a otro, el proyecto se canceló— convierte las derrotas en información: a los diez cierres perdidos se ve un patrón, y ese patrón se corrige en la propuesta o en el precio, no en el CRM.

## Qué apuntar después de cada conversación

La regla de las tres líneas: después de cualquier llamada o reunión, escribe **qué se habló, qué acordasteis y cuál es el próximo paso con fecha**. Nada más. Un diario largo se abandona; tres líneas se escriben siempre.

Checklist para cerrar una conversación:

- [ ] La etapa de la oportunidad refleja la realidad (no la de la semana pasada).
- [ ] "Último contacto" tiene la fecha de hoy.
- [ ] "Próximo seguimiento" tiene una fecha futura concreta.
- [ ] "Próxima acción" dice qué vas a hacer tú, no "hacer seguimiento".
- [ ] Si enviaste una propuesta, está enlazada en las notas.

La tercera casilla es la que salva clientes. Una oportunidad nunca se queda sin fecha de próximo seguimiento: si el cliente dijo "te escribo yo", tú pones una fecha para comprobar si escribió.

## Montar el CRM en 20 minutos y mantenerlo con 10 a la semana

| Minutos | Qué haces |
|---|---|
| 0–3 | Creas una página "CRM" y dentro tres bases: Contactos, Oportunidades, Interacciones |
| 3–8 | Añades las propiedades de la tabla de Oportunidades, con las siete etapas |
| 8–11 | Relacionas Oportunidades con Contactos e Interacciones |
| 11–14 | Creas la fórmula de días sin contacto y la pruebas con dos fechas |
| 14–17 | Montas las vistas Hoy, Embudo y Cerradas |
| 17–20 | Cargas tus tres conversaciones más recientes, con sus fechas reales |

No cargues tu agenda entera el primer día. Con tres oportunidades reales ya sabes si el sistema te sirve; si funciona una semana, añades el resto. Migrar doscientos contactos antes de saber si te gusta el diseño es la forma más rápida de abandonarlo.

La rutina de mantenimiento es semanal y corta: **diez minutos el viernes**. Revisas la vista Hoy, decides qué pasa con las oportunidades de más de 14 días sin contacto, actualizas las etapas que se quedaron atrás y anotas una cosa que hayas aprendido de los cierres de la semana. Con eso el CRM no se convierte en un archivo histórico.

## Dónde entra la IA (y qué no delegar)

La IA no debe rellenar el CRM por ti: si inventa un dato que no existe, la vista miente y dejas de confiar en ella. Donde sí ayuda es en las tres tareas que dan pereza después de una llamada.

**1. Redactar el correo de seguimiento** a partir de las notas. Pega las tres líneas y pide un texto corto, en español neutro, sin prometer nada que no esté escrito:

```
A partir de estas notas de una llamada con un cliente, escribe un correo de
seguimiento de máximo 120 palabras: agradece, resume en dos líneas lo acordado
y propón el próximo paso con la fecha que aparece en las notas. No añadas
precios, plazos ni condiciones que no estén escritos.
[pega las notas]
```

**2. Resumir por qué se pierden las oportunidades.** Copia los motivos de pérdida de las últimas semanas y pide que agrupe patrones. Funciona mejor con diez casos reales que con dos.

**3. Convertir una reunión en tres líneas.** Pega la transcripción y pide exactamente eso: qué se habló, qué se acordó y próximo paso. Si la IA no encuentra un acuerdo, que escriba "sin acuerdo" en lugar de suponerlo. Es el mismo criterio que aplicamos en los [correos de trabajo con ChatGPT](/posts/correos-de-trabajo-con-chatgpt/): la IA redacta, tú verificas y firmas.

Lo que no se delega: decidir la etapa, poner la fecha de seguimiento y enviar el mensaje. Y ningún texto generado sale hacia un cliente sin que lo lea una persona. Si dudas de qué herramienta usar para estas tareas, la comparativa de [Claude y ChatGPT para trabajo de oficina](/posts/claude-o-chatgpt-para-trabajo-de-oficina/) parte de pruebas concretas, no de folletos.

## Límites, errores y preguntas frecuentes

### Lo que Notion no hace como CRM

No avisa si el cliente abrió tu propuesta, no envía secuencias automáticas de correo y no registra llamadas por sí solo. Las automatizaciones de bases de datos dependen del plan que tengas, y los límites cambian con frecuencia: consúltalos en la página oficial de Notion antes de diseñar un flujo que dependa de ellas. Para el día a día de un autónomo, esas carencias suelen ser irrelevantes; si te bloquean de verdad, es señal de que necesitas un CRM dedicado. Los avisos internos (un contacto nuevo, una factura vencida) sí se pueden automatizar sin salir de Notion: están detallados en [las automatizaciones de Notion que ahorran trabajo](/posts/automatizaciones-en-notion/).

### Cinco errores que hacen que el CRM muera

1. **Copiar una plantilla de 40 propiedades.** Se ve profesional y se abandona en dos semanas.
2. **No poner fecha de próximo seguimiento.** Una oportunidad sin fecha no existe: se queda en el limbo hasta que el cliente se olvida de ti.
3. **Usar la base de contactos como agenda personal.** Mezclar amigos, familia y clientes hace que la vista deje de ser útil.
4. **Guardar datos sensibles en las notas.** Datos de pago, documentos de identidad o información de salud no van en un CRM de Notion. Si compartes una página, el enlace público lo ve cualquiera que lo tenga.
5. **Automatizar antes de tener la rutina.** Un flujo que mueve tarjetas solo añade ruido si nadie revisa las tarjetas.

### Preguntas frecuentes

**¿Necesito el plan de pago de Notion para usar este CRM?**
Para una persona que trabaja sola, el plan gratuito suele alcanzar: bases de datos, relaciones, fórmulas y vistas están disponibles. Lo que cambia en los planes de pago son los invitados, el historial de versiones y ciertas automatizaciones. Los límites cambian a menudo: confirma el tuyo en la página oficial.

**¿Puedo usar el CRM desde el celular?**
Sí, con la app de Notion. La vista Hoy funciona bien en pantalla pequeña si dejas pocas columnas visibles. Para reuniones presenciales, abre la ficha del contacto antes de entrar y apunta las tres líneas al salir.

**¿Cómo paso mis contactos desde Excel?**
Importa el archivo como CSV y crea una base a partir de él. Antes de importar deja una sola fila de encabezados, sin celdas combinadas y con las fechas en un único formato; si tu hoja usa otro separador de argumentos, la guía sobre [separadores en Excel](/posts/punto-y-coma-o-coma-en-excel/) explica por qué a veces la importación se rompe.

**¿Sirve para un equipo de dos o tres personas?**
Sí, con dos condiciones: permisos claros y una persona responsable por oportunidad. Notion permite acceso de solo lectura a quien solo consulta; si tres personas tocan la misma venta sin dueño definido, ninguna vista será fiable.

**¿Debo guardar aquí los datos personales de mis clientes?**
Solo lo necesario para trabajar: nombre, contacto y notas de la relación. Consulta las condiciones de Notion y la normativa de protección de datos que te aplique en tu país; esta guía no es asesoría legal.

## Empieza con tres oportunidades reales

Un CRM de autónomo no se juzga por lo bonito que queda en una captura, sino porque el viernes siguiente siga teniendo fechas verdaderas. Tres bases, una vista llamada Hoy, una fórmula que dice cuánto lleva parada cada venta y diez minutos a la semana: con eso se deja de perder clientes por olvido.

Abre Notion ahora y crea la primera base con las tres conversaciones que tengas abiertas esta semana. Si al terminar sabes exactamente a quién escribir mañana, ya tienes un CRM; lo demás es ampliación. Y si la mayoría de esas conversaciones llegan por WhatsApp, conviene decidir antes qué responde un bot y qué responde una persona: está en [automatizar WhatsApp Business con IA](/posts/automatizar-whatsapp-business-con-ia/). Si llegan por correo, [Notion Mail cerró en 2026](/posts/notion-mail-cerro/) explica cómo llevarlas otra vez a tu base de datos con un agente.
