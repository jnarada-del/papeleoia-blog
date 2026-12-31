---
title: "Inventario en Notion: dos bases, stock automático y límites (2026)"
description: "Cómo llevar el inventario en Notion con dos bases: artículos y movimientos. Stock con rollup, avisos de reposición, límites y errores comunes."
pubDate: 2026-12-18
category: "Notion y Productividad"
tags:
  - notion
  - inventario
  - stock
  - pequeños negocios
  - plantillas
heroImage: "/images/hero-inventario-notion.jpg"
draft: false
---

Al cerrar el mes, las cuentas del inventario no cuadran: la hoja dice que quedan diez unidades y en la estantería hay siete. Casi siempre pasa por lo mismo: el stock se escribe a mano en una columna y nadie sabe qué ocurrió entre una revisión y la siguiente.

En Notion se arregla con dos bases de datos: una lista de artículos y un registro de cada movimiento. El stock no se teclea, se calcula. Aquí tienes el montaje completo, las fórmulas, los límites y cuándo conviene seguir en Excel.

*Última verificación: diciembre de 2026. Notion cambia nombres de menús, planes y límites con frecuencia; contrasta lo que ves en tu pantalla con la documentación oficial antes de decidir un plan.*

## Respuesta rápida: dos bases de datos, no una sola tabla

Para llevar el inventario en Notion crea dos bases relacionadas: «Artículos» (qué tienes) y «Movimientos» (cada entrada, salida o corrección de conteo). En Artículos, un rollup suma las cantidades de Movimientos y te da el stock actual. Si escribes el stock a mano en una sola tabla, pierdes el motivo de cada cambio y el error solo aparece cuando haces el recuento.

## Por qué una sola tabla no aguanta el mes

La tentación es empezar con una tabla y una columna «Cantidad». El problema llega cuando se rompe una caja o alguien vende la última unidad sin avisar: sin historial, no sabes si el número está mal por una venta que no anotaste o porque siempre estuvo mal.

Con dos bases, cada cambio queda como una fila con fecha, tipo y cantidad. El stock es la suma de lo que ha pasado por el artículo, y un recuento se registra como un movimiento de ajuste que explica la diferencia.

<table>
  <thead>
    <tr><th>Criterio</th><th>Una sola tabla con columna «Cantidad»</th><th>Dos bases: Artículos y Movimientos</th></tr>
  </thead>
  <tbody>
    <tr><td>Cómo se actualiza el stock</td><td>Reescribiendo el número de la celda</td><td>Cada entrada o salida es una fila nueva; el stock se calcula</td></tr>
    <tr><td>Historial</td><td>No existe: solo ves el último valor</td><td>Fecha, tipo y cantidad de cada cambio</td></tr>
    <tr><td>Error después de contar</td><td>Se corrige el número y se pierde la explicación</td><td>Se añade un ajuste de conteo y queda registrado</td></tr>
    <tr><td>Reposición</td><td>Depende de mirar la tabla uno por uno</td><td>Una vista filtrada enseña solo lo que falta</td></tr>
    <tr><td>Tiempo al registrar</td><td>Unos segundos</td><td>Cinco a diez segundos con plantilla o botón</td></tr>
  </tbody>
</table>

## Qué necesitas antes de crear nada

No hace falta una bodega entera para que el sistema tenga sentido. Funciona mejor acotado:

- Los productos, insumos o materiales que vendes o usas de verdad, con una unidad por referencia.
- Una ubicación por cada sitio donde guardas cosas: estante, almacén, vehículo o local.
- El punto de reposición de cada referencia: cuántas unidades quedan cuando toca pedir más.
- Quién registra los movimientos. Si son dos personas, ambas usan la misma base y las mismas plantillas.

Deja fuera, al menos al principio, productos descatalogados y accesorios que nadie cuenta. Un inventario con 40 referencias que se mantiene vale más que uno con 400 que se abandona en febrero.

## Paso a paso: montar el inventario en Notion

### Paso 1: crea la base «Artículos» con estas propiedades

Crea una página y añade una base de datos a página completa como tabla. Renombra la columna de título como «Nombre», llama a la base «Artículos» y añade estas propiedades:

<table>
  <thead>
    <tr><th>Propiedad</th><th>Tipo en Notion</th><th>Para qué sirve</th></tr>
  </thead>
  <tbody>
    <tr><td>Nombre</td><td>Título</td><td>Nombre del producto o insumo</td></tr>
    <tr><td>SKU</td><td>Texto o ID único</td><td>Tu código interno; puede quedar vacío al empezar</td></tr>
    <tr><td>Categoría</td><td>Selección</td><td>Agrupar y filtrar por familia de producto</td></tr>
    <tr><td>Unidad</td><td>Selección</td><td>Unidad, caja, kilo o metro; una sola por fila</td></tr>
    <tr><td>Ubicación</td><td>Selección</td><td>Dónde está guardado</td></tr>
    <tr><td>Coste unitario</td><td>Número</td><td>Para calcular el valor del stock</td></tr>
    <tr><td>Punto de reposición</td><td>Número</td><td>Cantidad que dispara el aviso de pedir</td></tr>
    <tr><td>Nivel objetivo</td><td>Número</td><td>Cuántas unidades quieres tener después de reponer</td></tr>
    <tr><td>Movimientos</td><td>Relación</td><td>Se crea en el paso 3 y lista los cambios del artículo</td></tr>
    <tr><td>Stock</td><td>Rollup</td><td>Suma de las cantidades de esos movimientos</td></tr>
    <tr><td>Estado</td><td>Fórmula</td><td>Sin stock, Reponer u OK</td></tr>
    <tr><td>Pedir</td><td>Fórmula</td><td>Cuántas unidades faltan para llegar al nivel objetivo</td></tr>
    <tr><td>Valor</td><td>Fórmula</td><td>Stock multiplicado por coste unitario</td></tr>
  </tbody>
</table>

### Paso 2: crea la base «Movimientos»

En la misma página o en una subpágina, crea otra base de datos a página completa. Tendrá una fila por cada cambio: una compra, una venta, una merma o una corrección después de contar.

<table>
  <thead>
    <tr><th>Propiedad</th><th>Tipo en Notion</th><th>Qué escribir</th></tr>
  </thead>
  <tbody>
    <tr><td>Concepto</td><td>Título</td><td>Qué pasó: compra a proveedor, venta en mostrador, corrección de conteo</td></tr>
    <tr><td>Fecha</td><td>Fecha</td><td>El día en que ocurrió el cambio</td></tr>
    <tr><td>Artículo</td><td>Relación</td><td>Se vincula a la base Artículos; limítala a una página</td></tr>
    <tr><td>Tipo</td><td>Selección</td><td>Entrada, Salida o Conteo</td></tr>
    <tr><td>Cantidad</td><td>Número</td><td>Siempre en positivo; el signo lo pone la fórmula</td></tr>
    <tr><td>Cantidad firmada</td><td>Fórmula</td><td>Convierte la cantidad en negativa cuando el tipo es Salida</td></tr>
    <tr><td>Nota</td><td>Texto</td><td>Proveedor, motivo de la merma o referencia del recuento</td></tr>
  </tbody>
</table>

Escribir la cantidad en positivo y dejar el signo en una fórmula evita el error más común: teclear «−2» en una salida y luego otro «−2» por costumbre en una entrada.

### Paso 3: une las dos bases con una relación

En Artículos, añade una propiedad de tipo Relación y elige la base Movimientos. Notion crea las relaciones como de una sola dirección; activa «Mostrar en Movimientos» para tener también el campo en la otra base.

En Movimientos, abre la propiedad Artículo y limítala a **una página**: cada movimiento pertenece a un solo artículo. En Artículos, la propiedad Movimientos listará todas las filas que apunten a ese producto. No rellenes la relación desde una plantilla: si lo haces, todas las filas creadas con ella quedarán vinculadas al mismo artículo.

![Dos bases en forma de bandejas apiladas conectadas con una cesta de bolas y flechas coral e índigo hacia una estantería azul oscuro](/images/post-inventario-notion-movimientos.jpg)

### Paso 4: calcula el stock con un rollup

Vuelve a Artículos y añade una propiedad de tipo Rollup llamada «Stock». Elige la relación **Movimientos**, la propiedad **Cantidad firmada** y la operación **Suma**.

Un rollup solo suma propiedades numéricas, así que la fórmula de Cantidad firmada debe devolver un número: positivo para Entradas y Conteos, negativo para Salidas. Dos límites oficiales: no se puede hacer un rollup de otro rollup, y los rollups solo se pueden ordenar cuando el resultado es numérico.

### Paso 5: tres fórmulas que avisan a tiempo

En Artículos, crea tres propiedades de tipo Fórmula. En Notion las fórmulas usan `prop("Nombre de la propiedad")` para leer otra columna; escribe el nombre exactamente igual, con tildes y mayúsculas.

```
Estado:
ifs(
  prop("Stock") <= 0, "Sin stock",
  prop("Stock") <= prop("Punto de reposición"), "Reponer",
  "OK"
)
```

```
Pedir:
if(
  prop("Estado") == "Reponer",
  prop("Nivel objetivo") - prop("Stock"),
  0
)
```

```
Valor:
prop("Stock") * prop("Coste unitario")
```

Con una referencia que tiene 6 unidades, punto de reposición 8 y nivel objetivo 20, «Estado» mostrará Reponer y «Pedir» devolverá 14. Si una fórmula da error, casi siempre es una coma, una tilde del nombre de la propiedad o un tipo de dato que no coincide.

### Paso 6: tres vistas que sí vas a usar

No necesitas diez vistas: con estas tres suele bastar.

- **Reponer ahora**: filtro Estado es Reponer o Sin stock, ordenado por Stock de menor a mayor. Es la lista con la que haces el pedido de la semana.
- **Conteo por ubicación**: tabla agrupada por Ubicación. Si caminas estantería por estantería, abres esta vista y vas marcando.
- **Valor del inventario**: columnas Nombre, Stock, Coste unitario y Valor. En el pie de la columna Valor elige Sumar para ver el total sin sacar el informe a mano.

En Movimientos, una vista filtrada por Fecha con los últimos días ayuda a comprobar el cierre diario. Si quieres llevar el valor del inventario a un resumen mensual, el método del [informe mensual de ventas con IA](/posts/informe-mensual-de-ventas-con-ia/) sirve igual para el stock.

### Paso 7: plantillas y botones para registrar sin pensar

El sistema solo funciona si registrar cuesta poco. En Movimientos, abre el menú junto al botón «Nuevo» y elige «Nueva plantilla». Crea tres: Entrada, Salida y Conteo, cada una con el Tipo ya elegido. Las plantillas solo existen en la base donde las creas y no tienen límite de cantidad; deja Fecha y Artículo vacíos para escribirlos al registrar.

También puedes añadir un botón de base de datos: elige «Nueva propiedad → Botón» y configúralo con la acción «Añadir página a» la base Movimientos, con Fecha de hoy, Tipo Salida y Cantidad 1. Los botones están en todos los planes, aunque correo, webhook y Slack requieren plan de pago. Prueba primero con un artículo de muestra. Si más adelante quieres acciones más largas, están las opciones de [automatizaciones en Notion](/posts/automatizaciones-en-notion/).

![Estantería a media carga con un aviso coral encima, una caja azul junto a una carretilla y un escritorio con computadora portátil de pantalla apagada](/images/post-inventario-notion-reponer.jpg)

## Rutina: cómo evitar que el stock se despegue de la realidad

Estos cuatro hábitos sostienen el sistema cuando pasa el entusiasmo inicial:

1. **Registra el mismo día.** Un movimiento anotado de memoria dos días después se olvida. Si vendes en mostrador, deja el celular en el punto de venta con la vista Movimientos abierta.
2. **Cuenta pocas referencias cada semana.** Cinco o diez productos por semana, empezando por los que más se mueven, detectan errores antes del cierre del mes.
3. **Corrige con un movimiento de Conteo.** Si cuentas 7 donde el sistema dice 10, registra la diferencia como Conteo; el Stock no se toca a mano.
4. **Cierra el mes con el valor actualizado.** Actualiza los costes que hayan cambiado, revisa las referencias en «Sin stock» y saca el total con la suma de la columna Valor.

Si el sistema te aburre, hazte una pregunta antes de dejarlo: ¿puedes decir cuántas unidades tienes de tus cinco productos más vendidos sin abrir la estantería?

## Límites: lo que Notion no hace y lo que cuesta

Notion sirve para un catálogo manejable, pero tiene bordes que conviene conocer antes de mudar todo el negocio.

<table>
  <thead>
    <tr><th>Límite o carencia</th><th>Qué significa en la práctica</th><th>Qué hacer</th></tr>
  </thead>
  <tbody>
    <tr><td>Cada fila es una página</td><td>Cada fila cuenta como un bloque. En el plan gratuito, Notion indica hasta 5.000 bloques para una sola persona y 1.000 para dos o más; la documentación para desarrolladores habla de bloques ilimitados en el espacio gratuito de una persona creado antes del 23 de noviembre de 2026. Borrar no devuelve capacidad y hay tres días de gracia al llegar al límite</td><td>Borra movimientos antiguos o pasa a un plan de pago si el volumen crece; consulta tu caso en Configuración → Mejorar plan</td></tr>
    <tr><td>No hay rollup de un rollup</td><td>No puedes sumar el Stock una segunda vez desde otra base</td><td>Usa la fórmula sobre el rollup existente o suma en la vista</td></tr>
    <tr><td>Exportar a CSV rompe las relaciones</td><td>Las relaciones salen como direcciones de texto y no se pueden reimportar como tales</td><td>Guarda una copia de seguridad y documenta las dos bases</td></tr>
    <tr><td>No descuenta al vender</td><td>Notion no está conectado por sí solo al punto de venta ni a la tienda en línea</td><td>Registra a mano o conecta con Make, Zapier o la API</td></tr>
    <tr><td>Sin lector de códigos de barras</td><td>La app no trae escaneo nativo para bases de datos</td><td>Usa una herramienta externa o una aplicación de inventario</td></tr>
    <tr><td>Las fórmulas no cambian datos</td><td>Una fórmula calcula, no modifica otras propiedades; en el plan gratuito las automatizaciones de base de datos se reducen a botones</td><td>Usa botones, plantillas o un plan con automatizaciones</td></tr>
  </tbody>
</table>

Los precios oficiales de referencia en diciembre de 2026 son 0 dólares para el plan Gratuito, 10 dólares por persona al mes para Plus y 20 dólares para Business, con hasta un 20 % de descuento en facturación anual. Las páginas oficiales se contradicen sobre el límite de bloques para una sola persona; lo que no cambia es que el contador es de por vida y que el aviso llega con tres días de margen. Si dudas del plan, [Notion gratis vs de pago](/posts/notion-gratis-vs-pago/) compara los límites con más detalle.

## ¿Notion o Excel para el inventario?

<table>
  <thead>
    <tr><th>Criterio</th><th>Notion</th><th>Excel o Google Sheets</th></tr>
  </thead>
  <tbody>
    <tr><td>Referencias y movimientos</td><td>Decenas de referencias y pocos movimientos al día</td><td>Miles de movimientos o cálculo pesado</td></tr>
    <tr><td>Avisos y vistas</td><td>Vistas filtradas, tableros y alertas visuales</td><td>Filtros, tablas dinámicas y formato condicional</td></tr>
    <tr><td>Códigos de barras</td><td>No de forma nativa</td><td>Con lector externo o plantilla preparada</td></tr>
    <tr><td>Equipo</td><td>Varios registros con permisos y comentarios</td><td>Requiere compartir el archivo con cuidado</td></tr>
    <tr><td>Lotes y caducidad</td><td>Llevan texto aparte; no separan el stock por lote</td><td>Una columna por lote o una aplicación especializada</td></tr>
    <tr><td>Coste</td><td>Gratis con límite de bloques; Plus desde 10 dólares por persona al mes</td><td>Las suites de pago tienen otro precio; las hojas gratuitas tienen límites propios</td></tr>
  </tbody>
</table>

La regla práctica: si tu problema es ordenar, avisar y compartir un catálogo pequeño con alguien más, Notion gana. Si el problema es velocidad de cálculo o ventas diarias con códigos de barras, una hoja de cálculo se queda corta y conviene un sistema de inventario dedicado.

## Cuándo NO usar Notion para el inventario

- **Miles de movimientos al día o un punto de venta.** Registrar cada venta a mano consume más tiempo del que ahorra.
- **Necesitas leer códigos de barras en el mostrador.** Notion no trae escáner nativo.
- **Trabajas con lotes y fechas de caducidad.** El stock por lote no se separa solo con un campo de texto.
- **El stock debe bajar desde la tienda en línea o el TPV sin intervención.** Eso pide una integración con tu plataforma de venta.
- **Llevas la contabilidad o los impuestos.** El inventario de Notion no sustituye el registro contable ni la facturación.
- **Nadie va a anotar las salidas.** Si no hay constancia de registrar movimientos, una hoja sencilla que se llene una vez por semana funciona mejor.

## Un prompt para sacar la lista de reposición con IA

Cuando el catálogo crece, puedes pedirle a una IA (ChatGPT, Gemini o la propia IA de Notion) que te ayude a ordenar la reposición. Exporta las dos bases a CSV o pasa las vistas como tabla y usa reglas estrictas: la IA puede inventar cifras si le falta un dato y siempre hay que revisar los números contra el original.

```
Te paso dos tablas exportadas de Notion: ARTÍCULOS y MOVIMIENTOS.
ARTÍCULOS: [pega aquí las columnas Nombre, Stock, Punto de reposición, Nivel objetivo, Coste unitario]
MOVIMIENTOS: [pega aquí las últimas filas de Concepto, Fecha, Artículo, Tipo, Cantidad]

Quiero una lista de reposición. Reglas:
1) Usa solo las cifras que aparecen en las tablas. Si falta un dato, escribe [DATO FALTA] y no lo estimes.
2) Para cada artículo, indica: unidades a pedir, motivo y operación realizada.
3) Si un artículo tiene más salidas que entradas en el periodo, márcalo como revisar.
4) No calcules impuestos ni valores con moneda.
5) Separa lo que es una cuenta comprobada de lo que es una sugerencia.
6) Devuelve la lista ordenada de mayor a menor urgencia.
```

Antes de hacer un pedido con esa lista, comprueba tres cosas:

- Las unidades a pedir de cinco referencias contra la vista «Reponer ahora».
- Los artículos marcados como «revisar»: puede faltar un movimiento o haber un error en la fórmula.
- Que ningún artículo en «Sin stock» aparezca como «OK».

Si la IA da un total que no coincide con la suma de la columna Valor, vuelve al CSV original. Lo importante es que las cuentas cuadren.

## Preguntas frecuentes

### ¿Notion sirve para el inventario de un negocio pequeño?

Sí, si el catálogo es manejable (decenas de referencias), los movimientos no son cientos al día y alguien se encarga de anotarlos. Con dos bases y un rollup tienes stock, avisos y valor.

### ¿Cuántas bases de datos necesito?

Con dos basta: Artículos y Movimientos. Añade una tercera de Proveedores solo si necesitas tiempos de entrega y contactos; cada base extra es mantenimiento extra.

### ¿Puedo partir de una plantilla de Notion?

Sí. El mercado trae decenas de inventarios en español, pero muchas usan una sola tabla con el stock escrito a mano. Antes de adoptar una, revisa que el stock sea un rollup de los movimientos y que la relación esté limitada a una página.

### ¿Notion descuenta el stock automáticamente al vender?

No. Notion no está conectado de forma nativa a un punto de venta ni a una tienda en línea: hay que registrar la salida a mano o conectar la base mediante Make, Zapier o la API.

### ¿Qué pasa si llego al límite de bloques del plan gratuito?

Puedes seguir leyendo, editando y exportando, pero no crear contenido nuevo; el contador no baja al borrar y hay tres días de gracia. Como cada fila es un bloque, un inventario activo consume bloques con cada movimiento. Consulta tu consumo en Configuración → Mejorar plan.

### ¿Cómo corrijo el stock si el recuento físico da otra cifra?

Añade un movimiento con Tipo Conteo y la diferencia respecto al stock calculado. No edites el rollup ni borres movimientos: el ajuste queda en el historial y explica por qué cambió el número.

### ¿Puedo usar el inventario desde el celular?

Sí. Las bases de Notion se ven y se editan desde la app móvil, lo que sirve para registrar una salida o un conteo en el momento.

## El siguiente paso

Monta las dos bases con cinco productos que conozcas bien, registra un par de salidas y mira si el stock que calcula Notion coincide con lo que hay en la estantería. Si cuadra, añade el resto del catálogo; si no, revisa la relación limitada a una página y la fórmula de la cantidad firmada.

Para seguir: el [sistema mínimo de Notion para pequeños negocios](/posts/notion-para-pequenos-negocios/) explica qué bases sí vale la pena mantener; si dudas del plan, [Notion gratis vs de pago](/posts/notion-gratis-vs-pago/) repasa los límites reales; y si quieres conectar el registro con tareas repetitivas, las [automatizaciones en Notion](/posts/automatizaciones-en-notion/) muestran qué es posible y qué no. Y si quieres que un asistente externo consulte tu inventario por MCP, [Notion MCP](/posts/notion-mcp/) explica cómo conectarlo.

*Última verificación: diciembre de 2026. Límites de bloques, planes y funciones de relación, rollup, fórmulas, plantillas y botones citados según el centro de ayuda de Notion (relations-and-rollups, formula-syntax, database-templates, database-buttons, understanding-block-usage) y la documentación para desarrolladores (workspace-block-limits), consultados en diciembre de 2026.*
