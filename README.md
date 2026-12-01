# Plantilla de páginas para fechas especiales (React + Vite)

Plantilla para crear páginas de aniversario, bodas, cumpleaños o quinceañeras.
Todo lo de cada cliente está en **un solo archivo**: `src/config/cliente.json`.

## Requisitos

- [Node.js](https://nodejs.org) 18 o más nuevo (`node -v` para revisar)
- VS Code

## Primeros pasos

```powershell
cd E:\programacion\plantilla-paginas
npm install        # solo la primera vez
npm run dev        # abre http://localhost:5173
```

Mientras `npm run dev` está corriendo, cada cambio que guardes se ve al instante.

## Hacer la página de un cliente nuevo

1. Copia la carpeta completa de la plantilla con el nombre del cliente
   (por ejemplo `pagina-juan-y-maria`), **sin** la carpeta `node_modules`.
2. Pon las fotos del cliente en `public/fotos/` (optimizadas, ~1600 px y menos de 400 KB cada una).
3. Edita `src/config/cliente.json`:
   - `nombre1`, `nombre2`, `portada`, `carta`, `final`: los textos.
   - `contadores[].desde`: fecha y hora con zona horaria, ej. `"2019-11-30T16:00:00-05:00"` (-05:00 = Colombia).
   - `historia.momentos`: cada momento con `fecha`, `titulo`, `texto`, `foto` y opcional `cuentaRegresiva`.
   - `carrusel.fotos`: una línea por foto, ej. `{ "src": "fotos/foto01.jpg", "texto": "" }`.
   - `video.youtubeId`: el código del video (lo que va después de `v=` o de `shorts/`). `formato`: `"vertical"` u `"horizontal"`.
   - `musica.canciones`: el código de cada canción en YouTube + título y artista.
   - `contadorVisitas`: una clave única por cliente, ej. `"tu-usuario/juan-y-maria"`.
   - `carrusel.estilo`: `"coverflow"` (3D, la del centro grande), `"difuminado"` (foto completa con fondo desenfocado y miniaturas) o `"polaroid"` (pila de polaroids).
   - `galeria`: otra sección de fotos. `estilo`: `"mosaico"` (columnas tipo Pinterest, cada foto con su forma) o `"polaroids"` (regadas sobre la mesa).
   - `entrada`: pantalla de inicio tipo sobre ("Toca para abrir"). Al tocarla arranca la canción de tema.
   - `temaMusical`: canción de fondo con mini reproductor flotante arriba (`youtubeId`, `titulo`, `artista`, `volumen` 0-100).
     Se pausa sola cuando suena el video o la playlist y vuelve cuando se detienen.
4. Elige el `tema`: `romantico`, `elegante`, `esmeralda` o `claro` (se definen en `src/temas.js`).
5. Prende o apaga secciones en `secciones` (quita la palabra y esa sección desaparece).
   Así puedes vender paquetes: básico (portada, contadores, carrusel) o completo.

## Publicar en GitHub Pages

1. Crea un repositorio vacío en GitHub (sin README ni .gitignore).
2. En la carpeta del cliente:

```powershell
git init
git add .
git commit -m "Página de Juan y María"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/NOMBRE-REPO.git
git push -u origin main
npm run deploy
```

3. En GitHub: **Settings → Pages → Branch: `gh-pages` / root → Save**.
4. Queda en `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

Cada vez que cambies algo: `npm run deploy`.

## Diseño con Tailwind CSS (v4)

La plantilla usa [Tailwind](https://tailwindcss.com) para los diseños nuevos (carrusel, galería, historia).
Los colores del tema están disponibles como clases: `bg-fondo`, `bg-tarjeta`, `border-borde`,
`text-acento`, `text-dorado`, `text-texto`, `text-suave`, y las fuentes `font-titulo`, `font-script`.
Se definen en `src/styles.css` (bloque `@theme`). Si cambias el tema en `cliente.json`, todas cambian solas.

## Estructura

```
src/
  App.jsx               arma la página con los datos del cliente
  config/cliente.json   ← lo único que cambias por cliente
  config/ejemplo-andres-sofia.json  ejemplo con fotos de muestra (cópialo a cliente.json para empezar)
  temas.js              paletas de colores
  styles.css            estilos
  hooks/                tiempo, aparecer al hacer scroll, carrusel, API de YouTube
  components/
    Entrada, TemaMusical, Portada, Contadores, NuestraHistoria, Carta, Carrusel, Galeria,
    VisorFotos, VideoAuto, Reproductor, ContadorVisitas, Final, Corazones
public/
  demo/                 fotos de ejemplo (bórralas en páginas reales)
  img/                  fotos del cliente
```

## Notas importantes

- **Música:** en `npm run dev` (localhost) muchas canciones salen "no disponibles" por las disqueras. En la página publicada sí suenan.
- **Video con sonido:** los navegadores no dejan arrancar con sonido si la persona no ha tocado la página; por eso aparece el botón "Toca para escuchar".
- **Contador de visitas:** usa el servicio gratuito Abacus. Para clientes, lo ideal es cambiarlo por un backend propio (Node + MongoDB).
- **Fotos de clientes:** pide autorización por escrito antes de publicarlas o usarlas en tu portafolio.
