---
title: "Copilot en Excel: qué hace, modos, planes y límites (enero 2027)"
description: "Copilot en Excel edita tu libro por ti: modos, planes, modelos GPT y Claude, límites y páginas oficiales que se contradicen (enero de 2027)."
pubDate: 2027-01-02
category: "Excel y Automatización"
tags:
  - copilot
  - excel
  - microsoft 365
  - ia
  - hojas de cálculo
  - verificación
heroImage: "/images/hero-copilot-excel-guia.jpg"
draft: false
---

Abres Excel y ves el botón de Copilot en la esquina inferior derecha. Si vienes de guías de 2024 o 2025, hay dos cambios importantes: Copilot ya no es solo un chat que sugiere fórmulas, sino que edita el libro directamente con tablas, gráficos y tablas dinámicas nativas, y desde abril de 2026 esa edición es la experiencia por defecto. El segundo es más incómodo: las páginas oficiales de Microsoft no coinciden entre sí sobre el autoguardado, los planes que lo incluyen, el conmutador de modelos o la disponibilidad por región.

Aquí tienes qué hace, los tres modos, la licencia que pide, los límites y las contradicciones oficiales, con la fecha de cada comprobación.

*Última verificación: 2 de enero de 2027, con las páginas de soporte de Copilot en Excel, las novedades mensuales de Excel, la página de precios individuales y las preguntas frecuentes de suscripciones de Microsoft consultadas ese día.*

## Respuesta rápida: ¿qué es Copilot en Excel y cómo se usa?

Es el asistente de Microsoft integrado en Excel para Microsoft 365. Se abre con el icono de la esquina inferior derecha del área de la hoja —Microsoft lo llama botón de acción dinámica— y le pides en lenguaje natural que edite el libro: crear hojas, escribir fórmulas, montar tablas y gráficos o analizar los datos sin tocarlos. No es gratis por sí solo: depende de tu suscripción a Microsoft 365 o de una licencia comercial de Copilot. Tiene tres modos —editar, planear y chat— y la FAQ oficial insiste en que en el modo de edición los cambios se aplican directamente, sin paso de aprobación.

Cinco nombres que suenan parecido:

<table>
  <thead>
    <tr><th>Nombre</th><th>Quién lo hace</th><th>Dónde vive</th><th>Qué necesitas</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Copilot en Excel</strong></td><td>Microsoft</td><td>Panel dentro de Excel (Windows, Mac, web, iPad, iPhone y Android)</td><td>Una licencia apta de Microsoft 365 o Copilot comercial</td></tr>
    <tr><td><strong>Copilot Chat</strong></td><td>Microsoft</td><td>Chat de Microsoft 365 en el navegador y en las apps</td><td>Cuenta de trabajo o centro educativo apta; da acceso a agentes como Analista e Investigador</td></tr>
    <tr><td><strong>Modo agente (Agent Mode)</strong></td><td>Microsoft</td><td>Nombre anterior de la edición con Copilot en Excel; su página de ayuda ya redirige a «Introducción a Copilot en Excel»</td><td>Lo que hoy se llama modo de edición o «Editar con Copilot»</td></tr>
    <tr><td><strong>Función COPILOT</strong></td><td>Microsoft</td><td>Fórmula de celda en vista previa</td><td>Retirada el 14 de septiembre de 2026; los libros existentes devuelven <code>#NAME?</code> al recalcular</td></tr>
    <tr><td><strong>Copilot en Word y PowerPoint</strong></td><td>Microsoft</td><td>Mismo botón de acción dinámica en esas apps</td><td>Edita documentos y diapositivas, no hojas de cálculo</td></tr>
  </tbody>
</table>

## ¿Cómo se abre y qué pasa al enviar una indicación?

El icono está en la esquina inferior derecha de la hoja. Con el panel cerrado, Alt+C lleva el foco al botón; con el panel abierto, F6 vuelve a él. Al enviar una indicación, Copilot analiza la tarea, arma un plan paso a paso y trabaja dentro del libro: ves su razonamiento en el panel y los cambios en directo. El botón Detener, a la derecha del campo de entrada, pausa o corta la tarea. Al terminar aparece Revisar ediciones debajo de la respuesta; los cambios ya están aplicados y no hay que aprobar cada uno. Donde esté disponible, Deshacer esta edición revierte un elemento y Deshacer todo revierte la solicitud completa. Microsoft advierte de que Revisar ediciones se está implementando y puede faltar en algunas cuentas.

## Los tres modos: editar, planear y solo chat

<table>
  <thead>
    <tr><th>Modo</th><th>Qué hace</th><th>Cuándo conviene</th><th>Qué pasa con el libro</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Permitir la edición</strong> (por defecto)</td><td>Edita el libro directamente: hojas, celdas, fórmulas, formato, tablas, gráficos y tablas dinámicas</td><td>Tareas pequeñas, bien entendidas y fáciles de deshacer</td><td>Los cambios se aplican sin aprobación; pasan por la pila de deshacer de Excel, así que Ctrl+Z funciona</td></tr>
    <tr><td><strong>Planear</strong> (Plan)</td><td>Escribe los pasos que pretende seguir y espera tu aprobación con Continuar</td><td>Tareas de varios pasos o libros importantes</td><td>Nada se toca hasta que apruebas el plan</td></tr>
    <tr><td><strong>Solo chat</strong></td><td>Lee los datos, los analiza y responde en el panel</td><td>Libros que no creaste, que no quieres tocar o preguntas rápidas</td><td>No modifica nada</td></tr>
  </tbody>
</table>

Para un libro que no conoces, el orden recomendado es: solo chat para entender la estructura, planear para crear algo y editar solo cuando la tarea sea corta. La ayuda para lectores de pantalla lo plantea como un hábito de seguridad: en Excel, Copilot puede añadir hojas, reescribir fórmulas y reestructurar una tabla en un solo turno.

![Ilustración isométrica de tres estaciones: un lápiz coral editando una cuadrícula, un tablero de plan con flechas y un panel de chat azul slate junto a una hoja vacía.](/images/post-copilot-excel-modos.jpg)

## ¿En qué plataformas funciona?

La FAQ abre diciendo que Copilot en Excel está disponible «en todas las plataformas», pero su propia tabla deja el modo de edición solo en tres:

<table>
  <thead>
    <tr><th>Plataforma</th><th>Modos disponibles</th></tr>
  </thead>
  <tbody>
    <tr><td>Excel en Windows</td><td>Editar, chat y planear</td></tr>
    <tr><td>Excel en Mac</td><td>Editar, chat y planear</td></tr>
    <tr><td>Excel para la web</td><td>Editar, chat y planear</td></tr>
    <tr><td>Excel en iPad</td><td>Chat y planear; el modo de edición se está implementando</td></tr>
    <tr><td>Excel en iPhone</td><td>Chat; el modo de edición se está implementando</td></tr>
    <tr><td>Excel en Android</td><td>Solo chat</td></tr>
  </tbody>
</table>

Para editar de verdad, hoy hace falta Windows, Mac o la web; en el celular, Copilot se queda en preguntas.

## ¿Cuánto cuesta y qué licencia necesitas para Copilot en Excel?

La FAQ enumera cuatro caminos: Microsoft 365 Personal o Familia con un plan de créditos de IA, Microsoft 365 Premium, una suscripción comercial de Microsoft Copilot o una suscripción empresarial o educativa a Microsoft 365 u Office 365 apta para Copilot Chat. La licencia se consulta en la configuración de la cuenta. En cuentas de trabajo verás una etiqueta: M365 Copilot (Premium) con el complemento de Copilot y acceso prioritario, o M365 Copilot (Básico) con acceso estándar. Cuidado con Copilot Chat (Basic): significa que no tienes Copilot en Word, Excel, PowerPoint ni OneNote.

<table>
  <thead>
    <tr><th>Plan</th><th>Precio de lista de referencia (EE. UU., enero de 2027)</th><th>¿Lo incluye?</th><th>Qué conviene saber</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis (cuenta de Microsoft sin suscripción)</td><td>0</td><td>No</td><td>Copilot en Excel pide una de las cuatro licencias de arriba</td></tr>
    <tr><td>Microsoft 365 Personal</td><td>9,99 US$/mes (primer mes de oferta, 6,99)</td><td>Sí</td><td>Copilot y créditos de IA incluidos; en la app de escritorio solo lo usa el titular</td></tr>
    <tr><td>Microsoft 365 Familia</td><td>12,99 US$/mes</td><td>Sí</td><td>Las funciones de IA son solo para el titular de la suscripción; no se comparten con los demás miembros</td></tr>
    <tr><td>Microsoft 365 Premium</td><td>19,99 US$/mes (primer mes de oferta, 13,99)</td><td>Sí</td><td>Límites más altos y acceso a funciones exclusivas; admite el conmutador de modelos</td></tr>
    <tr><td>Microsoft 365 Pro</td><td>99,99 US$/mes</td><td>La página de precios lo vende con los límites más altos, pero la FAQ de Copilot en Excel no lo nombra</td><td>Facturación mensual</td></tr>
    <tr><td>Microsoft 365 Copilot (comercial)</td><td>Precio por asiento; se consulta en la página de precios</td><td>Sí</td><td>Acceso prioritario, datos de trabajo y agentes avanzados</td></tr>
    <tr><td>Microsoft 365 u Office 365 empresa o centro educativo apto para Copilot Chat</td><td>Según el plan</td><td>Sí, con acceso estándar</td><td>Etiqueta M365 Copilot (Básico); el administrador asigna la licencia</td></tr>
  </tbody>
</table>

Los créditos de IA no son lo mismo que los límites de uso. La página de créditos y límites (diciembre de 2026) dice que Personal, Familia, Premium y Pro incluyen créditos de IA —asignaciones mensuales que se gastan en Word, Excel, Copilot, Designer, Fotos, Paint y el Bloc de notas— y que hay límites por función con etiquetas como «uso extensivo»; Microsoft no publica cifras concretas. Los créditos de Copilot adicionales solo existen para clientes de EE. UU. con Premium o Pro. Los precios de la tabla son la lista de EE. UU.; en la página en español cambian según el país.

## ¿Qué modelos de IA puedes usar (GPT o Claude)?

Copilot en Excel admite modelos de Claude (Anthropic) y GPT (OpenAI) para editar libros. El selector está arriba a la izquierda del panel y por defecto queda en Automático. Dos detalles: la elección vale solo para la sesión activa, porque al cerrar Excel vuelve el modelo predeterminado; y usar el conmutador exige una suscripción comercial de Microsoft Copilot o Microsoft 365 Premium, según la FAQ. En empresas, el administrador debe habilitar Anthropic como subprocesador («proveedores de IA para otros modelos de lenguaje grandes» en el Centro de administración de Microsoft 365). Las novedades de abril de 2026 añadieron OpenAI GPT-5.5 y Claude Opus 4.7.

## ¿Qué puedes hacer con Copilot en Excel?

<table>
  <thead>
    <tr><th>Capacidad</th><th>Qué incluye</th></tr>
  </thead>
  <tbody>
    <tr><td>Editar hojas</td><td>Añadir, renombrar y eliminar hojas; insertar y modificar valores y rangos; formato condicional, validación de datos, bordes y estilos; diseño del libro</td></tr>
    <tr><td>Generar datos y fórmulas</td><td>Datos a partir de tus indicaciones, cálculos, fórmulas en varias hojas y resúmenes</td></tr>
    <tr><td>Crear gráficos, tablas dinámicas y formas</td><td>Con vínculos editables a los datos de origen; paneles, herramientas de planeación y plantillas desde cero</td></tr>
    <tr><td>Identificar conclusiones</td><td>Preguntas sobre los datos; respuestas como gráficos, tablas dinámicas, resúmenes, tendencias o valores atípicos</td></tr>
    <tr><td>Resaltar, ordenar y filtrar</td><td>Técnicas para concentrarse en los datos que importan</td></tr>
    <tr><td>Búsqueda web</td><td>Información de la web con citas a las fuentes utilizadas</td></tr>
    <tr><td>Importar datos de otros libros</td><td>De libros guardados en OneDrive, SharePoint o en tu equipo</td></tr>
    <tr><td>Tareas repetibles</td><td>Aptitudes personalizadas creadas desde instrucciones o grabando una tarea del libro</td></tr>
    <tr><td>Ampliar capacidades</td><td>Complementos y aptitudes con conexiones a apps del trabajo</td></tr>
  </tbody>
</table>

Además del panel, la ayuda de «respuestas directas» describe un análisis con Python: Copilot interpreta la pregunta, calcula y responde, a veces con un bloque de código que puedes expandir. Esa experiencia no modifica el libro, aunque puede insertar una tabla estática o una imagen sin actualizar. Desde abril de 2026, Python también se usa dentro de Editar con Copilot para transformar datos y generar visualizaciones.

## Cómo pedirle bien: seis indicaciones que funcionan

- «Describe la estructura de este libro: cuántas hojas hay, qué contiene cada una y qué columnas tiene cada tabla.»
- «¿Hay celdas en blanco, filas duplicadas o tipos de datos incoherentes en esta tabla? Dime exactamente dónde.»
- «Agrega una columna que calcule el margen de beneficio de cada producto.»
- «Crea una tabla dinámica con la suma de las ventas, con el mes en filas y la categoría en columnas.»
- «Resalta las filas de VentasDatos donde el margen bruto caiga por debajo del 15 %.»
- «Explica la fórmula de la celda D3 en lenguaje sencillo.»

Las sugerencias oficiales se resumen en cuatro hábitos: ser específico, nombrar columnas o rangos, empezar amplio y refinar, y encadenar preguntas de seguimiento. Para revisar un libro antes de tocarlo, este prompt sirve tal cual:

```
Actúa como revisor de datos de esta hoja. Antes de cambiar nada, usa Solo chat.
1. Describe las hojas, tablas y columnas que ves y el rango que ocupa cada una.
2. Señala celdas vacías, filas duplicadas, fechas o números guardados como texto
   y valores atípicos, con la celda exacta de cada uno.
3. Propón una lista de cambios concretos y no apliques ninguno hasta que te diga
   «continúa». Si algo no se ve en el libro, dilo en lugar de suponerlo.
```

Copilot no usa todo lo que ve. En el menú Agregar del campo de indicaciones, Cambiar orígenes de datos activa o desactiva la web y el origen de trabajo. La web cita sus fuentes y el administrador puede apagarla; el origen de trabajo solo existe con suscripción comercial de Copilot y hay que aprobar las fuentes en cada chat nuevo.

## Revisar, deshacer y comprobar: cómo no romper el libro

Aunque Revisar ediciones se está desplegando, las opciones de deshacer pueden desaparecer a medida que el libro cambia, y la lista es por solicitud: no es un historial completo. Para el historial, pregúntale a Copilot por los cambios del libro: resume los últimos días, dice quién cambió una celda y cuándo o describe lo que cambió Copilot. Excel guarda los cambios admitidos hasta 365 días y algunas ediciones no aparecen. En la pestaña Revisar, Mostrar cambios tiene un filtro de asistencia de IA. Para restaurar una versión anterior está el historial de versiones de OneDrive.

## Aptitudes, complementos y reglas: tareas repetibles

Una aptitud es un conjunto de instrucciones que Copilot sigue para una tarea repetible; un complemento puede traer aptitudes, conectores y agentes. Se usan desde el menú Agregar → Elegir complementos o escribiendo @ y el nombre, por ejemplo `@clean-data`. En Configuración → Administrar complementos se activan o desactivan; una aptitud desactivada solo se usa si la invocas con @.

<table>
  <thead>
    <tr><th>Aptitud integrada</th><th>Qué hace</th><th>Estado por defecto</th></tr>
  </thead>
  <tbody>
    <tr><td>Datos limpios (<code>@clean-data</code>)</td><td>Busca espacios de más, formatos incoherentes, fechas mezcladas, duplicados y tipos incorrectos; propone correcciones</td><td>Activada; en despliegue</td></tr>
    <tr><td>kit de marca (<code>@brandkit</code>)</td><td>Aplica paletas, tipografía y logotipos del kit de marca de la organización</td><td>Activada; en despliegue</td></tr>
    <tr><td>Diseño de temas</td><td>Aplica un tema de Excel a todo el libro</td><td>Activada; en despliegue</td></tr>
    <tr><td>Diseño de gráfico</td><td>Crea o mejora gráficos y recomienda tipos según los datos</td><td>Desactivada; en despliegue</td></tr>
    <tr><td>Lienzo interactivo</td><td>Crea paneles e informes conectados al libro que se actualizan con los datos</td><td>Activada; en despliegue</td></tr>
    <tr><td>Generador de aptitudes (<code>@skill-builder</code>)</td><td>Crea una aptitud personalizada a partir de instrucciones o de un flujo de trabajo completado</td><td>Activada; en despliegue</td></tr>
  </tbody>
</table>

Las personalizadas viven en una carpeta de OneDrive; cada una lleva su carpeta con un archivo `SKILL.md`: nombre y descripción entre guiones arriba, instrucciones debajo. La FAQ aclara que no traen un mecanismo nuevo de ejecución de código. Para crearla sin escribir, Grabar una habilidad (menú Agregar) registra lo que haces, pregunta lo que cambia en cada ejecución y la guarda en OneDrive al pulsar Guardar habilidad. Se graba una a la vez, algunas acciones no se capturan y detener la grabación no deshace los cambios. También se puede guardar como reglas del libro. Las aptitudes de contabilidad están en el programa Microsoft Frontier.

## Requisitos y límites técnicos

<table>
  <thead>
    <tr><th>Aspecto</th><th>Qué exige la documentación oficial</th></tr>
  </thead>
  <tbody>
    <tr><td>Dónde se guarda el libro</td><td>En OneDrive o SharePoint, en formato moderno: <code>.xlsx</code>, <code>.xlsb</code> o <code>.xlsm</code>. Con XML abierto estricto no funciona</td></tr>
    <tr><td>Autoguardado</td><td>Funciona con autoguardado activado o desactivado desde la actualización de julio de 2026; la FAQ de suscripciones sigue diciendo que es obligatorio</td></tr>
    <tr><td>Opciones de cálculo</td><td>Deben estar en Automático; en Manual, Copilot no puede editar el libro (Alt, M, X)</td></tr>
    <tr><td>Experiencias conectadas</td><td>Archivo → Cuenta → Privacidad de la cuenta → Administrar configuración: activadas las que analizan el contenido y todas las conectadas. Si tu organización las bloquea, Copilot desaparece sin aviso</td></tr>
    <tr><td>Canal de actualización</td><td>Canal actual y Canal mensual para empresas. Semi-Annual Enterprise Channel no admite Copilot</td></tr>
    <tr><td>Tamaño</td><td>Tablas de hasta 2 millones de celdas; las sugerencias de columnas de fórmula, resaltar, ordenar y filtrar no tienen ese límite</td></tr>
    <tr><td>Forma de los datos</td><td>Una fila de encabezado, un tipo de dato por columna y sin celdas combinadas dispersas</td></tr>
    <tr><td>Error «Estado de archivo no admitido»</td><td>El archivo está desprotegido en SharePoint o el formato no es compatible: vuelve a protegerlo y reábrelo, usa Excel para la web o guarda como <code>.xlsx</code></td></tr>
    <tr><td>Edad</td><td>Las funciones de IA están deshabilitadas por debajo de ciertas edades según la región; a los menores no les aparece Copilot</td></tr>
    <tr><td>Historial de chats</td><td>El icono de menú de arriba a la izquierda abre tus conversaciones anteriores si tienes acceso al historial; borrar conversaciones individuales no está disponible y se borra el historial de actividad de Microsoft Copilot</td></tr>
    <tr><td>Web</td><td>Se puede activar o desactivar desde Cambiar orígenes de datos y el administrador también puede apagarla; las fuentes aparecen citadas</td></tr>
    <tr><td>Origen de trabajo</td><td>Solo con suscripción comercial de Microsoft Copilot; hay que aprobar las fuentes en cada chat nuevo</td></tr>
  </tbody>
</table>

## ¿Cómo se apaga Copilot en Excel?

En los planes de consumo, con una cuenta de Microsoft, cada app tiene su casilla «Habilitar Copilot»: en Windows, Archivo → Opciones → Copilot (Excel 2501 o posterior); en Mac, menú de Excel → Preferencias → Herramientas de redacción y corrección → Copilot (16.93.2 o posterior). Se aplica por app y por dispositivo. No se puede desactivar en la web, iOS ni Android: allí queda cambiar la configuración de privacidad. En cuentas de trabajo, en cambio, la FAQ dice que Copilot en Excel es una herramienta de Copilot Chat, que no se puede desactivar de forma independiente y que se aplican los ajustes del administrador para Copilot Chat.

## ¿Qué cambió en 2026?

<table>
  <thead>
    <tr><th>Fecha</th><th>Qué llegó</th></tr>
  </thead>
  <tbody>
    <tr><td>Diciembre de 2025</td><td>El modo agente (Agent Mode) llega a Excel para la web</td></tr>
    <tr><td>27 de enero de 2026</td><td>Modo agente disponible en general en Windows (Mac en los días siguientes); búsqueda web y razonamiento multimodelo entre OpenAI y Anthropic; en Personal y Familia todavía no está en la UE ni el Reino Unido</td></tr>
    <tr><td>24 de febrero de 2026</td><td>El modo agente llega a la UE (Canal actual y Canal mensual para empresas); Copilot Chat puede consultar libros modernos guardados en el equipo (<code>.xlsx</code>, <code>.xlsb</code>, <code>.xlsm</code>, <code>.ods</code>); las capacidades de App Skills se integran en Copilot Chat y el modo agente</td></tr>
    <tr><td>9 de marzo de 2026</td><td>Copilot agéntico en Excel, Word y PowerPoint, disponible en general para usuarios de Microsoft 365 Copilot</td></tr>
    <tr><td>22 de abril de 2026</td><td>Las capacidades agénticas en Word, Excel y PowerPoint pasan a disponibilidad general y a ser la experiencia por defecto para Microsoft 365 Copilot y Microsoft 365 Premium; también para Personal y Familia</td></tr>
    <tr><td>28 de abril de 2026 (actualizado el 21 de mayo)</td><td>Conmutador Chat/Editar, plan por pasos, cambios resaltados en la cuadrícula y pestaña verde, Python dentro de Editar con Copilot, y modelos OpenAI GPT-5.5 y Claude Opus 4.7</td></tr>
    <tr><td>Julio de 2026</td><td>Copilot deja de exigir autoguardado activado en libros en la nube</td></tr>
    <tr><td>14 de septiembre de 2026</td><td>Se retira la función COPILOT; los libros existentes devuelven <code>#NAME?</code> al recalcular</td></tr>
    <tr><td>Diciembre de 2026</td><td>Microsoft actualiza la página de créditos y límites de IA de los planes individuales</td></tr>
  </tbody>
</table>

## Páginas oficiales que se contradicen (enero de 2027)

<table>
  <thead>
    <tr><th>Punto</th><th>Qué dice una página</th><th>Qué dice otra</th></tr>
  </thead>
  <tbody>
    <tr><td>Autoguardado</td><td>La FAQ de suscripciones de Microsoft 365 dice que «Copilot en Excel requiere que Autoguardado esté habilitado» y que no funciona con archivos no guardados</td><td>La ayuda para lectores de pantalla y la de sugerencias dicen que desde la actualización de julio de 2026 Copilot admite libros en la nube con autoguardado desactivado y que funciona con autoguardado activado o desactivado</td></tr>
    <tr><td>Licencia del consumidor</td><td>La ayuda para lectores de pantalla presenta el tutorial como el de «Copilot para Microsoft 365 Copilot, al que se accede a través de una licencia de Microsoft 365 Copilot», distinto del «Copilot del consumidor»</td><td>La FAQ de Copilot en Excel acepta Microsoft 365 Personal o Familia con plan de créditos de IA, Microsoft 365 Premium y Copilot comercial; la página «What Copilot license do I have» dice que los usuarios de cuenta Microsoft con Personal, Familia o Premium tienen acceso</td></tr>
    <tr><td>Plan Pro</td><td>La página de precios vende Microsoft 365 Pro (99,99 US$/mes) como el plan con «los límites más altos»</td><td>La lista de licencias aptas de la FAQ no lo nombra</td></tr>
    <tr><td>Conmutador de modelos</td><td>La FAQ dice que el conmutador exige una suscripción comercial de Microsoft Copilot o Microsoft 365 Premium</td><td>El blog del 27 de enero de 2026 presentó el modo agente para Personal, Familia y Premium con «razonamiento multimodelo» entre OpenAI y Anthropic</td></tr>
    <tr><td>Disponibilidad regional</td><td>El blog del 27 de enero de 2026 dice que el modo agente en Excel «todavía no está disponible» para Personal y Familia en la UE ni el Reino Unido</td><td>Las novedades de febrero de 2026 dicen que ya está disponible en la UE (Canal actual y Canal mensual para empresas) y la FAQ actual no menciona exclusiones por región; del Reino Unido no hay anuncio posterior</td></tr>
    <tr><td>Plataformas</td><td>La FAQ dice que Copilot en Excel está disponible «en todas las plataformas»</td><td>Su propia tabla deja el modo de edición solo en Windows, Mac y web; en iPad, iPhone y Android solo hay chat o plan</td></tr>
    <tr><td>Función COPILOT</td><td>La página de la función mantiene la tabla «Se aplica a: Excel para Microsoft 365, Excel para Microsoft 365 para Mac, Excel para la web, Excel para iPhone»</td><td>La misma página dice que desde el 14 de septiembre de 2026 la función ya no está disponible y que al recalcular devuelve <code>#NAME?</code></td></tr>
    <tr><td>Excel 2024</td><td>La ayuda «Obtenga información sobre los datos con Copilot en Excel» incluye «Excel 2024» en las versiones aplicables</td><td>Las páginas de introducción y visualización solo listan versiones de Microsoft 365</td></tr>
    <tr><td>Acceso estándar y prioritario</td><td>La FAQ enlaza «Standard versus priority access to features in Microsoft Copilot Chat» para explicar las etiquetas</td><td>Esa dirección devuelve la página «Limits for features in Microsoft Copilot Chat», que se aplica a usuarios sin licencia complemento con cuenta de trabajo o centro educativo, habla de límites de uso razonable y dice que Microsoft no publica límites numéricos</td></tr>
  </tbody>
</table>

## ¿Cuándo no vale la pena Copilot en Excel?

Si solo quieres preguntar sin cambiar nada, el modo Solo chat lo resuelve. Si tu archivo vive en tu equipo y no piensas moverlo a OneDrive o SharePoint, Copilot en Excel no edita ahí: Copilot Chat consulta libros locales desde febrero de 2026, pero no edita. Si los datos están desordenados, ordena la estructura antes; con más de 2 millones de celdas algunas funciones no aplican. En Personal y Familia, si no eres el titular, no verás Copilot en escritorio. Y para decisiones financieras, legales o médicas, la FAQ pide evitar Copilot y verificar todo.

![Ilustración isométrica de una pila de hojas de cálculo vacías entrando en un embudo índigo, un candado, un escudo, un reloj de arena sin marcas y una lupa coral.](/images/post-copilot-excel-limites.jpg)

## Lista de control antes de usar Copilot en Excel

- Revisa en tu cuenta de Microsoft 365 si tienes una licencia apta; en Familia y Premium, solo el titular usa las funciones de IA.
- Guarda el libro en OneDrive o SharePoint moderno (<code>.xlsx</code>, <code>.xlsb</code> o <code>.xlsm</code>).
- Comprueba que las opciones de cálculo estén en Automático (Alt, M, X).
- Verifica que las experiencias conectadas estén activadas; si TI las bloquea, Copilot no aparece.
- En empresas: Canal actual o Canal mensual; el canal semianual no admite Copilot.
- Empieza en Solo chat para describir la estructura y detectar datos sucios.
- Usa Planear en cambios de varios pasos y trabaja sobre una copia si el libro es importante.
- Después de cada edición, abre Revisar ediciones y compara con el historial de versiones.
- Si repites la tarea cada mes, conviértela en aptitud o en reglas del libro.

## Preguntas frecuentes

**¿Copilot en Excel es gratis?**
No. No tiene precio propio, pero exige una suscripción apta de Microsoft 365 o una licencia comercial de Copilot; una cuenta gratuita de Microsoft no.

**¿Qué planes lo incluyen?**
Microsoft 365 Personal o Familia con plan de créditos de IA, Microsoft 365 Premium, la suscripción comercial de Microsoft Copilot y las suscripciones empresariales o educativas aptas para Copilot Chat.

**¿Puedo elegir entre GPT y Claude?**
Sí, con suscripción comercial de Microsoft Copilot o Microsoft 365 Premium: el selector está arriba a la izquierda del panel, por defecto en Automático, y la elección se pierde al cerrar Excel. En empresas, el administrador debe habilitar Anthropic como subprocesador.

**¿Funciona con archivos locales?**
Copilot en Excel edita libros en OneDrive o SharePoint. Desde febrero de 2026, Copilot Chat puede consultar libros modernos guardados en el equipo, pero no edita.

**¿Puede cambiar mi libro sin avisar?**
Sí: en el modo de edición los cambios se aplican directamente y sin aprobación. Activa Planear para cambios importantes, trabaja sobre una copia y usa Revisar ediciones, Deshacer todo o Ctrl+Z.

**¿Cuál es el límite de tamaño?**
La ayuda dice que Copilot funciona con tablas de hasta 2 millones de celdas; las sugerencias de columnas de fórmula, resaltar, ordenar y filtrar no tienen ese límite. Con datos desordenados rinde peor.

**¿Por qué no aparece el botón?**
Puede faltar la licencia, que el archivo esté en un formato no admitido o desprotegido en SharePoint, que el cálculo esté en Manual, que las experiencias conectadas estén apagadas o que tu organización no permita Copilot Chat.

**¿Qué pasó con la función COPILOT?**
Se retiró el 14 de septiembre de 2026. Era una función en vista previa para Frontier y Microsoft 365 Insider. Los valores ya calculados quedan en caché, pero al recalcular la celda devuelve `#NAME?`. El sustituto es el panel de Copilot.

Si el botón no aparece, [Copilot en Excel no aparece](/posts/copilot-en-excel-no-aparece/) repasa las causas por licencia, versión y privacidad. Para comparar el mismo trabajo con los otros complementos oficiales, [ChatGPT en Excel](/posts/chatgpt-en-excel/) explica el de OpenAI, [Claude en Excel](/posts/claude-en-excel/) el de Anthropic y [Gemini en Excel](/posts/gemini-en-excel/) por qué Google no tiene complemento propio y qué rutas sí funcionan.

*Última verificación: 2 de enero de 2027.*
