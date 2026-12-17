---
title: "Informe mensual de ventas con IA: 20 minutos y las cifras cuadradas"
description: "Arma el informe mensual de ventas con IA sin que las cifras fallen: columnas mínimas, prompt probado, tabla de comprobación y lo que nunca se delega."
pubDate: 2026-12-13
category: "Pequeños negocios"
tags:
  - informe de ventas
  - excel
  - ia
  - pequeños negocios
  - automatizacion
heroImage: "/images/hero-informe-ventas.jpg"
draft: false
---

Es el último día del mes y el resumen de ventas sigue sin salir. Descargas el listado del sistema de caja, lo pegas en la hoja de siempre y a la media hora sigues peleando con una suma que no cuadra con lo que cobraste. Entonces aparece la idea de siempre: que lo haga la IA.

La IA sirve, pero no para eso que le estás pidiendo. No arregla una tabla mal cortada ni descubre por qué tu total no coincide con el banco. Lo que hace bien es la parte que te da pereza escribir: convertir cifras que ya están correctas en cuatro párrafos que se leen en dos minutos.

El reparto que funciona es este: **la hoja calcula, la IA redacta, tú compruebas**. Si se invierte —la IA calcula y tú confías— el informe sale rapidísimo y mal. Esta guía cubre el circuito completo para un negocio pequeño: qué columnas necesitas, dónde se pierden las cifras del mes, el prompt que separa datos de adornos y la lista de comprobaciones antes de enviarlo.

*Última verificación: diciembre de 2026. Los nombres de menús y funciones de Excel y Hojas de cálculo cambian con las versiones; si algo no coincide con tu instalación, contrasta con la ayuda oficial de Microsoft o Google.*

## Respuesta rápida: cierra las cifras primero y pide a la IA solo que escriba

El informe mensual de ventas con IA se hace en dos pasos separados: primero calculas en la hoja los seis o siete números que van a aparecer (ventas del mes, mes anterior, pedidos, devoluciones, pendiente de cobro, tres productos principales) y después le pasas esos números a la IA para que escriba el texto. Así el borrador sale en una sola petición y tu trabajo se reduce a corregir redacción y comprobar.

Si en cambio le pasas la tabla en bruto y le pides «sácame el informe», acabas revisando número por número igual que antes. Un modelo puede sumar mal, confundir una columna con otra o rellenar un hueco con un dato plausible. Cuando el cálculo lo hace la hoja, ese riesgo desaparece.

![Hoja de ventas con recibos entrando](/images/post-informe-ventas-hoja.jpg)

## Antes de abrir la IA: las columnas que hacen falta

Un informe mensual fiable empieza en una tabla plana, una fila por línea vendida. Si tu registro mezcla dos productos en la misma fila o guarda la fecha dentro de un texto, ninguna herramienta podrá resumirlo bien.

Estas son las columnas mínimas para un negocio pequeño. Con menos se puede empezar; con menos de la mitad, no.

<table>
  <thead>
    <tr><th>Campo</th><th>Para qué sirve en el informe</th><th>Si falta, qué pasa</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Fecha del pedido</strong></td><td>Decide a qué mes pertenece la venta y permite comparar meses</td><td>El corte del mes se hace a ojo y las cifras bailan al reordenar</td></tr>
    <tr><td><strong>Número de pedido o factura</strong></td><td>Contar pedidos sin contar líneas y rastrear una devolución</td><td>Un pedido con tres productos cuenta como tres ventas</td></tr>
    <tr><td><strong>Producto o servicio</strong></td><td>Ranking de los más vendidos y detección de un producto que se cayó</td><td>No puedes explicar de dónde viene la variación</td></tr>
    <tr><td><strong>Unidades</strong></td><td>Separar «vendí más» de «subí el precio»</td><td>Confundes crecimiento real con subida de precios</td></tr>
    <tr><td><strong>Importe neto</strong></td><td>Base de todos los totales del informe</td><td>Hay que recalcular a mano cada fila</td></tr>
    <tr><td><strong>Canal</strong> (tienda, WhatsApp, web)</td><td>Comparar de dónde viene el dinero</td><td>El informe no dice qué canal creció</td></tr>
    <tr><td><strong>Estado de cobro</strong></td><td>Separar lo vendido de lo cobrado</td><td>El mes parece mejor de lo que es</td></tr>
    <tr><td><strong>Devuelto / cancelado</strong></td><td>Descontar lo que no fue venta real</td><td>El total incluye pedidos que ya devolviste</td></tr>
  </tbody>
</table>

Dos ajustes de cinco minutos que ahorran horas cada mes:

- **Convierte el rango en tabla** con `Ctrl+T` y ponle un nombre, por ejemplo `Ventas`. Las referencias pasan a ser `Ventas[Importe neto]`, y cuando añadas filas el mes siguiente las fórmulas las incluirán solas.
- **Calcula el importe, no lo escribas.** Una columna con `=[@Unidades]*[@Precio]*(1-[@Descuento])` evita el error más común de todos: una fila con el total tecleado a mano que no coincide con sus propias unidades.

Si tu Excel está en español, recuerda que el separador de argumentos es punto y coma. Si tu instalación usa coma, la misma fórmula da error: en [coma o punto y coma en Excel](/posts/punto-y-coma-o-coma-en-excel/) está cómo comprobarlo y cómo pedirle la versión correcta a la IA.

## El corte del mes: los cuatro sitios donde se pierden las cifras

Antes de escribir nada, revisa estos cuatro puntos. Casi todos los «no me cuadra» de un informe mensual vienen de aquí, no de la IA.

<table>
  <thead>
    <tr><th>Trampa</th><th>Cómo se nota</th><th>Cómo se resuelve</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Fecha de pedido contra fecha de cobro</strong></td>
      <td>El total del mes no coincide con el ingreso del banco</td>
      <td>Decide una fecha para el informe (la del pedido es la habitual) y usa siempre la misma</td>
    </tr>
    <tr>
      <td><strong>Importes con y sin impuestos mezclados</strong></td>
      <td>El total sube o baja de golpe respecto al mes anterior</td>
      <td>Guarda una sola base en la tabla; el impuesto se calcula aparte, y qué base usar lo confirma tu asesoría</td>
    </tr>
    <tr>
      <td><strong>Devoluciones y cancelaciones sin restar</strong></td>
      <td>El mes parece mejor de lo que fue</td>
      <td>Añade la columna de estado y excluye lo devuelto del total, mostrándolo aparte</td>
    </tr>
    <tr>
      <td><strong>Un pedido partido en dos filas o dos pedidos en una</strong></td>
      <td>El número de pedidos no cuadra con el del sistema</td>
      <td>Una fila por producto, repitiendo el número de pedido; cuenta pedidos distintos, no filas</td>
    </tr>
  </tbody>
</table>

Y un detalle que solo aparece cuando descargas el archivo: **la fecha y hora del listado**. Muchos sistemas exportan en otra zona horaria o con la fecha en formato distinto al de tu hoja. Si el archivo trae `12/03/2026` y tu Excel espera día primero, medio mes se va al mes equivocado. Antes de cerrar, comprueba la primera y la última fila del mes: si la primera no es el día 1, el corte está mal.

## Vendido no es cobrado: la columna que casi nadie pone

La pregunta que de verdad se hace el dueño de un negocio pequeño no es cuánto vendió, sino cuánto de eso ya está en la cuenta. Un informe que solo suma ventas deja fuera la mitad del problema.

Con la columna de estado puedes sacar los dos números en la misma hoja:

```
Ventas del mes:      =SUMAR.SI.CONJUNTO(Ventas[Importe neto]; Ventas[Mes]; B$4)
Pendiente de cobro:  =SUMAR.SI.CONJUNTO(Ventas[Importe neto]; Ventas[Estado]; "Pendiente")
Devuelto:            =SUMAR.SI.CONJUNTO(Ventas[Importe neto]; Ventas[Estado]; "Devuelto")
```

La columna `Mes` se puede resolver con `=FECHA(AÑO([@Fecha]);MES([@Fecha]);1)`, que devuelve el primer día del mes de cada fila. Así el resumen se mueve solo cuando cambias los datos.

Estos tres números bastan para la frase más útil del informe: «vendimos tanto, de lo cual tanto sigue pendiente y tanto se devolvió». Es información que no necesita IA para calcularse, pero que sin IA cuesta veinte minutos de redacción.

## El prompt: qué pedirle a la IA y qué no

Con las cifras cerradas, el prompt tiene que dejar claro quién manda. Este funciona para un negocio pequeño y se puede copiar tal cual cambiando los datos:

```
Eres el asistente de administración de una tienda pequeña.
Te doy las cifras ya calculadas del mes y tú escribes el informe para el dueño.
No calcules nada: usa solo los números que te doy.

Datos del mes:
- Ventas netas: 18.400
- Ventas del mes anterior: 16.900
- Pedidos: 214
- Pedidos devueltos: 3
- Pendiente de cobro: 2.100
- Por canal: tienda 11.200 / WhatsApp 4.600 / web 2.600
- Productos principales: A 96 unidades, B 61, C 44

Reglas:
1. No inventes causas. Si un dato llama la atención, escribe [REVISAR: ...] en vez de explicarlo.
2. No añadas importes, porcentajes ni comparaciones que no salgan de estos datos.
3. Español neutro, tuteo, frases cortas, sin lenguaje de ventas ni superlativos.
4. Máximo 250 palabras para el resumen; el resto en listas.

Salida:
1) Titular de tres líneas: total del mes, variación frente al mes anterior y el dato que más cambió.
2) Tabla por canal con importe y peso sobre el total.
3) Tres productos principales con unidades.
4) Pendientes: cobros y devoluciones.
5) Una decisión concreta para el mes siguiente.
```

Tres reglas del prompt que importan más de lo que parecen:

- **«No calcules nada».** Es la instrucción que evita el error de bulto. Si el modelo tiene que hacer la cuenta, lo estás usando para lo único que la hoja hace mejor.
- **El marcador `[REVISAR: ...]`.** En lugar de una explicación inventada («la caída se debe a la temporada»), el modelo te devuelve una señal de dónde mirar. Tú decides si hay causa o no.
- **La salida numerada.** Sin ella, cada informe sale con una estructura distinta y el lector tiene que buscar dónde está el total. Con ella, el mes siguiente comparas de un vistazo.

Si prefieres trabajar con el archivo en vez de pegar cifras: los asistentes que pueden leer un CSV lo procesan con código y suelen acertar más que un texto pegado, pero el resultado sigue necesitando la comprobación de la sección siguiente. Y si vas a mover la tabla que te devuelve la IA a la hoja, en [cómo pegar una tabla de ChatGPT en Excel](/posts/como-pegar-una-tabla-de-chatgpt-en-excel/) está el procedimiento para que no se rompa en una sola columna.

![Dos personas revisando el informe mensual](/images/post-informe-ventas-verificar.jpg)

## La estructura que se lee en dos minutos

Un informe mensual no es un dashboard. Es un documento corto que alguien lee una vez y del que saca una decisión. Esta estructura funciona para un negocio de una a cinco personas:

<table>
  <thead>
    <tr><th>Sección</th><th>Qué responde</th><th>Extensión</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Titular</strong></td><td>Cuánto se vendió y si es mejor o peor que el mes anterior</td><td>Tres líneas</td></tr>
    <tr><td><strong>Por canal</strong></td><td>De dónde vino el dinero</td><td>Una tabla de tres a cinco filas</td></tr>
    <tr><td><strong>Productos</strong></td><td>Qué sostiene la venta y qué se cayó</td><td>Tres a cinco líneas</td></tr>
    <tr><td><strong>Pendientes</strong></td><td>Qué falta cobrar y qué se devolvió</td><td>Dos líneas</td></tr>
    <tr><td><strong>Decisión</strong></td><td>Qué se cambia el mes siguiente</td><td>Una frase con responsable y fecha</td></tr>
  </tbody>
</table>

La última sección es la que casi nadie escribe y la que convierte el informe en algo útil. «Este mes dejamos de reponer el producto C y probamos una promoción del B por WhatsApp antes del día 15» es un informe. «Las ventas subieron un 8 %» es un adorno.

## Lista de comprobación antes de enviar

Cinco minutos aquí evitan el correo de corrección al día siguiente.

- **Cuadra el total con la fuente.** Suma la columna del archivo original y compara con la celda del resumen. Si no coincide exactamente, no sigas: el problema está en el corte o en las filas duplicadas.
- **Cuenta las filas.** Un mes normal tiene un número reconocible de líneas. Si el mes pasado fueron 480 y este salen 1.200, algo se duplicó al pegar.
- **Mira la primera y la última fecha.** Deben ser el día 1 y el último del mes que estás informando.
- **Comprueba devoluciones y pedidos cancelados.** Que estén restados del total y explicados aparte.
- **Verifica los tres productos del ranking.** Que los nombres sean los de tu catálogo y que las unidades tengan sentido frente al mes anterior.
- **Revisa que no haya datos personales.** Nombres de clientes, teléfonos o direcciones no hacen falta para un informe de ventas; si los pegaste en un chat, quítalos.
- **Confirma que los números del texto son los de la tabla.** Este es el error que la IA puede introducir: un importe mal copiado en una frase. Compara uno a uno los que aparecen en el resumen.
- **Deja el archivo donde lo encuentres el mes que viene.** Una hoja con la tabla, el resumen y una copia del texto enviado. Sin eso, en enero empiezas de cero otra vez.

## Qué no delegar en la IA

El informe de gestión se puede automatizar casi entero. Estas cuatro cosas, no:

- **Impuestos y declaraciones.** Qué base usar, cómo tratar una devolución o cuándo se devenga el IVA son cuestiones de tu asesoría, no del modelo. La IA puede redactar el correo que se lo pregunta; no la respuesta.
- **Conciliación bancaria.** Cuadrar el extracto con las facturas exige mirar los movimientos uno a uno. Un texto generado no lo sustituye.
- **Decisiones de precio y de margen.** La IA ordena los datos; decidir si subes el precio de un producto afecta a tus clientes y a tu caja.
- **Causas de una caída.** El modelo no estuvo en tu tienda. Si no le das el hecho comprobado (una obra en la calle, un proveedor que falló, una campaña), lo inventará con una frase plausible.

Tampoco hace falta una herramienta nueva para esto. Si ya tienes un asistente y una hoja de cálculo, tienes el circuito completo. Cuando la duda es cuál de los asistentes usar con tu archivo, en [mejor IA para Excel](/posts/mejor-ia-para-excel/) hay siete pruebas para decidirlo sin pagar otra suscripción; y si trabajas en Hojas de cálculo de Google, en [Gemini en Google Sheets](/posts/gemini-en-google-sheets/) están los límites de la función `=AI()` antes de pedirle un resumen de cien filas.

## Preguntas frecuentes

### ¿Puedo hacerlo con un asistente gratuito?

Sí. El circuito no depende del plan: la hoja calcula y el asistente escribe. Lo que cambia en los planes gratuitos es el límite de uso y, según el servicio, la posibilidad de subir archivos. Si no puedes subir el CSV, pega solo las cifras ya calculadas: es lo que el prompt necesita de todos modos.

### ¿Cuánto se tarda de verdad?

La primera vez, entre treinta y cuarenta minutos, porque hay que ordenar las columnas. A partir del segundo mes, entre diez y veinte: exportar, refrescar el resumen, pegar las cifras y corregir el texto.

### ¿La IA suma mal?

Puede. Un modelo de lenguaje no es una calculadora: si le pides que sume una columna pegada como texto, puede equivocarse sin avisar. Por eso el prompt prohíbe calcular. Si aun así quieres que lo haga, pídele que muestre la operación y compárala con la hoja.

### ¿Sirve si vendo sobre todo por WhatsApp?

Sí, con una condición: tiene que existir un registro. Si los pedidos se cierran en el chat y no se anotan en ningún sitio, no hay nada que resumir. Anotar cada pedido en una fila —aunque sea al final del día— es el paso previo, y es el que más trabajo ahorra después.

### ¿Se lo puedo enviar así a quien lleva mi contabilidad?

Pregunta qué formato necesita. Un informe de gestión y un cierre contable no son lo mismo: el primero te dice cómo va el negocio, el segundo alimenta impuestos y cuentas anuales. Este documento sirve para lo primero y como resumen de apoyo para lo segundo, no como sustituto.

### ¿Qué hago si los números no cuadran?

En este orden: compara el total de la hoja con el del archivo original, cuenta las filas, revisa la primera y la última fecha, y busca pedidos repetidos o partidos. En la mayoría de los casos el error está en uno de esos cuatro puntos y no hace falta tocar la IA.

## Para cerrar

El informe mensual deja de dar miedo cuando separas las dos tareas: la hoja responde «cuánto» y la IA responde «cómo se cuenta». Lo que queda para ti —comprobar que las cifras son las mismas en la tabla y en el texto, y decidir qué se cambia el mes siguiente— es justo la parte que nadie puede delegar.

Si este mes quieres ir un paso más allá, el mismo esquema sirve para el informe semanal, que se hace con la misma tabla y una fecha de corte distinta. Y si tu problema no es el texto sino los datos de entrada, empieza por ahí: un registro ordenado vale más que cualquier prompt, y el método para decidir qué registrar primero está en [automatizar tareas repetitivas con IA](/posts/automatizar-tareas-repetitivas-con-ia/). Si vendes por WhatsApp, la guía de [automatizar WhatsApp Business con IA](/posts/automatizar-whatsapp-business-con-ia/) explica de dónde salen esas conversaciones y qué puedes automatizar sin costo. Y si el informe tiene que salir con la reputación en orden, en [responder reseñas de Google con IA](/posts/responder-resenas-de-google-con-ia/) está qué revisa Google antes de publicar una respuesta y qué datos no se pegan en un chat.

*Última verificación: diciembre de 2026. Funciones citadas según la ayuda de Excel (tablas, SUMAR.SI.CONJUNTO, FECHA) y el comportamiento documentado de los asistentes de IA; los límites de cada plan cambian y conviene revisarlos en la página oficial del servicio.*
