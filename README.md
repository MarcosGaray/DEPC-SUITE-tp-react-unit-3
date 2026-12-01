# EdgeChat

Aplicación de mensajería inspirada en WhatsApp Web, desarrollada con React y Vite.

## Enlaces

- Repositorio: https://github.com/MarcosGaray/DEPC-SUITE-tp-react-unit-3
- Aplicación publicada: https://depc-suite-tp-react-unit-3.vercel.app

## Desafío

EdgeChat permite recorrer una lista de chats, abrir una conversación, leer los mensajes y responder. También incluye un directorio de contactos con búsqueda y filtros, un formulario para agregar contactos y un tema claro/oscuro. La aplicación está pensada para funcionar de 320px a 2000px de ancho.

## Funcionalidades

- Bandeja con los chats ordenados por último mensaje, fotos de perfil y aviso con la cantidad de mensajes nuevos.
- Búsqueda de chats y filtro de no leídos dentro de la barra lateral.
- Conversación con separadores de fecha, burbujas de mensajes enviados y recibidos, hora y estado del mensaje.
- Al abrir una conversación, los mensajes pendientes se marcan como leídos.
- Formulario controlado para enviar mensajes: **Enter envía** y **Shift + Enter** agrega un salto de línea.
- Página de contactos con búsqueda por nombre y filtro de no leídos guardados en la URL (`?q=laura&filter=no-leidos`).
- Ventana modal para agregar contactos con nombre y teléfono obligatorios; el teléfono acepta solo números de 6 a 11 caracteres.
- Página de ayuda con preguntas frecuentes.
- Tema claro y tema oscuro.
- Estados de carga, estados vacíos y aviso de chat inexistente.

## Librerías

- `react` y `react-dom` — componentes y render.
- `react-router` — rutas, parámetros de URL y navegación.
- `vite` — entorno de desarrollo y build.
- Sin librerías de estilos, sin frameworks de UI y sin dependencias extra.

## Estructura

```text
src/
├── App.jsx
├── main.jsx
├── index.css
├── App.css
├── assets/
│   └── avatars/
├── Components/
│   ├── ChatHeader/
│   ├── ChatWelcome/
│   ├── ContactAvatar/
│   ├── ContactFormModal/
│   ├── ContactItem/
│   ├── ContactList/
│   ├── ContactSidebar/
│   ├── Message/
│   ├── MessageList/
│   ├── NewContactButton/
│   ├── NewMessageForm/
│   └── ThemeToggle/
├── Screens/
│   ├── HomeScreen/
│   ├── ContactScreen/
│   ├── ContactDetailScreen/
│   └── SupportScreen/
├── Context/
│   ├── ContactContext.jsx
│   ├── ContactDetailContext.jsx
│   └── ThemeContext.jsx
├── services/
│   └── contactServices.js
├── data/
│   └── contactData.js
└── utils/
    ├── filterContacts.js
    ├── formatDate.js
    ├── formatPhone.js
    ├── getInitials.js
    └── getUnreadCount.js
```

## Cómo ejecutarlo

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Deploy

La aplicación está publicada en Vercel: https://depc-suite-tp-react-unit-3.vercel.app

El archivo `vercel.json` redirige todas las rutas a `index.html` para que funcione la navegación del router.

## Dificultades presentadas

- Adaptar una aplicación de dos paneles a celular sin usar CSS Grid ni `flex-wrap`: se resolvió con flexbox, media queries y variantes de layout para la bandeja y la conversación.
- Mantener el contraste de los textos en los dos temas, especialmente en las burbujas de mensajes y en los encabezados.
- Conservar el estado de los contactos y de la conversación en contextos separados sin duplicar datos.
- Representar la búsqueda y el filtro en la URL para que se pueda compartir o recargar el estado de la página de contactos.
- Marcar como leída una conversación al abrirla sin generar actualizaciones repetidas del contexto.

## Créditos de las imágenes

Las fotos de perfil son imágenes de prueba con fines educativos: el retrato de Laura proviene de Random User Generator y los avatares de los personajes de Star Wars se obtuvieron de Wookieepedia.
