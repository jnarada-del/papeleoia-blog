---
title: "Gemini en Google Sheets: cómo activarlo, qué pedirle y si es gratis"
description: "Gemini en Hojas de cálculo crea fórmulas, tablas y clasificaciones dentro de la hoja. Qué planes lo incluyen y qué revisar antes de fiarte."
pubDate: 2026-12-11
category: "Excel y Automatización"
tags:
  - gemini
  - google sheets
  - hojas de calculo
  - ia
  - productividad
heroImage: "/images/hero-gemini-sheets.jpg"
draft: false
---

Tienes una hoja con 600 respuestas de un formulario y necesitas saber cuántas son quejas antes de la reunión de las once. Alguien te dijo que Gemini ya vive dentro de Hojas de cálculo de Google, abres la hoja y no hay panel, ni botón, ni nada parecido. Parece que la función no existe.

Sí existe, pero no está en todas las cuentas: depende del plan, de la edición de Workspace y, en algunos casos, del idioma. Después de resolver eso quedan tres formas de usarla, y cada una sirve para una cosa distinta: conversar con la hoja, generar texto o clasificaciones dentro de las celdas, y construir una hoja entera desde una petición.

*Última verificación: diciembre de 2026. Los planes y el reparto de funciones cambian con frecuencia; si algo no aparece donde dice esta guía, contrasta con la ayuda oficial antes de asumir que está roto.*

## Respuesta rápida: qué es Gemini en Hojas de cálculo

Gemini en Hojas de cálculo es el asistente de Google integrado en la hoja de cálculo. No es un complemento que se instala ni un chat aparte: son tres puntos de entrada distintos, con permisos y límites distintos.

<table>
  <thead>
    <tr><th>Punto de entrada</th><th>Para qué sirve</th><th>Dónde está</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Pregunta a Gemini</strong> (panel lateral)</td><td>Conversar con la hoja: pedir una tabla, una fórmula, un gráfico, un resumen de los datos o una acción como aplicar formato condicional</td><td>Arriba a la derecha de la hoja</td></tr>
    <tr><td><strong>Función AI</strong> en una celda</td><td>Generar, resumir o clasificar texto fila por fila, como si fuera una columna más</td><td>En la propia celda: <code>=AI("petición", rango)</code> o <code>=Gemini(...)</code></td></tr>
    <tr><td><strong>Crear o editar hojas completas</strong></td><td>Describir una hoja y que Gemini proponga el esquema, las columnas y las fórmulas</td><td>Panel lateral con la opción Crear</td></tr>
  </tbody>
</table>

La diferencia importante: la función AI devuelve **texto**, no cálculos. Sirve para clasificar una queja, resumir comentarios o normalizar nombres. Para sumar, restar o comparar importes siguen mandando las fórmulas de siempre, porque un texto generado no se recalcula ni se audita como un número.

## Antes de abrir nada: comprueba tu plan en tres minutos

Esta es la causa número uno de "no me aparece". Google lo dice sin rodeos en la ayuda oficial: la función requiere un plan apto de Google Workspace o de IA de Google, y también está disponible en el programa Workspace Experiments.

<table>
  <thead>
    <tr><th>Tipo de cuenta</th><th>¿Gemini en Hojas de cálculo?</th><th>Qué revisar</th></tr>
  </thead>
  <tbody>
    <tr><td>Cuenta personal gratuita</td><td>No incluye las funciones de Workspace con Gemini. La ayuda oficial sí menciona un uso limitado de Crear y Canvas: hasta tres veces al mes</td><td>Si solo necesitas una hoja suelta, ese límite puede alcanzar; para uso diario, no</td></tr>
    <tr><td>Google AI Pro o Google AI Ultra (cuenta personal)</td><td>Sí. La página de planes de Google One lista Gemini en Docs, Hojas de cálculo, Drive y Presentaciones en Pro</td><td>Google AI Plus anuncia Gemini en Gmail; si tu plan es Plus y no ves el panel en la hoja, revisa la comparativa oficial antes de pensar que hay un fallo</td></tr>
    <tr><td>Google Workspace (empresa o centro educativo)</td><td>Según la edición y según si tu administrador activó las funciones</td><td>Pregunta por el estado de Gemini en el panel de administración, no por tu licencia</td></tr>
    <tr><td>Workspace Experiments</td><td>Sí, con acceso anticipado</td><td>Las funciones experimentales pueden cambiar o retirarse sin aviso</td></tr>
  </tbody>
</table>

Dos comprobaciones más, esta vez dentro de la hoja:

- **El idioma de la cuenta.** La ayuda advierte que algunas funciones de IA pueden no estar disponibles en tu idioma. Si el panel aparece en otro idioma o no aparece, cambia el idioma de la cuenta de Google y vuelve a cargar la hoja.
- **El tipo de archivo.** Todo funciona mejor con archivos nativos de Hojas de cálculo. Si abriste un `.xlsx` de Excel, ve a **Archivo → Guardar como hoja de cálculo de Google** y trabaja sobre la copia.

Si la celda muestra "Función AI no disponible", las causas que lista la ayuda son tres: no tienes acceso por plan o por Experiments, tu administrador o tu configuración de idioma lo bloquean, o alcanzaste un límite de generación. Cuando el límite es de largo plazo, la ayuda indica que puedes esperar 24 horas y volver a intentarlo. No es un error de la hoja y reinstalar el navegador no arregla nada.

## Las tres formas, en orden de utilidad

### 1. El panel Pregunta a Gemini: conversar con la hoja

Es el punto de entrada más cómodo y el que menos se usa bien. Abre la hoja, haz clic en **Pregunta a Gemini** arriba a la derecha y escribe la petición en la ventana inferior.

Lo que puedes pedir, según la ayuda oficial de diciembre de 2026, va bastante más allá de "hazme una tabla":

- Crear tablas, fórmulas, análisis de datos, estadísticas y gráficos.
- Resumir correos y archivos de Gmail y Drive que tengas a la vista.
- Consultar conjuntos de datos grandes y analizarlos en BigQuery.
- Ejecutar acciones sobre la hoja: aplicar formato condicional, crear una tabla dinámica, añadir un desplegable o una casilla, ordenar o borrar filtros, buscar y sustituir, definir un formato de número, insertar o inmovilizar filas y columnas, rellenar un intervalo, dar formato a una tabla y resolver tareas de optimización.

Tres detalles que ahorran tiempo:

- **Atajo para resumir la hoja:** `⌘ + Ctrl + N` en Mac, `Ctrl + Alt + N` en Windows.
- **Atajo para pedir una fórmula:** selecciona una celda, escribe `=` y pulsa `Ctrl + Alt + G` (Windows y ChromeOS) o `⌘ + Ctrl + G` (macOS).
- **Varias pestañas a la vez:** en el desplegable de la ventana de peticiones puedes dejar activas solo las pestañas que quieras que Gemini mire. Si desmarcas de más, "Restablecer todas las fuentes" vuelve al estado inicial.

El historial de la conversación se pierde cuando recargas el navegador, cierras la hoja o te quedas sin conexión. Si el resultado te sirve, insértalo en la hoja.

Un caso concreto que casi nadie prueba: cuando una fórmula da error, pasa el cursor sobre la celda y pulsa **Corregir**. Gemini revisa esa fórmula y explica el problema; desde el panel puedes detener la operación si se va por otro lado.

### 2. La función AI en una celda: clasificar y resumir cientos de filas

Aquí está el ahorro de trabajo real. La sintaxis es corta: `AI("petición", [rango opcional])`. El segundo argumento es el dato de la fila que quieres que Gemini lea.

Pasos, tal como aparecen en pantalla:

1. Abre la hoja en la computadora.
2. En una celda vacía, escribe la función. Por ejemplo: `=AI("Clasifica esta consulta como presupuesto, soporte, proveedor o spam. Responde solo con la categoría.", C2)`
3. Selecciona las celdas que tengan la función.
4. Pulsa **Generar e insertar**.
5. Si cambian los datos, pulsa **Actualizar e insertar**. Para ver las fuentes web de una respuesta, pasa el cursor sobre la celda y pulsa **Fuentes**.

También existe la vía de columna: en el borde superior derecho de la última columna de una tabla aparece **Insertar columna de IA a la derecha**. La primera fila de datos recibe la función y desde ahí puedes rellenar el resto de la columna.

Tres prompts que funcionan en un trabajo de oficina:

- Resumen por fila: `=AI("Escribe en una frase el resumen de estos comentarios del cliente.", A2:D2)`
- Sentimiento con salida controlada: `=AI("Clasifica este correo como positivo, negativo o neutral. Si no hay información suficiente, escribe revisar.", D2)`
- Normalización: `=AI("Extrae solo el dominio del correo y escríbelo en minúsculas. Si no hay correo, deja la celda vacía.", B2)`

Y los límites que conviene saber antes de montar una columna entera:

<table>
  <thead>
    <tr><th>Límite</th><th>Qué significa en la práctica</th></tr>
  </thead>
  <tbody>
    <tr><td>No lee toda la hoja ni otros archivos de Drive</td><td>Hay que pasarle el rango. Sin rango, la respuesta se basa solo en el texto de la petición</td></tr>
    <tr><td>No se puede anidar</td><td>Una fórmula como <code>=SI(IA("...", A2); "negativo"; 0)</code> no está admitida. Genera el resultado en una columna auxiliar y decide después con fórmulas normales</td></tr>
    <tr><td>350 celdas por generación</td><td>Puedes seleccionar más, pero solo se generan las 350 primeras. Si tienes 600 filas, hazlo en tandas</td></tr>
    <tr><td>Límites de generación a corto y largo plazo</td><td>Si se alcanza el límite largo, hay que esperar 24 horas. Planifica las tandas grandes para no quedarte a medias</td></tr>
    <tr><td>No hay deshacer ni rehacer de la función</td><td>Sí puedes volver a generar el resultado. La ayuda recomienda insertar el contenido si quieres conservarlo</td></tr>
    <tr><td>No funciona con Box, Dropbox o Egnyte</td><td>Si accedes a la hoja a través de esos proveedores de almacenamiento, la generación no está disponible</td></tr>
    <tr><td>Una función personalizada con el nombre AI se reasigna</td><td>Si usabas <code>=AI()</code> como función propia, deja de ser tuya</td></tr>
  </tbody>
</table>

Un detalle que se pasa por alto: si unes dos rangos con `&` dentro de la petición, la hoja no te avisará cuando cambien esos datos. Tendrás que decidir tú cuándo pulsar Actualizar.

### 3. Crear o editar la hoja completa

La tercera vía es la más llamativa y la que más decepciona si no se revisa. Al abrir Hojas de cálculo, el panel lateral aparece con la opción **Crear**: describes la hoja en una frase y Gemini devuelve primero un plan, con las pestañas, las columnas y las fórmulas que piensa usar.

El orden correcto es ese: leer el plan, corregirlo antes de aprobar y responder a las preguntas de aclaración que aparezcan. Si el resultado no te convence, el botón de detener cancela el plan y puedes escribir otra petición. En cuentas personales gratuitas, la ayuda oficial menciona un uso de Crear y Canvas de hasta tres veces al mes; no es una función para producción diaria.

![Tres formas de usar Gemini en la hoja: el panel lateral, la función AI en una celda y la creación de hojas completas.](/images/post-gemini-sheets-tres-vias.jpg)

## Cinco recetas que sí quitan trabajo

- **Triaje de un formulario.** Crea una columna "Tipo" y usa `=AI("Clasifica esta solicitud como presupuesto, soporte, proveedor o spam. Responde solo con una palabra.", C2)`. Después filtra por tipo y reparte.
- **Resumen de reseñas para el informe mensual.** Una columna con `=AI("Resume en una frase qué se repite en estas reseñas y si el tono es bueno o malo.", B2:E2)` y otra con el sentimiento en una palabra. El informe se arma con esas dos columnas y una tabla dinámica.
- **Limpieza de una lista de contactos.** Pide la normalización del dominio, del nombre de la empresa o del formato del teléfono. Revisa 20 filas antes de arrastrar al resto.
- **Fórmula a medida.** En el panel: "Crea una fórmula que sume los importes de C2:C40 solo cuando la columna E diga Pagado. Explícame qué rangos usa y qué pasa si una celda está vacía". Comprueba el resultado con tres casos que ya conozcas.
- **Primer borrador de una tabla de seguimiento.** Pide la estructura, no los datos: "Crea una tabla para seguir pedidos con columnas de pedido, cliente, fecha de entrega, estado y responsable". Ajústala después a lo que ya usas.

## Dónde falla y por qué

<table>
  <thead>
    <tr><th>Lo que ves</th><th>Causa más probable</th><th>Qué hacer</th></tr>
  </thead>
  <tbody>
    <tr><td>No aparece el panel ni la función</td><td>Plan no apto, administrador con la función desactivada o idioma no admitido</td><td>Revisa el plan y el idioma de la cuenta; en empresa, pregunta al administrador</td></tr>
    <tr><td>"Función AI no disponible"</td><td>Falta de acceso o límite de generación alcanzado</td><td>Espera 24 horas si es el límite largo; si persiste, es plan o configuración</td></tr>
    <tr><td>El resultado no cambia al editar los datos</td><td>La función no se recalcula sola</td><td>Pulsa Actualizar e insertar; si el dato debe quedar fijo, copia y pega solo valores</td></tr>
    <tr><td>Cada apertura da una respuesta distinta</td><td>Es texto generado, no un valor fijo</td><td>Decide qué columnas son definitivas y conviértelas en valores</td></tr>
    <tr><td>Solo procesó una parte de las filas</td><td>Tope de 350 celdas por generación</td><td>Selecciona por tandas y espera entre una y otra</td></tr>
    <tr><td>El relleno automático no acierta en español</td><td>Las Sugerencias inteligentes mejoradas solo detectan y admiten valores en inglés</td><td>Usa la columna de IA o la función AI con un ejemplo en la primera fila</td></tr>
    <tr><td>No genera nada en un archivo de Excel</td><td>El archivo no es nativo de Hojas de cálculo</td><td>Archivo → Guardar como hoja de cálculo de Google</td></tr>
  </tbody>
</table>

Ese penúltimo punto merece un aviso aparte: el relleno que predice valores a partir de dos columnas solo admite inglés, funciona únicamente en columnas de texto y necesita al menos tres filas de ejemplo con dos valores distintos. En una hoja en español puedes perder diez minutos probando por qué no sugiere nada.

![Comprobar el resultado antes de usarlo: revisar una muestra, fijar los valores y dejar los números en fórmulas.](/images/post-gemini-sheets-verificar.jpg)

## Lista de control antes de fiarte del resultado

- Prueba la petición con 20 o 30 casos que ya hayas resuelto a mano y cuenta cuántos acierta.
- Pide explícitamente que escriba "revisar" cuando falte información, para que no invente el dato que falta.
- Fija las columnas que vayas a usar en un informe: copiar y pegar solo valores.
- Los importes, los totales y cualquier cifra que se audite van en fórmulas, no en texto generado.
- Revisa el historial de versiones: la inserción queda atribuida a tu cuenta, no a Google.
- No pegues datos personales, de salud ni confidenciales en las peticiones. La propia ayuda de Google lo advierte.

## Cuándo no vale la pena

Si la tarea se resuelve con una regla fija —un `BUSCARV`, un `SI`, una tabla dinámica—, la IA solo añade un punto donde algo puede salir distinto en cada ejecución. Tampoco tiene sentido en hojas que otras personas auditan: un resultado de texto no se puede recalcular ni revisar paso a paso como una fórmula.

Y hay un límite que no se arregla con prompts: Gemini puede equivocarse con seguridad. Por eso todas las recetas de esta guía terminan con una comprobación sobre datos que ya conoces.

## Preguntas frecuentes

**¿Gemini en Google Sheets es gratis?**
Las funciones de Workspace con Gemini requieren un plan apto. En cuentas personales, la ayuda oficial menciona Google AI Plus, Pro o Ultra, y un uso limitado de Crear en cuentas gratuitas: hasta tres veces al mes. Si necesitas el panel y la función AI a diario, la cuenta gratuita no alcanza.

**¿Funciona en español?**
El panel y la función AI están pensados para trabajar en el idioma de la cuenta, pero Google advierte que algunas funciones pueden no estar disponibles en tu idioma. El caso claro es el relleno automático, que solo admite valores en inglés. Antes de montar un flujo, prueba una fila y confirma que responde como esperas.

**¿Puedo usarlo en un archivo de Excel (.xlsx)?**
Va mejor con archivos nativos. La ayuda indica convertir desde Archivo → Guardar como hoja de cálculo de Google. Trabaja sobre esa copia y no sobre el original.

**¿Sirve para calcular totales exactos?**
No. La función AI devuelve texto y no sustituye a las fórmulas. Úsala para clasificar, resumir y normalizar, y deja los números en fórmulas que puedas revisar.

**¿Se actualiza solo cuando cambian los datos?**
No. Hay que pulsar Actualizar e insertar, y el historial de la conversación se pierde al recargar el navegador, cerrar la hoja o quedarte sin conexión. Si el resultado es definitivo, insértalo y conviértelo en valores.

Si lo que buscas es el equivalente en Excel, el problema es otro: allí la pregunta habitual es por qué el botón no aparece. Lo tienes explicado en [Copilot en Excel no aparece](/posts/copilot-en-excel-no-aparece/). Y si la fórmula que te da la IA devuelve error al pegarla, casi siempre es el separador: lo detallamos en [coma o punto y coma en Excel](/posts/punto-y-coma-o-coma-en-excel/). Para llevar una tabla generada a la hoja sin romper el formato, la guía es [pegar una tabla de ChatGPT en Excel](/posts/como-pegar-una-tabla-de-chatgpt-en-excel/). Y si dudas entre quedarte con Gemini o añadir otra suscripción, [mejor IA para Excel](/posts/mejor-ia-para-excel/) compara las cuatro opciones con sus límites y con pruebas que puedes repetir en tu hoja. Si ya pagas ChatGPT y quieres su complemento oficial dentro de Excel, [ChatGPT en Excel](/posts/chatgpt-en-excel/) explica cómo instalarlo, qué planes lo incluyen y sus límites. Y si lo que quieres es IA dentro del correo, [Gemini en Gmail](/posts/gemini-en-gmail/) explica qué incluye cada cuenta y cómo activarlo o desactivarlo. Para gestionar tu ficha de negocio en Google Maps con Gemini, [Gemini en tu Perfil de Empresa de Google](/posts/gemini-perfil-de-empresa-google/) reúne los requisitos y las contradicciones de la ayuda oficial. Y si el trabajo es redactar o editar el documento en sí, [Gemini en Google Docs](/posts/gemini-en-google-docs/) explica qué planes lo incluyen, cómo activarlo y cómo usar las habilidades. Y si quieres comparar con Claude en la misma hoja, [Claude en Google Sheets](/posts/claude-en-google-sheets/) separa la extensión Claude para Google Workspace (beta), Claude Sheets (gratis) y sus límites. Y para el complemento oficial de OpenAI en la misma hoja, [ChatGPT en Google Sheets](/posts/chatgpt-en-google-sheets/) repasa instalación, planes, límites y contradicciones entre páginas oficiales. Y para presentaciones, [Gemini en Google Slides](/posts/gemini-en-google-slides/) repasa planes y límites. Y con un .xlsx, [Gemini en Excel](/posts/gemini-en-excel/).
