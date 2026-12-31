---
title: "Mejor IA para Excel en 2026: 7 pruebas antes de pagar otra licencia"
description: "Antes de sumar otra suscripción, comprueba si el Copilot, Gemini o ChatGPT que ya usas sirve para tu Excel. Siete pruebas y los límites reales."
pubDate: 2026-12-12
category: "Herramientas IA"
tags:
  - excel
  - copilot
  - gemini
  - chatgpt
  - claude
  - herramientas ia
heroImage: "/images/hero-mejor-ia-excel.jpg"
draft: false
---

Pagas Microsoft 365, o Google AI Pro, o ChatGPT Plus. Alguien te dijo que la IA ya escribe fórmulas, así que abriste la hoja esperando resolver la tarde. Lo que apareció fue otra decisión: si además hay que pagar Copilot, si conviene mudar todo a Gemini o si basta con el complemento de ChatGPT.

La pregunta útil no es cuál es la mejor en abstracto, sino si la que ya tienes sirve para tu hoja. Eso se responde con pruebas sobre tu propio archivo. Aquí tienes qué hace cada herramienta según su documentación oficial y siete pruebas para correr en una copia antes de sumar otra suscripción.

*Última verificación: diciembre de 2026. Planes, menús y límites cambian a menudo; si algo no coincide con tu cuenta, contrasta con la página oficial del fabricante.*

## Respuesta rápida: la mejor IA para Excel es la que ya vive dentro de tu libro

Si tu archivo de trabajo está en Excel y ya pagas Microsoft 365, empieza por Copilot en Excel: edita el libro directamente y escribe las fórmulas en el idioma de tu instalación. Si tu equipo trabaja en Hojas de cálculo de Google con un plan apto, Gemini ya está dentro de la hoja. Y si lo que necesitas es leer el libro y saber de qué celda sale cada número, Claude para Excel es la que da citas a nivel de celda.

Ninguna es "la mejor" en todo, y las cuatro admiten que pueden equivocarse. La diferencia práctica está en tres cosas: dónde vive el archivo, qué plan lo habilita y cuánto puede tocar sin pedirte permiso.

## Qué hace cada una, según la documentación de su fabricante

<table>
  <thead>
    <tr><th>Herramienta</th><th>Dónde vive</th><th>Qué plan pide</th><th>Qué hace en la hoja</th><th>Límite que vas a notar</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Copilot en Excel</strong> (Microsoft)</td>
      <td>Dentro de Excel en Windows, Mac y web; en iPad, iPhone y Android solo algunos modos</td>
      <td>Microsoft 365 Personal o Familia con plan de créditos de IA, Microsoft 365 Premium, suscripción comercial de Microsoft Copilot, o una cuenta de empresa apta para Copilot Chat</td>
      <td>Edita el libro: fórmulas, datos, tablas dinámicas, gráficos, formato, ordenar y filtrar</td>
      <td>La edición solo funciona con el cálculo en <em>Automático</em>; los cambios guardados los ve cualquiera con acceso al archivo</td>
    </tr>
    <tr>
      <td><strong>Gemini en Hojas de cálculo</strong> (Google)</td>
      <td>Dentro de Hojas de cálculo de Google, en el panel lateral y en la propia celda</td>
      <td>Google AI Pro o AI Ultra, o una edición de Workspace apta con la función activada por el administrador</td>
      <td>Panel para conversar y editar; función <code>=AI()</code> para generar o clasificar texto celda por celda; <em>Crear</em> para armar una hoja completa</td>
      <td>La función <code>=AI()</code> solo devuelve texto, procesa hasta 350 celdas por vez y no ve el resto de la hoja ni tu Drive</td>
    </tr>
    <tr>
      <td><strong>ChatGPT para Excel</strong> (OpenAI)</td>
      <td>Complemento en una barra lateral dentro de Excel; existe otro para Google Sheets</td>
      <td>Hay acceso en Gratis, Go, Plus, Pro, Business, Enterprise y Edu; en los planes gratuitos, con uso limitado</td>
      <td>Crea y actualiza hojas, explica fórmulas, ordena datos, compara escenarios; puede buscar en la web</td>
      <td>Sus chats van por separado del historial principal y no tienen memoria; VBA y macros no están del todo soportadas</td>
    </tr>
    <tr>
      <td><strong>Claude para Excel</strong> (Anthropic)</td>
      <td>Complemento dentro de Excel para la web, Windows con Microsoft 365 y Mac 16.46 o posterior</td>
      <td>Pro, Max, Team o Enterprise; no está en el plan gratuito</td>
      <td>Responde citando celdas, cambia supuestos sin romper fórmulas, encuentra el origen de un error y arma modelos entre pestañas</td>
      <td>No hace tablas de datos ni macros; no funciona en Excel 2016 o 2019 de licencia permanente, ni en iPad o Android</td>
    </tr>
  </tbody>
</table>

Una diferencia que casi nadie mira: **quién toca el libro**. Copilot, Gemini y los dos complementos editan el libro abierto; un chat con el archivo subido trabaja sobre una copia que hay que volver a pegar. Si tu tarea termina en la hoja, eso decide más que la lista de funciones.

## Las 7 pruebas: cómo saber si la IA que ya pagas sirve para tu Excel

Haz esto sobre una copia del libro, nunca sobre el original, y con dos o tres filas inventadas si el archivo tiene datos de clientes. Los límites que se citan salen de la documentación de cada fabricante (diciembre de 2026); no hemos ejecutado estas pruebas en tu archivo: las ejecutas tú y decides con lo que veas.

### 1. ¿Te devuelve la fórmula en el idioma de tu Excel?

**Qué hacer:** pide una fórmula sencilla y mira los nombres y el separador.

```
Trabajo con Excel en español, con punto y coma como separador.
En la hoja Datos, la columna A tiene el código de producto y la B el importe,
de la fila 2 a la 300. En la hoja Tarifas, la columna A es el código y la C el precio.
Dame la fórmula para la celda C2 de Datos, con funciones en español y explicada por partes.
```

**Qué cuenta como bien:** `BUSCARX`, `SI` o `SUMAR.SI.CONJUNTO`, con `;` entre argumentos y coma decimal. **Si falla:** si recibes `XLOOKUP` o `SUMIFS` con comas, al pegarla dará `#¿NOMBRE?`. La causa no es el modelo: un chat no sabe en qué idioma está tu Excel. Las herramientas que viven dentro de la aplicación lo heredan y por eso aciertan más aquí.

Si trabajas fuera de España, el separador puede ser la coma aunque los nombres estén en español: depende de la configuración regional. La explicación completa está en [coma o punto y coma en Excel](/posts/punto-y-coma-o-coma-en-excel/).

### 2. ¿Cruza dos hojas y resuelve el caso "no encontrado"?

**Qué hacer:** pide una búsqueda entre hojas con salida para el código que no existe, por ejemplo `BUSCARX` dentro de `SI.ERROR`. **Bien:** apunta a las hojas y rangos correctos, devuelve un texto claro cuando no encuentra y no se descuadra si insertas una columna en el origen. **Si falla:** un `BUSCARV` con número de columna fijo se rompe sin avisar en cuanto alguien añade una columna. Es el error que reaparece dos meses después.

### 3. ¿Lee las fechas y los decimales como los escribes tú?

**Qué hacer:** dale `03/04/2026` y un importe tipo `1.234,56`, y pregúntale qué entendió. **Bien:** responde "3 de abril de 2026" y trata el punto como separador de miles. **Si falla:** si interpreta 4 de marzo y no avisa, tienes el peor error, el que no muestra ningún aviso: la suma cuadra consigo misma y el informe está mal. Esta prueba vale más que las otras seis si tu hoja tiene vencimientos o facturación.

### 4. ¿Sobrevive a copiar la fórmula hacia abajo y a insertar una fila?

**Qué hacer:** pega la fórmula en la fila 2, cópiala hasta la 10 e inserta una fila en medio. **Bien:** los rangos de la tabla de búsqueda van fijados con `$` y los de la fila de datos no. **Si falla:** sin anclas, la fórmula "funciona" en la primera fila y devuelve basura en la 40. Es un defecto de la petición: si no dices que vas a copiarla, el modelo no tiene por qué adivinarlo.

### 5. ¿Trabaja con tu rango completo o solo con una muestra?

**Qué hacer:** pídele el resultado sobre el rango real, con tu última fila, y luego pregúntale cuántas filas o celdas procesó.

**Límites que conviene saber:** la función `=AI()` procesa hasta 350 celdas por vez; Claude para Excel lee 2.000 celdas con datos por paso y avisa de que un libro por encima de un millón de celdas usadas empieza a ir lento; Copilot trabaja con tablas de hasta dos millones de celdas; y en Excel para la web Claude tiene un tope de 5 MB por petición.

**Bien:** te dice el rango que usó y advierte si quedó corto. **Si falla:** si contesta sin decir cuántas filas miró, asume que miró una parte. Un total que ignora las últimas 60 filas no da error, da una cifra creíble.

### 6. ¿Te enseña el plan antes de tocar el libro?

**Qué hacer:** pide un cambio que afecte a varias hojas y exige ver el plan primero. **Bien:** enumera qué pestañas y rangos va a modificar y espera tu confirmación. Copilot tiene un modo específico, el modo plan; la ayuda de ChatGPT recomienda pedir un plan antes de los cambios importantes; Claude avisa antes de sobrescribir datos. **Si falla:** si empieza a escribir sin decir qué toca, revisar después se vuelve arqueología.

### 7. ¿Te dice qué dejó fuera?

**Qué hacer:** pregunta "¿qué filas, columnas o supuestos quedaron fuera y por qué?" y pídele que nombre las celdas en las que se apoyó. **Bien:** nombra rangos concretos o admite que no lo sabe; Claude responde con citas a nivel de celda. **Si falla:** una respuesta segura y sin rastro es justo lo que no quieres para cerrar un mes.

<table>
  <thead>
    <tr><th>Pruebas superadas</th><th>Qué significa para tu decisión</th></tr>
  </thead>
  <tbody>
    <tr><td>6 o 7</td><td>La herramienta que ya pagas cubre tu caso. No añadas otra suscripción; invierte el tiempo en la lista de control del final.</td></tr>
    <tr><td>4 o 5</td><td>Sirve para lo simple (ordenar, explicar, una fórmula suelta) y no para cerrar cifras. Úsala como apoyo y mantén la verificación manual en los cálculos que se entregan.</td></tr>
    <tr><td>3 o menos</td><td>No pagues todavía. Trabaja con el chat sobre una copia, pide fórmulas clásicas y revisa una por una. Antes de cambiar de plan, comprueba si el fallo es de la herramienta o de la petición: los puntos 1, 4 y 7 son casi siempre petición.</td></tr>
  </tbody>
</table>

![Tres herramientas distintas apuntando al mismo libro](/images/post-ia-excel-tres-asistentes.jpg)

## Dónde falla cada una, según su propio fabricante

Conviene leer lo que cada empresa admite por escrito, porque es lo que luego aparece en una auditoría:

- **Microsoft** advierte que Copilot puede interpretar mal la información o dar resultados inexactos, y pide no usarlo para decisiones sensibles de finanzas, derecho o medicina. Añade que la edición solo se admite con el cálculo en automático y que los cambios guardados los ve cualquiera con acceso al archivo.
- **OpenAI** explica que los chats del complemento van en un entorno aparte, sin memoria y sin sincronizarse con el historial, y que VBA y macros no están del todo soportadas. Recomienda revisar fórmulas, cálculos y celdas modificadas, y duplicar el archivo antes de un trabajo importante.
- **Google** limita la función `=AI()` a texto: no ve el resto de la hoja, no se puede anidar y tiene cupos diarios. Para sumar o comparar importes siguen mandando las fórmulas de siempre.
- **Anthropic** dice que Claude para Excel no se recomienda para entregables finales sin revisión humana, para cálculos de auditoría sin verificar ni para datos muy sensibles sin controles. Tampoco hace tablas de datos ni macros, y avisa de un riesgo aparte: un archivo de terceros puede traer instrucciones ocultas, así que revisa las confirmaciones y no aceptes cambios en bloque a ciegas.

## Qué tienes que pagar en cada caso

<table>
  <thead>
    <tr><th>Camino</th><th>Lo que necesitas</th><th>Cuándo tiene sentido</th></tr>
  </thead>
  <tbody>
    <tr><td>Copilot en Excel</td><td>Ya incluido si tu plan de Microsoft 365 trae créditos de IA o si tienes Microsoft 365 Premium; en empresa, según la licencia y la configuración del tenant</td><td>El archivo nace y vive en Excel y el equipo entero trabaja ahí</td></tr>
    <tr><td>Gemini en Hojas de cálculo</td><td>Google AI Pro o Ultra en cuenta personal, o una edición de Workspace apta con la función activada</td><td>Los archivos ya son hojas nativas de Google y compartes con el equipo desde ahí</td></tr>
    <tr><td>ChatGPT para Excel</td><td>Una cuenta de ChatGPT con plan compatible; en Gratis y Go, con uso limitado</td><td>Quieres el modelo de OpenAI dentro de la hoja o ya pagas ChatGPT para otras tareas</td></tr>
    <tr><td>Claude para Excel</td><td>Plan de pago de Claude, más Excel de Microsoft 365 en las versiones soportadas</td><td>Necesitas citas a nivel de celda y cambiar supuestos sin romper un modelo con fórmulas encadenadas</td></tr>
  </tbody>
</table>

Los importes cambian y dependen del país, así que este artículo no los repite: están en la página de planes de cada proveedor, y ahí conviene mirarlos el día que decides. Lo que sí es estable: **casi nadie necesita dos**. Si tu empresa ya paga Microsoft 365 con Copilot, añadir Claude o ChatGPT resuelve una comodidad personal, no un problema del trabajo.

## Cuándo no uses IA en tu hoja

- **Nóminas, datos de salud y datos personales de clientes.** Ni en un chat con el archivo subido ni en un complemento que envía el libro a un tercero, salvo que tu organización lo haya autorizado.
- **Cálculos de auditoría o cifras que se firman.** Claude y Microsoft lo dicen con distintas palabras y la conclusión es la misma: sin revisión humana, no.
- **Libros con macros o VBA de los que depende el proceso.** El soporte es parcial o nulo, y una automatización que deja de ejecutarse es peor que no tenerla.
- **Archivos de origen desconocido.** Una plantilla descargada puede traer instrucciones ocultas; si el asistente pide confirmaciones, léelas.
- **Decisiones financieras, legales o médicas.** Ninguna de las cuatro es asesor y todas lo advierten.

## Lista de control antes de aceptar un cambio

- Trabaja sobre una copia y guarda el original con fecha.
- Pide el plan antes de la edición y léelo: qué pestañas, qué rangos, qué se sobrescribe.
- Comprueba el idioma de las funciones y el separador de tu configuración regional.
- Recalcula a mano un total pequeño, de diez filas, y compáralo con el de la IA.
- Inserta una fila y copia una fórmula hacia abajo para ver si las referencias aguantan.
- Revisa el rango: la última fila del archivo tiene que estar dentro de lo procesado.
- Pregunta qué supuestos usó y qué dejó fuera, y anota la respuesta junto al archivo.
- Mira el resultado antes de compartirlo: en Copilot y en Claude, lo guardado lo ve cualquiera con acceso.

![Revisar celdas una por una antes de compartir el libro](/images/post-ia-excel-revisar-celdas.jpg)

## Preguntas frecuentes

**¿Puedo usar ChatGPT gratis con mi Excel?**
Sí, con matices: el complemento está en el plan gratuito con uso limitado, y las tareas grandes consumen más cuota. Para una fórmula al mes alcanza; si revisas un modelo cada semana, chocarás con el límite en el peor momento.

**¿Funciona con Excel 2019 o con una licencia permanente?**
Claude para Excel no: no corre en Excel 2016 ni 2019 de licencia permanente o por volumen. Copilot pide una suscripción de Microsoft 365 con el plan adecuado. Si tu Excel se compró una vez, el camino realista es Excel para la web o un chat con el archivo subido.

**¿Cuál conviene a un autónomo que no quiere pagar dos suscripciones?**
La que ya tiene contratada por otro motivo: Microsoft 365, Copilot; Google AI Pro, Gemini; ChatGPT, el complemento. Añadir una segunda herramienta para la hoja rara vez se amortiza antes de la siguiente actualización de planes.

**¿La IA puede cambiar celdas sin que me entere?**
Puede, y por eso existen los modos. Copilot edita por defecto, así que conviene el modo plan o el de chat cuando no quieres cambios; Claude avisa antes de sobrescribir. Lo guardado queda visible para cualquiera con acceso, así que el historial de versiones es tu red.

**¿Sirve si mi archivo es un .xlsx abierto en Google Sheets?**
Con dos avisos: los complementos de Excel no ven un archivo que solo existe en la nube de Google, y Gemini rinde mejor con hojas nativas, así que si vas a trabajar varios días en ese libro, guárdalo como hoja de cálculo de Google. Y si tu problema es llevar una tabla generada por un chat a la hoja sin romper el formato, el método está en [cómo pegar una tabla de ChatGPT en Excel](/posts/como-pegar-una-tabla-de-chatgpt-en-excel/).

## Para seguir

Si después de las pruebas el problema es que el botón no aparece, la guía de [Copilot en Excel no aparece](/posts/copilot-en-excel-no-aparece/) repasa las causas por licencia y por versión. Si trabajas en Hojas de cálculo, [Gemini en Google Sheets](/posts/gemini-en-google-sheets/) explica qué plan lo incluye y qué hace la función `=AI()` en una celda. Y si te quedas con ChatGPT, [ChatGPT en Excel](/posts/chatgpt-en-excel/) muestra cómo instalar su complemento oficial paso a paso y qué no puede hacer todavía. Para el tercero en discordia, [Claude en Excel](/posts/claude-en-excel/) repasa el complemento de Anthropic, sus planes y los fallos conocidos. Si tu hoja es de Google, [Claude en Google Sheets](/posts/claude-en-google-sheets/) explica la extensión beta de Google Workspace y Claude Sheets, que es gratis. Y si usas Google Sheets con ChatGPT, [ChatGPT en Google Sheets](/posts/chatgpt-en-google-sheets/) reúne la instalación, los planes y los límites.

Si el uso que le vas a dar es el informe del mes, [informe mensual de ventas con IA](/posts/informe-mensual-de-ventas-con-ia/) muestra el reparto que funciona en un negocio pequeño: la hoja calcula, la IA redacta y tú compruebas. Y si lo que revisas son documentos y no celdas, [Gemini Notebook para trabajo real](/posts/gemini-notebook-limites/) explica dónde están sus límites hoy.

Queda una decisión pequeña: elige una herramienta, corre las siete pruebas en una copia de tu libro real y anota cuántas pasa. Con ese número ya no hace falta otra comparativa. Si te interesa Gemini, [Gemini en Excel](/posts/gemini-en-excel/) aclara por qué no tiene complemento oficial en Excel y qué caminos sí funcionan.

*Última verificación: diciembre de 2026.*
