---
title: "Nombre de usuario de WhatsApp Business: cómo reservar el tuyo (2026)"
description: "Cómo reservar tu nombre de usuario de WhatsApp Business, qué reglas de formato tiene, cuántos cambios permiten y qué hacer si no aparece la opción."
pubDate: 2026-12-27
category: "Pequeños negocios"
tags:
  - whatsapp business
  - nombre de usuario
  - username
  - meta
  - pequeños negocios
  - verificación
heroImage: "/images/hero-whatsapp-business-usuario.jpg"
draft: false
---

Abres el perfil de empresa de WhatsApp Business y buscas la opción Nombre de usuario, pero no está; o sí aparece, eliges tu marca y la app contesta que no está disponible. Ninguna de las dos cosas significa que tu cuenta esté mal. Desde el 29 de junio de 2026 cualquier empresa puede **reservar** un nombre de usuario, y WhatsApp lo está activando de forma gradual por país, así que reservar y poder usarlo son dos momentos distintos.

Aquí tienes cómo reservarlo en la app y en la plataforma, qué nombres acepta Meta, cuántas veces se puede cambiar, cómo se comporta con tu número de teléfono y qué hacer si la opción no aparece o el nombre ya está cogido.

*Última verificación: 27 de diciembre de 2026, con el Centro de ayuda de WhatsApp y la documentación para desarrolladores de Meta consultados ese día.*

## Respuesta rápida: ¿qué es el nombre de usuario de WhatsApp Business?

Es un identificador único y opcional de tu negocio, que se muestra con @ (por ejemplo, `@NombreDeTuEmpresa`). Sirve para que un cliente pueda abrir un chat contigo sin conocer tu número de teléfono. El número sigue visible en tu perfil de empresa, y el nombre de usuario es distinto del nombre visible del negocio: el nombre visible no tiene que ser único, el usuario sí.

Se reserva en segundos desde **Perfil de empresa → Nombre de usuario → Reservar nombre de usuario**, o desde WhatsApp Manager y Meta Business Suite si usas la plataforma para empresas (la antigua API). Mientras no se active en tu país, nadie lo ve, nadie puede escribirte a ese usuario y solo tú puedes reclamarlo.

## ¿Ya está disponible en tu país? Qué dice Meta del despliegue

Meta repite en varias páginas que los nombres de usuario «se están implementando gradualmente durante los próximos meses» y que puede que aún no estén disponibles para ti. No publica una lista de países ni una fecha global, y tampoco hay un directorio para buscar negocios por usuario: cuando esté activo, el cliente tendrá que escribir tu usuario exacto, con la @, para encontrarte.

Lo que sí se puede hacer desde ya, en cualquier país donde haya reserva, es apartar el nombre. Al reservar recibes un aviso en WhatsApp cuando el usuario esté listo para usarse. Conviene además distinguir tres estados que la ayuda mezcla en algunos artículos:

<table>
  <thead>
    <tr><th>Estado</th><th>Qué significa</th><th>¿Lo ve el cliente?</th><th>¿Puede escribirte?</th></tr>
  </thead>
  <tbody>
    <tr><td>Reservado</td><td>El nombre queda guardado para tu número; nadie más puede reclamarlo</td><td>No</td><td>No; el QR tampoco dirige a tu chat</td></tr>
    <tr><td>Aprobado</td><td>Meta aceptó el nombre; falta que la función llegue a tu país</td><td>Según la página de Meta: todavía no, o ya sí si se cumple la disponibilidad regional</td><td>Solo cuando está activo</td></tr>
    <tr><td>Activo</td><td>La función ya está disponible en tu región y el usuario aparece en tu perfil</td><td>Sí, se busca por coincidencia exacta</td><td>Sí, con el usuario exacto</td></tr>
  </tbody>
</table>

## Cómo reservar tu nombre de usuario en la app de WhatsApp Business

Entra a la app con el número del negocio, abre tu **perfil de empresa** y busca **Nombre de usuario**. Los pasos del Centro de ayuda son estos:

1. Ve a tu perfil de empresa.
2. En **Nombre de usuario**, toca **Reservar nombre de usuario** y después **Reservar nombre de usuario** otra vez (en algunas versiones la opción se llama **Crear nombre de usuario**).
3. Escribe el usuario que quieres y toca **Reservar**.
4. Toca **OK** y guarda la pantalla de confirmación.

Si quieres usar el mismo usuario que ya tienes en Instagram o Facebook, primero **vincula las cuentas**: en la app de WhatsApp Business, entra a **Herramientas → Facebook e Instagram** y sigue las instrucciones. Meta reserva esos identificadores para su dueño por un tiempo limitado, así que si el nombre «no está disponible» aunque sea tuyo en otra red, casi siempre falta este paso.

Un caso aparte: las empresas con **Meta Verified** y una **dirección de página web personalizada** reciben el usuario ya reservado, porque coincide automáticamente con el dominio de su web. No hay que hacer nada.

![Ilustración de un celular con una tarjeta de perfil en blanco y una placa de nombre vacía junto a una pequeña tienda de juguete.](/images/post-whatsapp-usuario-reservar.jpg)

## Si usas la plataforma para empresas: WhatsApp Manager y Meta Business Suite

Quien atiende con varios agentes o con un sistema conectado no suele usar la app, sino el administrador de WhatsApp o Meta Business Suite. El nombre de usuario se pide en el mismo sitio donde están los números:

<table>
  <thead>
    <tr><th>Dónde trabajas</th><th>Ruta para reservar o crear</th><th>Quién puede hacerlo</th></tr>
  </thead>
  <tbody>
    <tr><td>App de WhatsApp Business</td><td>Perfil de empresa → Nombre de usuario → Reservar nombre de usuario</td><td>El dueño del número en el celular</td></tr>
    <tr><td>WhatsApp Manager</td><td>Número de teléfono → tu número → Perfil → Nombre de usuario → Crear</td><td>Un administrador con acceso al número</td></tr>
    <tr><td>Meta Business Suite</td><td>Cuentas de WhatsApp → tu número → Números de teléfono → menú (⋮) → Nombre de usuario → Crear</td><td>Un administrador del portafolio comercial</td></tr>
    <tr><td>API (Username API)</td><td><code>POST /{ID_DE_TU_NÚMERO}/username</code> con el usuario deseado</td><td>Integraciones con token de negocio</td></tr>
  </tbody>
</table>

Los cambios hechos en WhatsApp Manager y en Meta Business Suite se reflejan en las dos superficies. Para reclamar un usuario que ya existe en una página de Facebook o una cuenta de Instagram hay que vincular antes el número: hace falta **control total** de la página o cuenta, o acceso parcial básico con el permiso `manage_phone`. La API lista sugerencias de usuarios reservados para tu portafolio (con más probabilidad de aprobación) y devuelve el estado de cada nombre.

## Reglas de formato: qué nombres acepta Meta y cuáles rebota

Los nombres siguen reglas de la documentación para desarrolladores. No es cuestión de gusto: si una se incumple, la solicitud falla con error de formato.

<table>
  <thead>
    <tr><th>Regla</th><th>Vale</th><th>No vale</th></tr>
  </thead>
  <tbody>
    <tr><td>Entre 3 y 35 caracteres</td><td><code>@tb</code> no; <code>@tiendabuena</code></td><td>Un usuario de 2 o de 36 letras</td></tr>
    <tr><td>Solo letras inglesas a-z, números, punto y guion bajo</td><td><code>@panaderia_centro</code></td><td><code>@carnicería</code>, <code>@año_nuevo</code> (la ñ y las tildes fallan)</td></tr>
    <tr><td>Al menos una letra</td><td><code>@2026moda</code></td><td><code>@2026</code> (solo números)</td></tr>
    <tr><td>Sin punto al inicio, al final ni dos seguidos</td><td><code>@mi.tienda</code></td><td><code>@.mitienda</code>, <code>@mi..tienda</code></td></tr>
    <tr><td>No puede empezar por www.</td><td><code>@webmitienda</code></td><td><code>@www.mitienda</code></td></tr>
    <tr><td>No puede terminar en dominio (.com, .net, .org…)</td><td><code>@mitienda</code></td><td><code>@mitienda.com</code></td></tr>
    <tr><td>Mayúsculas y minúsculas cuentan igual al comparar; el punto y el guion bajo no</td><td><code>@MiTienda</code> y <code>@mitienda</code> son el mismo</td><td><code>@mi_tienda</code>, <code>@mi.tienda</code> y <code>@mitienda</code> son tres distintos</td></tr>
    <tr><td>Debe ser único y no estar en la lista de palabras restringidas</td><td>Un nombre libre</td><td>Un nombre ya reclamado o reservado por Meta</td></tr>
  </tbody>
</table>

Práctico para un negocio pequeño: deja fuera la ñ y las tildes aunque tu marca las lleve, porque Meta pide letras del alfabeto inglés; escribe el nombre como lo dictarías por teléfono; y ten listos dos o tres recambios. La página de WhatsApp for Business recomienda justamente preparar alternativas, porque los nombres más populares se agotan rápido.

![Ilustración de un embudo que separa tarjetas de nombre en blanco entre una ficha con marca de visto y otra con marca de equis.](/images/post-whatsapp-usuario-reglas.jpg)

## ¿El nombre de usuario oculta tu número? Qué cambia y qué no

No. En cuentas personales, WhatsApp anunció el 29 de junio que un nombre de usuario permite escribir a alguien sin ver su número. En empresas es al revés: Meta dice que el nombre de usuario comercial **no está pensado para la privacidad** y que adoptarlo **no oculta el número de teléfono del negocio** en la app. En el perfil de empresa aparecen los dos, usuario y número.

Lo que sí cambia es cómo te muestran los chats. Meta fija este orden de prioridad para mostrar tu información: nombre guardado en contactos, nombre de empresa verificado o cuenta oficial, nombre de usuario y, por último, número de teléfono. Tus clientes de siempre, que ya tienen tu número guardado, seguirán viéndolo igual; un cliente nuevo que no te tiene en contactos verá tu usuario cuando esté activo.

Como no hay buscador de directorio, el usuario solo sirve si lo compartes: ponlo en tu web, en tus redes y en tus respuestas rápidas. Verifica también el QR: si cambias o eliminas el usuario, el código antiguo deja de funcionar y hay que compartir el actualizado; y mientras el nombre esté solo reservado, el QR no abre una conversación contigo.

## Cuántas veces puedes cambiarlo: límite y códigos de error

Cada número de empresa puede fijar un nombre de usuario nuevo **hasta 2 veces en cualquier periodo móvil de 14 días**. Si el usuario queda en estado reservado, el límite sube a 10 veces en 14 días. Pasarse devuelve el error `130429` con subcódigo `2655131`, que no trae cabecera de espera: toca contar 14 días desde el primer cambio de la ventana.

El límite es por número de teléfono, no por portafolio comercial; borrar el usuario no lo reinicia; pasar de reservado a aprobado no cuenta como cambio; y transferir un usuario a otro número con `force_transfer` sí cuenta para el número que lo recibe. Si manejas varios números con la API, estos son los errores que más aparecen:

<table>
  <thead>
    <tr><th>Código</th><th>Qué significa</th><th>Qué hacer</th></tr>
  </thead>
  <tbody>
    <tr><td><code>130429</code> (subcódigo <code>2655131</code>)</td><td>Demasiados cambios: se superó el límite de 2 cambios en 14 días</td><td>Esperar a que se cumpla la ventana; no borrar el usuario para «reiniciar»</td></tr>
    <tr><td><code>147001</code></td><td>Usuario no disponible: ya reclamado, rechazado en los controles internos o no permitido</td><td>Probar con otro candidato</td></tr>
    <tr><td><code>147002</code></td><td>La cuenta no es apta: el portafolio necesita un límite de mensajería más alto</td><td>Subir el nivel de mensajería antes de pedir el usuario</td></tr>
    <tr><td><code>147003</code> y <code>147004</code></td><td>El usuario existe en una página de Facebook (<code>147003</code>) o una cuenta de Instagram (<code>147004</code>) que no está vinculada</td><td>Vincular el número a esa página o cuenta</td></tr>
    <tr><td><code>147005</code></td><td>El usuario ya está en otro número de tu propio portafolio</td><td>Repetir con <code>transfer_action: force_transfer</code> si quieres moverlo</td></tr>
    <tr><td><code>147006</code></td><td>El número también se usa en la app de WhatsApp Business</td><td>Gestionar el usuario desde la app, no desde la API (regla añadida el 5 de noviembre de 2026)</td></tr>
    <tr><td><code>147007</code></td><td>El número ya tiene otro usuario en estado reservado</td><td>Fijar ese o eliminarlo antes de pedir otro</td></tr>
    <tr><td><code>133010</code></td><td>El número no está registrado para usar la API</td><td>Completar el registro del número</td></tr>
  </tbody>
</table>

## Si no ves la opción o te sale un error: qué significa cada mensaje

La ayuda de WhatsApp Business nombra los avisos más comunes. Ninguno indica que tu cuenta esté rota: casi todos dependen del despliegue, del nombre elegido o de la vinculación con Facebook e Instagram.

<table>
  <thead>
    <tr><th>Mensaje o problema</th><th>Por qué pasa</th><th>Qué hacer</th></tr>
  </thead>
  <tbody>
    <tr><td>«Este nombre de usuario solo está disponible en WhatsApp Business»</td><td>Lo escribiste desde la app de WhatsApp personal y es un nombre reservado para cuentas de empresa</td><td>Haz la reserva desde la app de WhatsApp Business con el número del negocio</td></tr>
    <tr><td>«El nombre de usuario no está disponible»</td><td>Ya existe en Instagram o Facebook y está retenido para su dueño, o el proceso se interrumpió por la red</td><td>Vincula tus cuentas si son tuyas; si no, espera unos minutos, cierra y vuelve a abrir la app</td></tr>
    <tr><td>«El nombre de usuario ya está en uso»</td><td>Otro lo reclamó primero</td><td>Prueba una variante con número o guion bajo, o toca «Sugerir un nombre de usuario»</td></tr>
    <tr><td>«Inténtalo más tarde»</td><td>Varios intentos seguidos en poco tiempo</td><td>Espera unos minutos antes de reintentar</td></tr>
    <tr><td>No aparece la opción</td><td>El despliegue aún no llega a tu cuenta o tu versión está vieja</td><td>Actualiza la app, reiníciala y vuelve a mirar dentro de tu perfil</td></tr>
    <tr><td>Los clientes no encuentran tu usuario</td><td>Deben escribir el usuario exacto con la @; no hay buscador ni sugerencias de empresas</td><td>Confirma que está activo, no solo reservado, y compártelo en tus canales</td></tr>
    <tr><td>«Tu nombre de usuario se eliminó»</td><td>Meta lo retiró por incumplir las normas de mensajería o los términos de servicio</td><td>Crea uno nuevo desde el aviso; el anterior no se puede volver a usar</td></tr>
  </tbody>
</table>

## Tabla de decisión para un negocio pequeño: ¿lo reservo o espero?

Reservar es gratis y opcional; lo que no tiene sentido es pagar por una insignia creyendo que eso activa antes el usuario. Esta tabla resume qué hacer según tu caso:

<table>
  <thead>
    <tr><th>Tu situación</th><th>Qué conviene</th><th>Por qué</th></tr>
  </thead>
  <tbody>
    <tr><td>Un solo número, atendido a mano</td><td>Reservar el nombre de la marca ahora</td><td>Queda apartado y se activará solo cuando llegue a tu país; no cuesta ni obliga a más</td></tr>
    <tr><td>Varias sucursales o números</td><td>Un usuario distinto por número, con un patrón común</td><td>Los usuarios son únicos por número; el mismo nombre visible puede repetirse, el usuario no</td></tr>
    <tr><td>Ya tienes el @ en Instagram o Facebook</td><td>Vincular cuentas antes de reservar</td><td>El nombre está retenido para su dueño, pero por tiempo limitado</td></tr>
    <tr><td>Tienes Meta Verified con web propia</td><td>No hacer nada</td><td>El usuario coincide automáticamente con tu dirección web y ya queda reservado</td></tr>
    <tr><td>Atiendes con plataforma y varios agentes</td><td>Reservar desde WhatsApp Manager o Business Suite</td><td>Queda en el portafolio y lo ve todo el equipo; cuidado con el límite de cambios</td></tr>
    <tr><td>Tu cuenta es oficial y muy conocida</td><td>Reservar, sin esperar grandes cambios de visibilidad</td><td>El nombre verificado sigue teniendo prioridad sobre el usuario en los chats</td></tr>
  </tbody>
</table>

**Cuándo no merece la pena darle más vueltas.** Si todos tus clientes te escriben al número de siempre y no planeas usar el usuario en tus canales, reservarlo es opcional y puedes dejarlo para más adelante. Tampoco lo tomes como un sistema de privacidad: el número seguirá en tu perfil. Y si tu negocio está en India, donde según reportes especializados el despliegue sigue en pausa, reserva cuando puedas y no cuentes con la activación inmediata.

## Lista de comprobación antes de reservar

- Escribe el usuario en minúsculas, sin ñ ni tildes, entre 3 y 35 caracteres.
- Comprueba que no empiece por `www.` ni termine en `.com` u otro dominio.
- Ten a mano dos o tres alternativas por si el primero está cogido.
- Decide si usarás el mismo @ de Instagram o Facebook y vincula las cuentas primero.
- Dilo en voz alta para ver si se dicta bien por teléfono.
- Reserva desde el número correcto (el de atención al cliente, no uno personal).
- Guarda la captura de la reserva y anota la fecha.
- Si usas la API, revisa que el número esté registrado y que el portafolio tenga límite de mensajería suficiente.
- No publiques el usuario hasta que esté activo, y actualiza el QR si lo cambias.

```
Actúa como asesor de marca para un negocio pequeño en WhatsApp Business.
Mi negocio es [qué vendes y a quién] y mi usuario en Instagram es [@usuario].
Propón 10 nombres de usuario candidatos con estas reglas: de 3 a 35 caracteres,
solo letras a-z, números, punto y guion bajo, al menos una letra, sin ñ ni tildes,
sin empezar por www. ni terminar en dominio.
Devuélveme una tabla con: candidato, motivo, cómo se dicta por teléfono y riesgo de confundirlo.
No afirmes que estén disponibles: eso lo comprobaré yo en la app.
```

## Páginas oficiales que no dicen lo mismo (diciembre de 2026)

Al comparar la ayuda de WhatsApp, la ayuda de la plataforma y la documentación de Meta aparecen estas diferencias:

<table>
  <thead>
    <tr><th>Punto</th><th>Dice una página</th><th>Dice otra</th></tr>
  </thead>
  <tbody>
    <tr><td>Eliminar el usuario</td><td>Ayuda de la plataforma: el usuario eliminado se guarda 60 días por si quieres reclamarlo</td><td>Solución de problemas: eliminarlo es definitivo y el nombre queda disponible para otros</td></tr>
    <tr><td>Mayúsculas al escribir el usuario</td><td>Documentación para desarrolladores: no distinguen al comparar (<code>@MiTienda</code> y <code>@mitienda</code> son iguales)</td><td>Centro de ayuda: el cliente debe escribir la grafía exacta, incluidos números, guiones bajos y puntos</td></tr>
    <tr><td>Estado «aprobado»</td><td>Alta de usuario: aprobado pero visible cuando la función llegue a tu país</td><td>Consulta de usuario actual, en la misma página: aprobado y ya visible para los usuarios</td></tr>
    <tr><td>¿Oculta el número?</td><td>Blog de WhatsApp (29 de junio): el usuario sirve para que no vean tu número en un primer mensaje</td><td>Documentación para empresas: el usuario comercial no oculta el número del negocio y el perfil muestra los dos</td></tr>
  </tbody>
</table>

## Preguntas frecuentes

**¿El nombre de usuario de WhatsApp Business cuesta dinero?**
No aparece como función de pago en la ayuda de WhatsApp: es opcional y se reserva desde la app o la plataforma. No lo confundas con [Meta Verified o Meta One](/posts/meta-one-whatsapp-business/), que son suscripciones aparte para la insignia y otros beneficios; además, la URL web personalizada de Meta One va sincronizada con tu nombre de usuario.

**¿Cuándo podré usar mi nombre de usuario?**
Meta no publica fechas por país. El despliegue es gradual y recibes un aviso en WhatsApp cuando el usuario queda listo. Hasta entonces, el nombre está reservado y no es visible.

**¿El nombre de usuario sustituye a mi número de teléfono?**
No. En empresas el número sigue visible en el perfil y, en los chats, tu usuario aparece por debajo del nombre verificado o el nombre guardado en contactos.

**¿Puedo usar la letra ñ o tildes en mi nombre de usuario?**
No. La documentación pide letras del alfabeto inglés (a-z), números, punto y guion bajo; la ñ, la é o la ü hacen fallar la solicitud.

**¿Puedo quedarme con el mismo usuario que uso en Instagram o Facebook?**
Sí, si la cuenta es tuya y WhatsApp está añadido a la misma cuenta de Meta. Hazlo con tiempo: el nombre está retenido para su dueño solo durante un tiempo limitado.

**¿Cuántas veces puedo cambiar el nombre de usuario?**
Dos cambios por número en cualquier periodo de 14 días (diez mientras esté reservado). Borrar el usuario no reinicia el conteo.

**¿Por qué no veo la opción Nombre de usuario en mi app?**
Porque el despliegue aún no llegó a tu cuenta o tu versión está vieja. Actualiza WhatsApp Business, reiníciala y revisa de nuevo el perfil de empresa.

**¿Puedo borrar el nombre de usuario y volver a reservarlo otro día?**
Sí, puedes cambiar o eliminar un usuario reservado cuando quieras, pero al hacerlo puede quedar libre para otros y volver a pedirlo cuenta para el límite de cambios.

## Para cerrar

El nombre de usuario de WhatsApp Business es una pieza más de la identidad del negocio, no un reemplazo del número ni de tu página: si ya automatizas mensajes o planes de atención, encaja mejor en un sistema ordenado. Para comparar qué es gratis y qué cobra Meta en la app y la plataforma, consulta [automatizar WhatsApp Business con IA](/posts/automatizar-whatsapp-business-con-ia/). Si ya se te apareció un agente de IA que contesta solo, el paso a paso para pausarlo está en [cómo desactivar la IA de WhatsApp Business](/posts/desactivar-ia-whatsapp-business/). Y si sigues ordenando chats, mira [cómo funcionan ahora las Listas de WhatsApp Business](/posts/etiquetas-whatsapp-business/) y la guía de [atención al cliente con IA](/posts/atencion-al-cliente-con-ia/) para decidir qué contestar automáticamente.

*Última verificación: 27 de diciembre de 2026. Fuentes oficiales consultadas ese día: los artículos de ayuda de WhatsApp Business «Información sobre las reservas de nombres de usuario en WhatsApp Business» y «Cómo reservar y administrar nombres de usuario en WhatsApp Business Platform», la página «Troubleshoot business username issues», la documentación de Meta «Business-scoped user IDs», la página de WhatsApp for Business sobre el nombre de usuario y el blog de WhatsApp del 29 de junio de 2026.*
