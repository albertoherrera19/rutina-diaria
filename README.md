# Rutina diaria

Una app web sencilla para llevar tu día: hábitos por mañana, tarde y noche, comidas, agua y sueño. Funciona en el celular (se puede instalar como app) y también sin internet. Tus datos se guardan en tu propio dispositivo y, si quieres, se copian a un Google Sheets privado tuyo.

En este repositorio **no hay datos personales, ni claves, ni la URL de tu Apps Script**. Eso lo escribes tú una sola vez dentro de la app (Ajustes).

## Abrirla en tu computadora

Los módulos de JavaScript necesitan un servidor local (no basta con hacer doble clic en `index.html`). Desde la carpeta del proyecto, elige una opción:

- Con Python: `python -m http.server 8000`
- Con Node: `npx serve .`

Luego abre `http://localhost:8000` en el navegador.

## Publicarla en GitHub Pages

1. Crea un repositorio en GitHub y sube todos los archivos de esta carpeta.
2. Entra a **Settings > Pages**.
3. En **Source** elige **Deploy from a branch**, la rama `main` y la carpeta `/ (root)`. Guarda.
4. Espera un minuto. Tu app quedará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.
5. En el celular, ábrela y usa "Añadir a pantalla de inicio" para instalarla.

Todas las rutas son relativas, así que funciona en una subruta sin cambiar nada.

## Sincronizar con Google Sheets (opcional)

Sin esto la app funciona igual, solo guarda en cada dispositivo. Con esto tus datos se comparten entre tu celular y tu laptop.

1. Crea un Google Sheets nuevo (vacío). Ponle el nombre que quieras.
2. Ve a **Extensiones > Apps Script**.
3. Borra lo que haya y pega todo el contenido de `apps-script/Code.gs`.
4. En el menú de la izquierda entra a **Configuración del proyecto** (el engranaje), baja a **Propiedades de secuencia de comandos** (Script Properties) y pulsa **Añadir propiedad**:
   - Propiedad: `RUTINA_KEY`
   - Valor: una clave larga que inventes tú (por ejemplo, una frase de 20 caracteres o más). Guárdala.
5. Pulsa **Implementar > Nueva implementación**, elige el tipo **Aplicación web** y configura:
   - **Ejecutar como:** Yo
   - **Quién tiene acceso:** Cualquiera
6. Pulsa **Implementar** y acepta los permisos de Google (la primera vez pide autorización).
7. Copia la **URL de la aplicación web** (termina en `/exec`).
8. Abre tu app, ve a **Ajustes**, pega la URL y la clave, pulsa **Guardar** y luego **Probar conexión**.
9. Repite el paso 8 en cada dispositivo donde quieras usarla.

La hoja "Datos" se crea sola la primera vez que se sincroniza. Aunque el acceso sea "Cualquiera", el script solo responde si llega la clave correcta.

Si cambias `Code.gs` más adelante, usa **Implementar > Administrar implementaciones > Editar > Nueva versión** para que los cambios se apliquen.

## Copia de seguridad

En **Ajustes** puedes **exportar** todos tus datos a un archivo JSON y **importarlo** después.

## Archivos

- `index.html`, `css/styles.css`: pantalla y estilos.
- `js/app.js`: pestañas y pantallas. `js/store.js`: datos y reglas. `js/defaults.js`: hábitos y comidas iniciales. `js/sync.js`: conexión con el Apps Script.
- `apps-script/Code.gs`: el backend que pegas en Google Sheets.
- `manifest.webmanifest`, `sw.js`, `icons/icon.svg`: para instalarla y usarla sin internet.
