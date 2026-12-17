# Baby Invites Boutique

Editor de invitaciones digitales para baby showers. Permite probar seis diseños, personalizar el evento y abrir una invitación desde un enlace compartido.

[Abrir demo](https://baby-invites-boutique.vercel.app) · [Vista móvil](docs/preview/mobile.jpg)

![Vista de Baby Invites Boutique](docs/preview/desktop.jpg)

## Probar una invitación

1. Elegí un diseño y pulsá **Ver demo**.
2. Completá los campos con datos de ejemplo y pulsá **Generar link de invitación**.
3. Abrí el enlace en otra pestaña. La página pública reconstruye la invitación y ofrece accesos a WhatsApp, mapas y calendario.

El enlace incluye los datos del evento codificados en la URL. Cualquier persona con acceso al enlace puede leerlos. Usá datos ficticios para las pruebas.

## Organización del código

| Módulo | Responsabilidad |
| --- | --- |
| [App.jsx](src/App.jsx) | Elige entre el editor y la página pública y coordina la navegación. |
| [Catálogo](src/data/invitationStyles.ts) | Define estilos, paletas y ejemplos. |
| [Personalizer.jsx](src/sections/Personalizer.jsx) | Conecta los campos de edición con la vista previa. |
| [invitation.js](src/lib/invitation.js) | Normaliza los datos y construye los enlaces. |
| [PublicInvitationPage.jsx](src/invitation/PublicInvitationPage.jsx) | Presenta la invitación o un aviso si el enlace está incompleto. |

**Tecnologías** · React, JavaScript, TypeScript para el catálogo, CSS y Vite.

## Desarrollo local

Con Node.js 24 y npm, ejecutá estos comandos desde la raíz del repositorio.

```sh
npm ci
npm run dev
```

## Verificación

Las [pruebas de enlaces](tests/invitation.test.js) cubren los seis estilos, caracteres Unicode, entradas inválidas y eventos que cruzan el fin de año. Para alojar la página pública, el servidor debe dirigir `/invitacion` a `index.html`, como hace [vercel.json](vercel.json).

```sh
npm run test
npm run build
npm run preview
```
