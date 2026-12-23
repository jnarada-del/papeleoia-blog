---
title: "Notion para pequeños negocios: el sistema mínimo que sí vas a mantener"
description: "Un sistema de Notion para negocios pequeños que no muere en dos semanas: tres bases, cinco vistas y una rutina de 15 minutos."
pubDate: 2026-12-09
category: "Notion y Productividad"
tags:
  - notion
  - pequenos-negocios
  - productividad
  - automatizacion
heroImage: "/images/hero-notion-negocios.jpg"
draft: false
---

Casi todo el mundo que empieza con Notion comete el mismo error en la primera semana: montar un sistema de siete bases de datos, cuatro tableros, etiquetas de colores y una página de inicio con portada. Dos semanas después nadie lo abre, las tareas están desactualizadas y el negocio vuelve al cuaderno y al chat de WhatsApp.

El problema no es Notion. Es que se diseñó para el día uno (cuando hay entusiasmo) y no para el día treinta (cuando hay clientes, prisas y nadie quiere rellenar campos).

Este artículo propone lo contrario: **el sistema más pequeño que resuelve tres preguntas** — quién es mi cliente, qué estoy haciendo para él y qué toca hoy. Si eso funciona tres meses, se amplía. Si no funciona, no hay plantilla que lo salve.

## Por qué la mayoría de los sistemas en Notion mueren en dos semanas

Tres causas, siempre las mismas:

1. **Demasiadas bases.** Cada base nueva es un lugar más donde hay que recordar entrar. Con siete, el equipo se pierde.
2. **Demasiados estados.** Si "En progreso", "En curso", "Trabajando" y "Activo" significan lo mismo, nadie sabe cuál elegir y todos eligen uno distinto.
3. **Nadie definió la rutina.** Sin un momento fijo de la semana para actualizar, la información envejece y deja de ser confiable. Y cuando la información no es confiable, se abandona.

La regla que evita las tres: **si una vista no responde a una pregunta que alguien hace cada semana, no se crea.**

## Antes de crear nada: tres decisiones

Estas tres respuestas valen más que cualquier plantilla. Escríbelas en una nota antes de abrir Notion.

| Decisión | Pregunta | Ejemplo de respuesta |
|---|---|---|
| **Qué vive dónde** | ¿Qué va en Notion y qué se queda fuera? | Sí: clientes, proyectos, tareas, acuerdos. No: contraseñas, archivos pesados, conversaciones de WhatsApp |
| **Quién actualiza** | ¿Una persona o el equipo? ¿Con qué frecuencia? | Una persona actualiza; el equipo solo lee y comenta |
| **Qué no se guarda** | ¿Qué información de clientes no debe estar aquí? | Datos de pago, documentos de identidad, información de salud |

La tercera decisión es la que casi nadie toma y la que genera problemas después. Si guardas datos sensibles de clientes en una herramienta que compartes con freelancers o proveedores, estás creando un riesgo que no necesitas.

## Las tres bases mínimas

![Tres bases conectadas —clientes, proyectos y tareas— bastan para ordenar un negocio pequeño.](/images/post-notion-sistema-minimo.jpg)

Con tres bases conectadas se resuelve la mayor parte de la gestión de un negocio pequeño.

### Base 1 — Clientes

| Propiedad | Tipo | Para qué |
|---|---|---|
| Nombre | Título | Nombre de la persona o empresa |
| Estado | Estado | Activo, potencial, pausado, cerrado |
| Contacto | Texto o email | Correo o WhatsApp principal |
| Responsable | Persona | Quién lleva la relación |
| Próximo paso | Texto | La siguiente acción concreta |
| Proyectos | Relación | Enlaza con la base de proyectos |

### Base 2 — Proyectos

| Propiedad | Tipo | Para qué |
|---|---|---|
| Proyecto | Título | Con verbo: "Rediseño web", no "Web" |
| Cliente | Relación | A qué cliente pertenece |
| Estado | Estado | Nuevo, en curso, bloqueado, en revisión, cerrado |
| Fecha objetivo | Fecha | Cuándo se entrega o se revisa |
| Responsable | Persona | Una sola persona |
| Tareas | Relación | Enlaza con la base de tareas |
| Progreso | Rollup | % de tareas completadas |

### Base 3 — Tareas

| Propiedad | Tipo | Para qué |
|---|---|---|
| Tarea | Título | Acción concreta: "Enviar presupuesto a Ana", no "Presupuesto" |
| Proyecto | Relación | A qué proyecto pertenece |
| Estado | Estado | Pendiente, hoy, en curso, hecha |
| Fecha | Fecha | Cuándo se hace o se revisa |
| Bloqueo | Texto | Solo si está bloqueada: qué falta y de quién |

Dos reglas de contenido que hacen la diferencia entre un sistema usado y uno abandonado:

- **Toda tarea tiene un verbo y un destinatario.** "Revisar factura de proveedor" funciona; "facturas" no.
- **Toda tarea bloqueada dice qué falta.** Si no sabes qué falta, no es una tarea: es una pregunta.

## Cómo se conectan (la parte que casi nadie configura bien)

La relación entre las tres bases es lo que convierte tres listas en un sistema:

1. En **Proyectos**, crea una propiedad de relación hacia **Clientes**. Permite varios clientes por proyecto, pero empieza con uno.
2. En **Tareas**, crea una relación hacia **Proyectos**. Cada tarea apunta a un proyecto.
3. En **Proyectos**, añade una propiedad **Rollup** sobre la relación de tareas, que calcule el porcentaje de tareas con estado "Hecha".

Con eso, la ficha del proyecto te dice en un vistazo cuánto falta, sin abrir nada más. Y en la ficha del cliente ves todos sus proyectos activos y el próximo paso.

Un consejo práctico: **no empieces por las fórmulas**. Las propiedades de fórmula y los rollups complejos son la causa más común de abandono en la primera semana. Añade el rollup de progreso y detente ahí. Si en un mes necesitas más, lo añades con criterio.

## Las cinco vistas que de verdad se usan

Las vistas son gratis de crear y caras de mantener. Estas cinco cubren lo que un negocio pequeño consulta a diario:

| Vista | Base | Filtro | Pregunta que responde |
|---|---|---|---|
| **Hoy** | Tareas | Fecha = hoy y estado ≠ hecha | ¿Qué hago ahora? |
| **Esta semana** | Tareas | Fecha en los próximos 7 días | ¿Qué viene? |
| **Proyectos activos** | Proyectos | Estado = en curso | ¿Qué tengo abierto y con quién? |
| **Bloqueados** | Tareas o proyectos | Estado = bloqueado | ¿Qué me está frenando y de quién depende? |
| **Clientes sin próximo paso** | Clientes | Próximo paso vacío | ¿A quién estoy dejando enfriar? |

La última es la más rentable y la que nadie crea. En un negocio de servicios, el dinero se pierde en los clientes que quedaron "para luego".

Si una vista deja de usarse un mes, archívala. No la dejes en la barra lateral: cada elemento que no usas hace que el sistema se vea más pesado de lo que es.

## La rutina semanal de 15 minutos

![Quince minutos fijos a la semana mantienen el sistema vivo; el resto es mantenimiento.](/images/post-notion-rutina-semanal.jpg)

El sistema no se mantiene solo. Se mantiene con quince minutos fijos, preferiblemente el mismo día y a la misma hora.

1. **Revisa bloqueados** (3 min). Cada bloqueo necesita un responsable y una fecha, o se convierte en un proyecto muerto.
2. **Cierra lo hecho** (2 min). Tareas terminadas que siguen en "en curso" hacen que todas las vistas mientan.
3. **Actualiza próximos pasos de clientes** (5 min). Mira la vista "Clientes sin próximo paso" y escribe uno por cliente.
4. **Convierte notas de reunión en tareas** (3 min). Si una reunión no generó tareas ni decisiones, no pasó nada.
5. **Borra una vista o propiedad que no uses** (2 min). El mantenimiento también es restar.
6. **Exporta un respaldo** (mensual, no semanal). Notion permite exportar a CSV y Markdown; hazlo una vez al mes y guárdalo fuera de Notion.

## Dónde entra la IA (y dónde no)

Notion incluye funciones de IA, pero su disponibilidad depende del plan y cambia con frecuencia: comprueba qué incluye el tuyo antes de diseñar el flujo alrededor de ella.

### Donde sí ayuda

- **Resumir notas de reunión** pegadas en una página del proyecto.
- **Redactar el primer borrador** de una propuesta o de un correo, partiendo de los datos del propio proyecto.
- **Convertir texto libre en tareas**, cuando llegas de una llamada con notas desordenadas.
- **Buscar dentro del espacio de trabajo** para encontrar dónde se habló de un tema.

### Donde no ayuda (o es peligroso)

- Decidir prioridades. La IA no sabe qué cliente paga este mes ni qué proyecto tiene una penalización por retraso.
- Rellenar datos de clientes. Si un campo está vacío, que quede vacío; no que lo invente.
- Sustituir la revisión. Cualquier texto que salga hacia un cliente lo lee una persona antes.

Tres pedidos que funcionan bien, para copiar:

```
Convierte estas notas de reunión en: (1) tres decisiones tomadas, (2) tareas con
responsable y fecha, (3) preguntas que quedaron abiertas. Si no se mencionó un
responsable o una fecha, escribe "sin asignar" en lugar de suponerlo.
[pega las notas]
```

```
A partir de la descripción del proyecto y de estas tareas completadas, escribe el
borrador de un correo de avance para el cliente, en español neutro, máximo 150 palabras,
sin prometer fechas que no aparezcan en las tareas.
[pega la descripción y la lista de tareas]
```

```
Revisa esta propuesta y marca solo tres cosas: frases ambiguas, compromisos que no
están respaldados en el documento y datos que debería verificar antes de enviarla.
No reescribas el texto completo.
```

La tercera es la más útil a largo plazo: convierte a la IA en revisora, no en autora. Un texto revisado por IA y firmado por una persona sigue siendo tuyo; un texto generado y enviado sin leer es un riesgo con el nombre del negocio.

## Automatizaciones: qué sí y qué no

Notion tiene automatizaciones propias (según el plan) y se puede conectar con Make, Zapier o n8n. La pregunta no es "¿se puede?", es "¿debe moverse solo?".

| Automatización | ¿Vale la pena? | Por qué |
|---|---|---|
| Crear tarea recurrente cada lunes | Sí | Se repite y no requiere criterio |
| Avisar cuando una tarea queda bloqueada | Sí | El valor está en que alguien lo vea |
| Mover tareas a "hecha" automáticamente | **No** | Si nadie confirma, la vista miente |
| Crear proyecto desde formulario | Sí, si hay volumen | Ahorra transcripción manual |
| Enviar correos al cliente desde Notion | **No** | Un error de automatización llega al cliente y no se puede deshacer |
| Sincronizar con el calendario | Sí, según uso | Útil si de verdad se revisa el calendario |

Regla general: **automatiza el flujo de información (registrar, avisar, recordar), no el juicio ni la relación con el cliente.** Una felicitación automática con el nombre equivocado cuesta más que no enviarla.

La versión larga de esta tabla —cinco automatizaciones con su activador y su acción, las tres que solo añaden ruido y cómo medir si de verdad ahorran tiempo— está en [automatizaciones en Notion que ahorran trabajo](/posts/automatizaciones-en-notion/).

## Permisos y datos de clientes

Antes de invitar a alguien, decide qué puede ver:

- **Separa lo interno de lo compartido.** Si trabajas con clientes o proveedores, dales acceso a una página o base concreta, no a todo el espacio de trabajo.
- **Usa permisos de solo lectura** cuando la otra persona únicamente necesita consultar.
- **Revisa invitados una vez al mes.** Los accesos se acumulan y nadie los limpia.
- **No compartas enlaces públicos** con información interna: un enlace público es accesible para cualquiera que lo tenga.
- **Consulta las condiciones** de Notion y, si manejas datos personales de clientes, las normas que te apliquen en tu país. Este artículo no es asesoría legal.

## Plan de 30 días

| Semana | Qué hacer | Resultado |
|---|---|---|
| 1 | Crear las tres bases con las propiedades de la tabla. Sin vistas todavía | Estructura lista |
| 2 | Cargar 5 clientes reales y 3 proyectos reales. Crear las vistas "Hoy" y "Proyectos activos" | El sistema ya tiene datos tuyos |
| 3 | Añadir la relación tareas↔proyectos y el rollup de progreso. Primera rutina semanal | El proyecto muestra avance |
| 4 | Revisar qué vistas usaste y cuáles no. Borrar las que no. Invitar al equipo con permisos mínimos | Sistema estable |

Al final del mes hazte una pregunta: ¿podrías decirme, sin abrir nada más, qué tienes que hacer hoy y para quién? Si la respuesta es sí, el sistema funciona. Si no, el problema no es que falte una función: es que sobra algo.

## Cinco errores que matan el sistema

1. **Empezar por la plantilla de otro.** Una plantilla de 40 propiedades se ve profesional y se abandona en una semana. Empieza con tres bases y añade cuando duela.
2. **Mezclar uso personal y de negocio en el mismo espacio.** Funciona hasta que invitas a alguien.
3. **Usar Notion como gestor de archivos.** Guarda los archivos donde corresponda y enlázalos.
4. **No cerrar tareas.** Una vista con 80 tareas abiertas deja de mirarse.
5. **Automatizar antes de estabilizar.** Automatizar un proceso que cambia cada semana solo produce errores más rápido.

## Preguntas frecuentes

**¿Necesito el plan de pago para un negocio pequeño?**
Depende de cuántas personas lo usen y de qué funciones necesites (historial de versiones, invitados, permisos, automatizaciones). Los límites cambian con frecuencia: revisa la página de precios oficial antes de decidir. Para una sola persona, el plan gratuito suele alcanzar para empezar.

**¿Notion reemplaza a un CRM?**
Para un negocio de servicios con pocos clientes y ciclos cortos, sí: una base de clientes con estado y próximo paso cubre lo esencial. Si lo que quieres es seguir oportunidades y propuestas, el [CRM en Notion para autónomos](/posts/notion-crm-para-autonomos/) monta solo esa parte. Si necesitas embudos automáticos, correos masivos o integraciones con telefonía, necesitas un CRM dedicado.

**¿Puedo migrar lo que ya tengo en Excel?**
Sí: importa el archivo como CSV y crea una base a partir de él. Antes de importar, deja una sola fila de encabezados, sin celdas combinadas y con las fechas en un único formato.

## Empieza con lo mínimo

Un negocio pequeño no necesita un sistema que impresione en una captura de pantalla. Necesita uno que siga actualizado el mes que viene: tres bases, cinco vistas, quince minutos a la semana y una regla clara sobre lo que no se guarda.

Si ya tienes claro qué clientes, proyectos y tareas llevas esta semana, tienes todo lo necesario para montarlo hoy. Si todavía no lo tienes claro, ninguna plantilla te lo va a resolver: primero escribe la lista en papel, después pásala a Notion.

Si entre las bases del negocio está el control de stock, [inventario en Notion](/posts/inventario-en-notion/) explica cómo montarlo con dos bases, un rollup y sus límites reales.

Y si en algún momento aparece el aviso de que te has quedado sin bloques, antes de pagar conviene saber qué estás comprando: [Notion gratis vs de pago](/posts/notion-gratis-vs-pago/) compara los límites reales del plan gratuito con lo que añaden Plus y Business. Si lo que te tienta es la IA de Notion, [Notion AI gratis](/posts/notion-ai-gratis/) aclara qué incluye la prueba y cuándo hay que pasar a Business. Y si ya tienes Business y quieres que algo vigile tus bases solo, [agentes de Notion](/posts/agentes-de-notion/) explica cómo crear un Agente personalizado con permisos y límites de crédito.

---

*Verificado en diciembre de 2026. Los planes, límites y funciones de IA de Notion cambian con frecuencia; revisa la documentación oficial antes de tomar decisiones de compra.*
