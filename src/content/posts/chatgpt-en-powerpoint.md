---
title: "ChatGPT en PowerPoint: complemento oficial, planes y límites (2026)"
description: "ChatGPT en PowerPoint funciona con el complemento oficial que comparte con Word y Excel: cómo instalarlo, qué incluye cada plan y qué revisar (2026)."
pubDate: 2026-12-21
category: "Herramientas IA"
tags:
  - chatgpt
  - powerpoint
  - complemento
  - ia
  - presentaciones
heroImage: "/images/hero-chatgpt-powerpoint.jpg"
draft: false
---

Abres PowerPoint, tienes una cuenta de ChatGPT y buscas el botón dentro de las diapositivas. La respuesta corta: ChatGPT funciona en PowerPoint mediante un complemento oficial de OpenAI que se instala desde Microsoft Marketplace; no viene con Office y no es lo mismo que Copilot.

El 19 de diciembre de 2026 OpenAI actualizó la ayuda de ChatGPT para PowerPoint: la versión nueva del complemento se está implementando de forma gradual y, cuando te llegue, los chats nuevos que inicies en PowerPoint aparecerán en tu historial de ChatGPT. Muchas guías en español publicadas entre agosto y noviembre siguen contando lo contrario. Esta guía recoge cómo instalarlo, qué planes lo incluyen, qué límites tiene y cómo revisar una presentación antes de enviarla.

*Última verificación: diciembre de 2026. Los planes, los menús y el reparto de funciones cambian con frecuencia; si algo no aparece como dice esta guía, contrasta con la ayuda oficial antes de asumir que está roto.*

## Respuesta rápida: ¿qué es ChatGPT en PowerPoint y cómo se usa?

ChatGPT para PowerPoint es un complemento oficial de OpenAI que abre ChatGPT en una barra lateral dentro de Microsoft PowerPoint. Sirve para crear un borrador de presentación a partir de notas, documentos u hojas de cálculo, añadir o revisar diapositivas de una presentación existente y preguntar por el hilo conductor y la estructura.

Es el mismo complemento de Microsoft que se usa en Word y en Excel: se instala una vez y después se abre desde la cinta de opciones de cada app. Antes de instalar conviene separar cuatro cosas que se llaman parecido:

<table>
  <thead>
    <tr><th>Herramienta</th><th>Quién la hace</th><th>Dónde vive</th><th>Qué necesitas</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>ChatGPT para PowerPoint</strong></td><td>OpenAI</td><td>Complemento en PowerPoint (versión actualizada)</td><td>Cuenta de ChatGPT; disponible desde Gratis, con los límites de tu plan</td></tr>
    <tr><td><strong>ChatGPT Classic</strong></td><td>OpenAI</td><td>La versión anterior del mismo complemento</td><td>Funciona igual, pero sin memoria, historial compartido ni plugins; los chats se guardan en el dispositivo</td></tr>
    <tr><td><strong>Crear presentaciones en ChatGPT</strong></td><td>OpenAI</td><td>Dentro de ChatGPT, con la experiencia de presentaciones o <code>@Presentaciones</code> en la app de escritorio</td><td>Según la página del producto, planes Pro, Business y Enterprise; genera diapositivas y exporta a PowerPoint o Presentaciones de Google, pero no edita el archivo abierto en PowerPoint</td></tr>
    <tr><td><strong>Copilot en PowerPoint</strong></td><td>Microsoft</td><td>Integrado en PowerPoint</td><td>Licencia o plan de Microsoft 365 con Copilot</td></tr>
  </tbody>
</table>

## ¿Cuánto cuesta y qué planes lo incluyen?

Está incluido en todos los planes de ChatGPT, también en Gratis, aunque en Gratis y Go el uso es limitado. No hace falta una suscripción aparte de Microsoft: solo una versión de PowerPoint que admita complementos y permiso para instalarlos.

La ayuda enumera Gratis, Go, Plus, Pro, Business, Enterprise, ChatGPT Edu y K-12; la página del producto en español añade Docentes. En cuentas personales, el complemento consume los límites de tu plan. La ayuda aclara que estas tareas usan las mismas tarifas por token que ChatGPT para Excel y Sheets y la misma cuota que ChatGPT y Codex en Pro, en las licencias Standard y Premium de Business de autoservicio que cumplan los requisitos y en cuentas Plus con uso compartido. En Business, al agotar el límite incluido se pueden usar créditos del área de trabajo si lo permiten el límite de gasto y el saldo; en Enterprise y Edu rigen las condiciones del área de trabajo.

El consumo depende del tamaño y la complejidad de la tarea: las presentaciones más extensas, las ediciones en varios pasos y las solicitudes basadas en material de referencia usan más cuota. No repito importes porque cambian por país y temporada; están en la página de planes y en las tarifas de créditos de OpenAI.

<table>
  <thead>
    <tr><th>Plan</th><th>Qué esperar con el complemento</th><th>Lo que conviene revisar</th></tr>
  </thead>
  <tbody>
    <tr><td>Gratis y Go</td><td>Acceso con uso limitado de tu plan</td><td>Deja las presentaciones largas para cuando no tengas una entrega encima</td></tr>
    <tr><td>Plus y Pro</td><td>Acceso según los límites del plan; consume la cuota compartida con ChatGPT y Codex</td><td>Las ediciones de varias diapositivas y las fuentes largas gastan más cuota</td></tr>
    <tr><td>Business (autoservicio)</td><td>Cuota o créditos del área de trabajo; el propietario puede revisar la actualización de Office</td><td>El administrador de Microsoft 365 también debe permitir el complemento</td></tr>
    <tr><td>Enterprise, Edu y K–12</td><td>Según las condiciones y los créditos del área de trabajo</td><td>En áreas gestionadas, el administrador controla el acceso</td></tr>
  </tbody>
</table>

## ¿Cómo se instala ChatGPT en PowerPoint en tres pasos?

La ayuda oficial marca este camino:

1. Abre Microsoft PowerPoint y ve a **Inicio → Complementos** (o instálalo desde Microsoft Marketplace).
2. Busca ChatGPT, añádelo y después ábrelo desde la cinta de opciones.
3. Inicia sesión con la cuenta de ChatGPT que tenga acceso. Si usas el área de trabajo de una organización, selecciónala; abre o crea una presentación y escribe tu solicitud en la barra lateral.

Si tu organización no puede acceder a Microsoft Store, un administrador de Microsoft 365 puede desplegar el complemento internamente con el archivo de manifiesto XML: en el centro de administración de Microsoft 365 entra en **Aplicaciones integradas → Implementar complemento → Cargar aplicaciones personalizadas**, sube el manifiesto y asígnalo a los usuarios o grupos correspondientes. Si la organización usa Control de acceso basado en roles (RBAC), puede que un administrador tenga que habilitar el complemento.

En cuentas de trabajo o escuela hay dos permisos que se suman: el administrador del área de trabajo de ChatGPT puede activar ChatGPT para PowerPoint en la configuración del área de trabajo, y el administrador de Microsoft 365 también debe permitir el complemento. Si no lo ves, lo más común es uno de esos dos permisos.

![Ilustración de la instalación del complemento: una barra de herramientas de presentación con una pieza de rompecabezas índigo que encaja en una ranura, sobre una diapositiva en blanco.](/images/post-chatgpt-powerpoint-instalar.jpg)

## ¿Qué puede hacer dentro de tu presentación?

La ayuda describe cinco usos: crear actualizaciones para el consejo, revisiones de negocio y presentaciones estratégicas a partir de notas, documentos u hojas de cálculo; añadir o revisar diapositivas de una presentación existente; ajustar la presentación para un público ejecutivo, de clientes o interno; convertir contenido largo en una estructura más clara; y revisar el hilo conductor, los huecos y las preguntas probables del público.

La documentación fija tres reglas: di qué quieres cambiar, qué quieres conservar y dónde debe hacerse la edición; para cambios amplios, pide primero un plan; y aporta material de referencia cuando quieras que cree o revise a partir de información existente.

<table>
  <thead>
    <tr><th>Tarea</th><th>Cómo pedírselo</th><th>Qué revisar después</th></tr>
  </thead>
  <tbody>
    <tr><td>Empezar desde notas</td><td>«Convierte estas notas y KPI en una actualización de 10 diapositivas para el consejo, con un resumen ejecutivo, una diapositiva de riesgos y próximos pasos claros»</td><td>Que no invente cifras, nombres ni compromisos que no están en las notas</td></tr>
    <tr><td>Añadir una diapositiva</td><td>«Añade una diapositiva sobre riesgos después del resumen del mercado. Respeta el estilo de esta presentación y no cambies las diapositivas adyacentes»</td><td>Qué diapositivas cambió y si alteró las vecinas</td></tr>
    <tr><td>Adaptar a otro público</td><td>«Haz esta presentación más concisa y adáptala a un público directivo»</td><td>Que conserve cifras y conclusiones, y que no cambie el sentido</td></tr>
    <tr><td>Revisar la historia</td><td>«¿Cuál es el hilo conductor de esta presentación?»</td><td>Que las lagunas que señala sean reales: contrástalas con las diapositivas</td></tr>
    <tr><td>Convertir un documento</td><td>«Convierte este memorando en 5 diapositivas»</td><td>Que cada diapositiva tenga una idea y que no se pierdan matices</td></tr>
  </tbody>
</table>

En la barra lateral puedes hacer clic en **+** para ver las Skills y aplicaciones disponibles, o invocar una Skill con **@** en tu prompt. Las aplicaciones conectadas solo aparecen si tu plan, la configuración del área de trabajo, los permisos de usuario y el acceso a las fuentes de datos las habilitan.

### El prompt que funciona mejor: qué cambiar, qué conservar y dónde

Los prompts que fallan suelen decir solo «mejóralo». Si indicas la tarea, lo que debe quedar igual y dónde editar, es menos probable que toque lo que no debía:

```
Tarea: añade una diapositiva sobre riesgos después del resumen del mercado y ajusta las diapositivas 5 a 8 para un público directivo.
Contexto: es una revisión trimestral para el comité; la plantilla y el estilo de la presentación deben quedar igual.
Qué conservar: cifras, fechas, nombres de clientes y todo el contenido que no menciono aquí.
Antes de editar: indica qué diapositivas cambiarías y por qué, y espera mi confirmación.
Entregable: aplica el cambio solo en esa sección y enumera las diapositivas modificadas.
```

## Lo nuevo de diciembre de 2026: complemento actualizado y ChatGPT Classic

La ayuda oficial, actualizada el 19 de diciembre de 2026, describe una versión nueva del complemento que «se está implementando de forma gradual»: los chats nuevos que inicies en PowerPoint aparecen en tu historial de ChatGPT y puedes empezar una conversación en ChatGPT y continuarla en PowerPoint con la misma cuenta y área de trabajo.

Eso no coincide con varias guías en español publicadas entre agosto y noviembre, que todavía lo describen como «beta» o dicen que los chats están separados del historial. Esa descripción corresponde a ChatGPT Classic, la versión anterior. El complemento salió de la fase beta el 6 de julio de 2026, según las notas de la versión.

<table>
  <thead>
    <tr><th>Aspecto</th><th>Complemento actualizado</th><th>ChatGPT Classic (versión anterior)</th></tr>
  </thead>
  <tbody>
    <tr><td>Historial de chats</td><td>Los chats nuevos aparecen en tu historial de ChatGPT</td><td>Se guardan en tu dispositivo, separados del historial de ChatGPT</td></tr>
    <tr><td>Continuar en ChatGPT</td><td>Puedes empezar en ChatGPT y seguir en PowerPoint con la misma cuenta y área de trabajo</td><td>Se abre en PowerPoint en el mismo dispositivo donde se inició el chat</td></tr>
    <tr><td>Memoria</td><td>Disponible en conversaciones nuevas, por ejemplo tu estilo preferido</td><td>No se transfiere</td></tr>
    <tr><td>Skills, plantillas y plugins</td><td>Compatible, según plan, área de trabajo y avance del despliegue</td><td>No los admite</td></tr>
    <tr><td>Cómo saber cuál tienes</td><td>Inicia un chat nuevo en PowerPoint y búscalo en el historial de ChatGPT</td><td>Si no aparece en el historial, sigues en el clásico</td></tr>
  </tbody>
</table>

Si administras un área de trabajo de ChatGPT Business o Enterprise, el propietario puede entrar en **Consola de administración → Permisos**, elegir **Revisar la actualización de Office** si aparece y confirmar con **Actualizar ahora**. La actualización pasa de forma permanente toda el área de trabajo a la nueva experiencia de Excel, PowerPoint y Word, no cambia quién puede usar cada complemento y respeta el modelo predeterminado y el esfuerzo de pensamiento del área de trabajo. Los administradores con acceso a los registros de auditoría pueden revisar la actividad en las tres apps.

La ayuda aclaró el 21 de diciembre de 2026 otra diferencia: en Excel se puede actualizar directamente un libro abierto con Codex en la app de escritorio y el complemento de Excel, pero ese flujo no es compatible con PowerPoint. Para trabajar dentro de una presentación abierta, el camino es el complemento.

![Ilustración del historial compartido: tres diapositivas en blanco conectadas por un camino índigo con un panel de chat, una nube, una ficha de verificación y una lupa.](/images/post-chatgpt-powerpoint-historial.jpg)

## ¿Qué no puede hacer todavía?

La ayuda y la página del producto enumeran varias limitaciones que conviene leer antes de organizar un flujo de trabajo alrededor del complemento:

<table>
  <thead>
    <tr><th>Limitación</th><th>Estado</th><th>Qué significa en la práctica</th></tr>
  </thead>
  <tbody>
    <tr><td>Fidelidad a la plantilla</td><td>Diseñado para respetar la plantilla existente, pero las diapositivas generadas o editadas no siempre encajarán del todo</td><td>Revisa estilos, fuentes y patrones después de aplicar los cambios</td></tr>
    <tr><td>Edición avanzada</td><td>Gráficos, formas, formato y gestión de diapositivas pueden tener limitaciones o estar en desarrollo</td><td>Los ajustes finos suelen necesitar corrección manual</td></tr>
    <tr><td>Precisión</td><td>Puede cometer errores, incluso al editar o eliminar contenido de la presentación</td><td>Verifica afirmaciones, cifras, citas y cambios; duplica el archivo antes de cambios grandes</td></tr>
    <tr><td>Codex sobre el archivo abierto</td><td>No compatible con PowerPoint</td><td>No cuentes con controlar la presentación abierta desde la app de escritorio</td></tr>
    <tr><td>Skills y plugins en Classic</td><td>No disponibles en la versión anterior</td><td>Tus habilidades y plantillas de ChatGPT no pasan al clásico</td></tr>
    <tr><td>Acceso en organizaciones</td><td>Puede estar restringido</td><td>El administrador de Microsoft 365 debe permitir el complemento y el área de trabajo tenerlo activado</td></tr>
  </tbody>
</table>

## ¿Es seguro? Qué pasa con los datos de tu presentación

ChatGPT para PowerPoint se ejecuta dentro de Microsoft PowerPoint: tu uso de PowerPoint se rige por tus acuerdos con Microsoft y el tratamiento de datos sigue tu plan de ChatGPT, la configuración del área de trabajo y las condiciones de Microsoft para el complemento. La ayuda advierte de que, según las Condiciones del servicio del Marketplace de complementos de Microsoft, Microsoft podría leer el contenido de tus archivos de PowerPoint. Para responder, ChatGPT procesa tu prompt, el contenido de la presentación que pones a su disposición, los adjuntos y el contexto conectado pertinente.

De forma predeterminada, los datos que compartes con ChatGPT no se usan para mejorar los modelos en ChatGPT Business, Enterprise, Edu y Teachers. En cuentas personales, revisa los controles de datos de tu cuenta.

Si la presentación tiene datos de clientes, cifras internas o información de personas, trabaja sobre una copia, quita nombres y correos antes de la primera prueba y no pegues lo que no harías salir de tu empresa. La propia ayuda avisa de que ChatGPT puede equivocarse al crear o editar diapositivas.

## Lista de control antes de confiar en una presentación editada

- Duplica el archivo o guarda una versión anterior antes de la primera edición.
- Empieza por una copia de prueba, no por la presentación que vas a usar mañana.
- Indica qué cambiar, qué conservar y dónde; para cambios amplios pide primero un plan.
- Verifica cifras, fechas, nombres y citas contra la fuente original.
- Revisa diapositiva por diapositiva: estilos, fuentes, gráficos, formas y orden.
- Comprueba que no haya diapositivas vecinas modificadas ni contenido eliminado.
- Pide a ChatGPT que enumere las diapositivas que tocó y contrástalo con el archivo.

## ¿Cuándo no vale la pena?

Si la presentación es una plantilla corporativa con fuentes y máster estrictos, corregir a mano el formato puede salir más rápido que revisar lo que hizo el complemento. Tampoco conviene para presentaciones legales o financieras donde cada cambio tiene que quedar trazado, salvo que guardes una copia y compares. En equipos con PowerPoint sin soporte de complementos o sin permiso de instalación, el camino realista es pedir el borrador en ChatGPT y pegar las diapositivas. Y si la tarea es un ajuste mecánico, como cambiar una fecha en la portada, el complemento añade un paso que puede variar.

## Preguntas frecuentes

**¿ChatGPT en PowerPoint es gratis?**
Sí, con matices. La ayuda dice que está disponible en Gratis, Go, Plus, Pro, Business, Enterprise, ChatGPT Edu y K-12, y la página del producto añade Docentes. En Gratis y Go el uso es limitado; el consumo descuenta de la cuota de tu plan y, si hay cuota compartida, también de la de ChatGPT y Codex.

**¿Es lo mismo que Copilot en PowerPoint?**
No. ChatGPT para PowerPoint es un complemento de OpenAI que se instala desde Microsoft Marketplace y usa tu cuenta de ChatGPT. Copilot es el asistente de Microsoft, integrado en PowerPoint y ligado a una licencia o plan de Microsoft 365.

**¿Necesito un complemento distinto para Word, Excel y PowerPoint?**
No. Un mismo complemento de Microsoft funciona en Excel, PowerPoint y Word; se instala una vez y se abre desde la cinta de cada app.

**¿Mis conversaciones de ChatGPT aparecen en PowerPoint?**
Con el complemento actualizado, sí: puedes abrir en PowerPoint una conversación que empezaste en ChatGPT con la misma cuenta y área de trabajo, y los chats nuevos aparecen en tu historial de ChatGPT. Con Classic, los chats se guardan en tu dispositivo, separados del historial.

**¿Cómo sé si tengo la versión actualizada?**
Inicia un chat nuevo en PowerPoint y búscalo en el historial de ChatGPT. Si aparece, tienes la versión actualizada; si no, sigues en el clásico, sin memoria, historial compartido ni plugins.

**¿Puede cambiar la plantilla o editar gráficos?**
La ayuda dice que está diseñado para respetar las plantillas existentes siempre que sea posible, pero las diapositivas generadas o editadas no siempre encajarán del todo. La edición avanzada de gráficos, formas, formato y diapositivas puede tener limitaciones o seguir en desarrollo.

**¿Qué material de referencia puedo adjuntar?**
Presentaciones, hojas de cálculo, documentos, imágenes y archivos de texto compatibles con ChatGPT, sujetos a los límites de tamaño de archivo y de adjuntos de tu plan.

**¿Por qué no aparece ChatGPT en PowerPoint?**
Lo más común es un permiso de la organización: el administrador de Microsoft 365 debe permitir el complemento y el área de trabajo de ChatGPT tenerlo activado. Si es una cuenta personal, comprueba que lo instalaste desde Microsoft Marketplace o desde Inicio → Complementos y que lo abres desde la cinta de opciones.

Si ya tienes ChatGPT dentro de PowerPoint y también trabajas con documentos y hojas, [ChatGPT en Word](/posts/chatgpt-en-word/) y [ChatGPT en Excel](/posts/chatgpt-en-excel/) explican el mismo complemento en cada app, con sus límites y, en Excel, el flujo con Codex. Si las diapositivas parten de las notas de una reunión, [acta de reunión con IA](/posts/acta-de-reunion-con-ia/) enseña a convertir el audio en acuerdos y tareas. Y si la presentación tiene que estar en otro idioma, [traducir un documento con IA](/posts/traducir-documento-con-ia/) repasa cómo hacerlo sin romper el formato ni las cifras. Si tu oficina usa Google Slides, [Gemini en Google Slides](/posts/gemini-en-google-slides/) explica cómo crear y editar presentaciones completas con IA, sus planes y límites. Para el complemento de Anthropic dentro de PowerPoint, [Claude en PowerPoint](/posts/claude-en-powerpoint/) repasa instalación, versiones y las diapositivas en paralelo (16 de diciembre de 2026).

*Última verificación: diciembre de 2026.*
