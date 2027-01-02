---
title: "Copilot en Excel no aparece: 7 causas y cómo activarlo en 2026"
description: "Si Copilot no aparece en Excel, casi siempre es la licencia, el canal de actualización o la privacidad. Revisa las 7 causas en orden."
pubDate: 2026-12-10
category: "Herramientas IA"
tags:
  - copilot
  - excel
  - microsoft 365
  - herramientas ia
  - solucion de problemas
heroImage: "/images/hero-copilot-excel.jpg"
draft: false
---

Abres Excel, buscas el botón de Copilot y no está. Ni en la cinta, ni en la esquina de la hoja, ni en el menú contextual. Si además ayer funcionaba, parece que algo se rompió y que hay que reinstalar Office.

Casi nunca es eso. En la mayoría de los casos el problema es de configuración: una licencia que no incluye Copilot en Excel, una licencia que no se ha refrescado en ese equipo, o una de las dos opciones de privacidad que Microsoft exige. Son comprobaciones de dos o tres minutos, en un orden concreto.

## Respuesta rápida: por qué no aparece Copilot en Excel

Copilot no aparece cuando falta una de estas cuatro cosas: la licencia que lo incluye en Excel, la sesión con la cuenta correcta, la compilación actualizada o la configuración de privacidad activada. La quinta, que solo afecta a cuentas de empresa, es el canal de actualización de Microsoft 365.

Microsoft lo resume en su [documentación oficial](https://support.microsoft.com/es-es/excel/copilot/frequently-asked-questions-about-copilot-in-excel): Copilot tiene requisitos de versión, licencia, red y configuración de privacidad. Si uno falla, el botón no se muestra aunque todo lo demás esté bien. No hay un mensaje de error que te diga cuál falla, así que la única forma práctica es comprobarlos en orden.

## Antes de nada: en 2026 el botón cambió de sitio

Microsoft consolidó la forma de abrir Copilot en Word, Excel y PowerPoint en un único punto de entrada: el **botón de acción dinámica**, anclado en la esquina del documento (por defecto, abajo a la derecha). Al pulsarlo se abre el agente en un panel de chat a la derecha, con las mismas funciones de antes.

La consecuencia práctica: si tenías Copilot ayer y hoy «desapareció», mira primero en la esquina inferior derecha y en la cinta. El botón se puede mover junto a la cinta, así que quizá no esté donde lo dejaste. Outlook mantiene sus propios botones.

El botón solo aparece en cuentas con acceso a Copilot. Si no lo ves en ninguna parte, no está escondido: probablemente estás ante la causa número dos de esta lista.

## Las 6 causas restantes, una por una

### Causa 1: tu licencia no incluye Copilot en Excel

Es la causa más frecuente y la que más confunde, porque la gente cree tener "Microsoft 365" y eso no siempre significa tener Copilot.

| Lo que tienes | ¿Copilot en Excel? |
|---|---|
| Microsoft 365 Personal o Familia con plan de créditos de IA | Sí, con la cuenta del titular |
| Microsoft 365 Premium | Sí |
| Suscripción comercial de Microsoft Copilot | Sí |
| Microsoft 365 u Office 365 de empresa con acceso a Copilot Chat | Copilot Chat sí; la edición en el libro depende del plan y del administrador |
| Microsoft 365 Basic, planes solo web o licencias permanentes de Office | No |

Un detalle que sorprende a muchas familias: **con un plan Familia, solo el titular de la suscripción usa Copilot en las aplicaciones de escritorio.** Los demás miembros pueden abrir Excel con normalidad, pero no verán Copilot. Si el equipo es de casa y la suscripción está a nombre de otra persona, ahí puede estar todo el problema.

Para comprobarlo, inicia sesión en el panel de tu cuenta de Microsoft 365 y revisa qué plan tienes activo. En cuentas de empresa o de centro educativo, la etiqueta aparece bajo tu nombre al pie de la página de inicio de Copilot y suele ser la información más fiable:

- **M365 Copilot (Premium):** tienes la licencia de complemento y acceso prioritario a Copilot en Excel.
- **M365 Copilot (Básico):** tienes acceso estándar a Copilot en Excel, sin la licencia de complemento.
- **Copilot Chat (Básico):** no tienes Copilot dentro de las aplicaciones.

Esa etiqueta manda más que el nombre del plan en la factura, porque la asignación de licencias la decide el administrador de cada organización.

![Tres comprobaciones de configuración que explican la mayoría de los casos: licencia, ajustes de la aplicación y privacidad de la cuenta.](/images/post-copilot-excel-licencia.jpg)

### Causa 2: estás con la cuenta equivocada

Excel puede estar abierto con una cuenta distinta de la que tiene la licencia: una cuenta personal en un equipo de trabajo, una cuenta antigua, o la cuenta de un familiar que quedó guardada. Ve a **Archivo → Cuenta** y mira el correo que aparece arriba. Si no es el correcto, cierra la sesión, entra con la que tiene la licencia y vuelve a abrir Excel.

Este paso se salta demasiadas veces y explica muchos «en mi otro equipo sí funciona».

### Causa 3: la licencia no se ha actualizado en este equipo

Cuando una licencia se asigna hoy, no siempre llega al escritorio el mismo día. El propio Microsoft recomienda refrescarla:

1. En cualquier aplicación de Microsoft 365, abre **Archivo → Cuenta**.
2. Selecciona **Actualizar licencia**.
3. Cierra y vuelve a abrir todas las aplicaciones de Microsoft 365 que tengas abiertas.

En Mac la ruta es equivalente: abre el menú de la aplicación, entra en **Acerca de** o en la sección de cuenta y busca la opción de actualizar licencia. Sin reiniciar las aplicaciones, el cambio no se aplica.

### Causa 4: el canal de actualización (solo cuentas de empresa)

Si trabajas en una organización, puede que tu equipo esté en el **Canal semianual empresarial** de Microsoft 365. En ese canal, las funciones de Copilot no están disponibles en las aplicaciones, aunque la licencia esté asignada. Para comprobarlo:

1. Abre Excel y ve a **Archivo → Cuenta**.
2. Mira la sección **Información del producto**.
3. Si aparece el canal semianual, tu organización lo está usando.

La solución es pasar al **Canal actual** o al **Canal mensual empresarial**, y eso lo decide el área de sistemas, no tú. Mientras tanto, las versiones web de Excel funcionan sin cambiar de canal, así que puedes seguir trabajando desde el navegador.

### Causa 5: la configuración de privacidad lo oculta

Hay dos ajustes de privacidad que pueden ocultar Copilot por completo. En Windows están en **Archivo → Cuenta → Privacidad de la cuenta → Administrar configuración**, y en Mac en **Excel → Preferencias → Privacidad → Administrar experiencias conectadas**. Deben estar activados los dos:

- **Experiencias que analizan su contenido** (que permiten que las funciones inteligentes trabajen con tus datos).
- **Todas las experiencias conectadas** (los servicios en la nube necesarios).

Si tu cuenta la administra una empresa, es posible que estos interruptores aparezcan en gris: en ese caso los controla el administrador de TI y no hay nada que puedas cambiar por tu cuenta.

### Causa 6: la casilla "Habilitar Copilot" está desmarcada

Esta opción existe solo en cuentas personales de Microsoft y es la causa que más veces se pasa por alto, porque al desmarcarla el botón desaparece sin avisar. La ruta en Windows es **Archivo → Opciones → Copilot → Habilitar Copilot**, y después cerrar y reiniciar Excel. En Mac: **Excel → Preferencias → Herramientas de creación y corrección → Copilot**.

Tres detalles importantes:

- La casilla es **por aplicación y por equipo**. Si está desmarcada en Word, no afecta a Excel; si está desmarcada en un equipo, afecta a todos los que usen ese equipo.
- Solo aparece en **Excel 2501 o posterior en Windows** y **16.93.2 o posterior en Mac**. Si no la encuentras, actualiza la aplicación.
- No está disponible en las versiones web, iOS ni Android, y no se muestra cuando inicias sesión con una cuenta de trabajo o de centro educativo.

### Y si el problema es solo en Excel para la web

En el navegador, el problema suele ser la validación de la licencia. Actualiza la página y, si sigue igual, revisa las cookies de terceros: si están bloqueadas, Copilot no puede validar tu licencia. Permítelas para el dominio de Microsoft 365, cierra sesión, vuelve a entrar y recarga. Si en la aplicación de escritorio sí funciona y en la web no, este es el paso que corresponde.

## Checklist: los 7 pasos en orden

| # | Qué comprobar | Dónde | Tiempo |
|---|---|---|---|
| 1 | El botón nuevo en la esquina inferior derecha y la cinta | Dentro de Excel | 30 s |
| 2 | La licencia incluye Copilot | Panel de cuenta de Microsoft 365 | 2 min |
| 3 | La cuenta abierta es la correcta | Archivo → Cuenta | 1 min |
| 4 | Licencia actualizada y aplicaciones reiniciadas | Archivo → Cuenta → Actualizar licencia | 3 min |
| 5 | Canal actual o mensual (solo empresa) | Archivo → Cuenta → Información del producto | 1 min |
| 6 | Las dos opciones de privacidad activadas | Archivo → Cuenta → Privacidad de la cuenta | 2 min |
| 7 | Casilla Habilitar Copilot marcada (cuenta personal) | Archivo → Opciones → Copilot | 1 min |

Si después del paso 7 sigue sin aparecer, el problema casi siempre está en el paso 2 o en el 5: la licencia no lo incluye o el administrador no lo ha habilitado. Ahí no hay truco que valga; toca preguntar.

## Si tu plan no incluye Copilot: alternativas reales

Antes de pagar un plan nuevo solo por Copilot, conviene saber qué puedes hacer sin él. Las opciones cambian con frecuencia: confirma en las páginas oficiales antes de contratar.

| Opción | Qué sí puedes hacer | Qué no hace |
|---|---|---|
| Copilot Chat en la web con una cuenta Microsoft | Conversar, resumir y analizar archivos que subes | No edita el libro que tienes abierto |
| Copilot Chat dentro de las aplicaciones (licencia básica de empresa) | Preguntar, resumir y redactar con contexto de la organización | No hace cambios directos en la hoja |
| ChatGPT o Claude con el archivo subido | Analizar una copia, explicar fórmulas, proponer cálculos | No toca el original y el archivo sale de tu equipo |
| Complemento de ChatGPT para Excel | Trabajar dentro del libro desde un panel lateral | Requiere plan y que el administrador lo permita |
| Gemini en Hojas de cálculo de Google | Lo mismo, si tu trabajo vive en Google | No sirve sobre un archivo de Excel en escritorio |

Si te interesa esa última fila, la guía de [Gemini en Google Sheets](/posts/gemini-en-google-sheets/) explica qué planes lo incluyen, cómo usar la función AI en las celdas y qué límites tiene frente a las fórmulas normales.

Dos cautelas que valen más que la comparación: si el archivo tiene datos de clientes, nóminas o información confidencial, no lo subas a un chat externo sin permiso de tu organización; y si tu tarea es pegar una tabla generada por un chat, hazlo con el método correcto para no romper el formato, como se explica en [cómo pegar una tabla de ChatGPT en Excel](/posts/como-pegar-una-tabla-de-chatgpt-en-excel/). Si tu duda real es qué herramienta elegir, la comparación de [Claude o ChatGPT para trabajo de oficina](/posts/claude-o-chatgpt-para-trabajo-de-oficina/) plantea una prueba de 30 minutos con tus propios archivos.

## Cómo comprobar que Copilot funciona antes de confiar en él

Que el botón aparezca no significa que vayas a usar bien Copilot. Antes de meterlo en tu trabajo semanal, haz tres pruebas sobre una **copia** del archivo:

1. **Una fórmula heredada.** Pídele que explique una fórmula que ya existe en tu hoja y comprueba si nombra los rangos correctos.
2. **Una fórmula nueva.** Pídele una fórmula concreta y revisa el separador de argumentos: si copias una que usa comas donde tu Excel espera punto y coma, dará error. Las diferencias están explicadas en [coma o punto y coma en Excel](/posts/punto-y-coma-o-coma-en-excel/).
3. **Un resumen con cifras.** Pídele un total por categoría y compruébalo con una suma manual de diez filas.

Hay una condición técnica que frena a mucha gente sin que lo sepa: **la edición de Copilot en Excel solo funciona cuando las opciones de cálculo están en Automático.** Si tu libro está en manual, Copilot puede planear y conversar, pero no editar.

![Antes de delegar un libro a Copilot, guarda una copia y verifica los números con un método distinto al suyo.](/images/post-copilot-excel-verificar.jpg)

Y tres límites que conviene aceptar desde el principio:

- **Puede equivocarse con seguridad.** Microsoft lo reconoce: Copilot puede interpretar mal la información o dar resultados inexactos. No lo uses para decisiones sensibles de finanzas, derecho o salud.
- **Los cambios quedan guardados y los ve quien tenga acceso al archivo**, incluidas las personas en coautoría.
- **Funciona mejor con tablas ordenadas.** Encabezados en una fila, un registro por fila y sin celdas combinadas. Eso no lo arregla ninguna IA.

## Cuándo no vale la pena activarlo

Hay tres situaciones en las que insistir con Copilot en Excel es tiempo perdido:

- **Tu tarea es una plantilla fija.** Si el informe es siempre el mismo con cuatro datos que cambian, una tabla dinámica o una plantilla guardada resuelve más rápido y sin revisar nada.
- **El dato tiene que ser exacto por obligación.** Nómina, impuestos, facturación con requisitos legales: la IA puede ayudar a redactar el contexto, no a calcular lo que se presenta.
- **Trabajas con datos que no puedes sacar del equipo.** Si tu empresa prohíbe el procesamiento en la nube, la discusión sobre el botón es secundaria.

## Preguntas frecuentes

**¿Copilot en Excel es gratis?**
No hay una versión gratuita de Copilot dentro de Excel. Lo que sí existe es Copilot Chat en la web con una cuenta Microsoft, que sirve para conversar y analizar archivos, pero no edita el libro abierto. Los planes y sus límites cambian: compruébalos en la página oficial de Microsoft antes de decidir.

**¿Por qué desapareció el botón si ayer funcionaba?**
Lo más probable es que no desapareciera, sino que se moviera: en 2026 Microsoft unificó los puntos de entrada en el botón de acción dinámica de la esquina inferior derecha. Si tampoco está ahí, revisa la actualización de licencia y la configuración de privacidad.

**¿Funciona en Mac, iPad y celular?**
Copilot en Excel está en Windows, Mac, web, iPad, iPhone y Android, pero no con las mismas funciones: editar, planear y chatear están en Windows, Mac y web; en iPad hay chat y plan, y en iPhone y Android, solo chat.

**¿Puedo usar Copilot con la suscripción de un familiar?**
En los planes Personal y Familia, solo el titular de la suscripción puede usar Copilot en las aplicaciones de escritorio. Los demás miembros pueden abrir Excel, pero no verán Copilot.

**¿Copilot puede cambiar mi hoja sin pedirme permiso?**
Depende del modo. En el modo de edición, Copilot hace los cambios directamente en el libro; en el modo de plan, propone un plan antes de tocar nada; en el de chat, responde sin modificar. Para un libro importante, empieza por el modo de plan y trabaja siempre sobre una copia.

Si Copilot no está en tu plan y no piensas cambiarlo, no pierdes nada: el trabajo de oficina se resuelve con un chat externo bien usado y una verificación cuidadosa de los números. Elige la herramienta con una prueba corta, no con una lista de funciones: en [mejor IA para Excel](/posts/mejor-ia-para-excel/) hay siete pruebas que puedes correr sobre una copia de tu propio libro antes de pagar otra licencia.

Si el botón ya aparece y quieres sacarle partido, [Copilot en Excel](/posts/copilot-en-excel/) explica los tres modos, qué planes lo incluyen, los modelos GPT y Claude y las páginas oficiales que se contradicen.

Si el problema es en Word, los requisitos de licencia son casi los mismos, pero lo que Copilot hace con el documento y algunas rutas de activación cambian: lo tienes en [Copilot en Word no aparece](/posts/copilot-en-word-no-aparece/). Y si no tienes Copilot pero ya pagas ChatGPT, el complemento oficial de OpenAI también funciona dentro de Excel: cómo instalarlo y qué límites tiene está en [ChatGPT en Excel](/posts/chatgpt-en-excel/). Y si te interesa el de Anthropic, [Claude en Excel](/posts/claude-en-excel/) cubre su instalación, sus planes y sus límites.

---

*Requisitos, rutas de menú y nombres de licencia verificados en la documentación oficial de Microsoft en diciembre de 2026. Los planes, las etiquetas de licencia y la disponibilidad por región cambian con frecuencia: confirma en las páginas de Microsoft antes de contratar o de pedir un cambio a tu administrador.*
