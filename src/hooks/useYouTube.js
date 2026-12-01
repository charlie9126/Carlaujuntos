// Carga la API de YouTube una sola vez y la comparte entre el video, el reproductor
// de canciones y la canción de tema.
let promesaAPI = null;

export function cargarYouTube() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (promesaAPI) return promesaAPI;
  promesaAPI = new Promise((resolve) => {
    const anterior = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof anterior === "function") anterior();
      resolve(window.YT);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  });
  return promesaAPI;
}

// Para que no suenen dos cosas al tiempo:
// cada reproductor se registra y, al sonar uno, se pausan los demás.
const reproductores = new Set();
export function registrarReproductor(pausar) {
  reproductores.add(pausar);
  return () => reproductores.delete(pausar);
}
export function pausarOtros(excepto) {
  reproductores.forEach((p) => { if (p !== excepto) p(); });
}

// Quién está sonando ahora (el video o la playlist). La canción de tema
// escucha estos cambios para volver a sonar cuando los demás se detienen.
const sonando = new Set();
const oyentes = new Set();
export function marcarSonando(id, activo) {
  const antes = sonando.size;
  activo ? sonando.add(id) : sonando.delete(id);
  if (antes !== sonando.size) oyentes.forEach((f) => f(sonando.size > 0));
}
export function alCambiarSonando(fn) {
  oyentes.add(fn);
  return () => oyentes.delete(fn);
}
