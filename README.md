# Músicapp

Aplicación web para el ministerio de música: canciones, repertorio, calendario, escalas y respaldo de datos. Usa Firebase (Firestore) para guardar la información.

## Archivos

- `index.html`: página principal
- `login.js`: pantalla de inicio de sesión (usuario y contraseña están al inicio del archivo)
- `estilos.css`: estilos generales. Los colores, radios y sombras están como variables al inicio (`--azul`, `--oro`, `--fondo`...); cámbialos ahí para ajustar toda la app
- `base.js`: conexión a Firebase, funciones comunes y navegación
- `canciones.js`, `editor.js`, `formato.js`, `etiquetas.js`, `musica.js`: canciones y su editor
- `repertorio.js`, `calendario.js`, `escalas.js`, `respaldo.js`, `estado.js`: resto de secciones
- `hoja.js`: cómo se dibuja cada canción en la hoja (lo usan la vista previa y la ventana Compartir)
- `ver.js`: ventana Compartir de un repertorio (`#ver/ID`)
- `musica.js`: tonos y transposición (la usan el editor y la ventana Compartir)
- `equipos.js`: elegir una escala (equipo de un día de «Escalas») para un repertorio
- `firebase-config.js`: configuración del proyecto de Firebase
- `instalar.js`: bloque «Instalar app» / «Descargar para Android» en la pantalla de inicio de sesión

## Inicio de sesión

Usuario `admin`, contraseña `admin`. Para cambiarlos, edita `USUARIO` y `CLAVE` al inicio de `login.js`.

Es solo una pantalla de acceso: como el código es público, no protege los datos guardados en Firebase.

## Compartir un repertorio

En Repertorio, el botón de compartir (ícono) abre el menú de compartir del celular, o en la computadora abre la ventana en una pestaña nueva y copia el enlace. Ese enlace se abre **sin usuario ni contraseña** y es solo para ver.

En esa ventana cada persona puede mostrar u ocultar los acordes y tocar «Tono» en cada canción para transponerla. Esos cambios son solo de su pantalla: no se guardan, no cambian la canción y se pierden al recargar.

## Cómo ejecutarla

Los scripts son módulos de JavaScript, así que hay que abrirla desde un servidor (no con doble clic en `index.html`). Por ejemplo:

```
npx serve .
```

También funciona publicada en GitHub Pages o en Firebase Hosting.

## Publicación e instalación en el teléfono

La app ya es instalable como PWA (hay `manifest.json` y `sw.js`): en la pantalla de inicio de sesión aparece un botón «Instalar app» (en Android/Chrome/Edge) o las instrucciones para iOS. Además hay un botón «Descargar para Android», que entrega un `.apk` real: un wrapper (TWA) que abre esta misma web a pantalla completa, como una app nativa.

Ese `.apk` se genera y se publica solo, en GitHub Actions:

- `.github/workflows/firebase-hosting.yml` publica esta web en Firebase Hosting (`https://ministerio-musica-620d4.web.app`), a mano (Actions → Run workflow) o al subir a `main`. Necesita el secret `FIREBASE_SERVICE_ACCOUNT_MINISTERIO_MUSICA` (una cuenta de servicio de Firebase con permiso de Hosting).
- `.github/workflows/apk.yml` empaqueta esa web ya publicada en un `.apk` firmado (con [Bubblewrap](https://github.com/GoogleChrome/bubblewrap), vía `scripts/generar-proyecto-android.js`) y lo sube como «Release» de GitHub. Necesita los secrets `ANDROID_KEYSTORE_BASE64` y `ANDROID_KEYSTORE_PASSWORD` (la llave de firma; se generó una sola vez fuera de este repositorio y nunca se sube a git — sin ella no se pueden instalar actualizaciones del APK sin desinstalar la versión anterior).

El botón «Descargar para Android» apunta siempre a `.../releases/latest/download/musicapp.apk`, así que no hace falta tocar nada en la app cuando se genera una versión nueva del APK.
