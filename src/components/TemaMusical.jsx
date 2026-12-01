import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from "react";
import { cargarYouTube, registrarReproductor, pausarOtros, alCambiarSonando } from "../hooks/useYouTube.js";

// Canción de tema: mini reproductor flotante arriba (YouTube pide que su reproductor se vea).
// - Arranca cuando la persona toca la pantalla de entrada (los navegadores lo exigen).
// - Se pausa cuando suena el video o la playlist, y vuelve sola cuando se detienen.
// - Si la persona la pausa a mano, no vuelve sola.
const TemaMusical = forwardRef(function TemaMusical({ youtubeId, titulo, artista, volumen = 60, visible }, ref) {
  const destino = useRef(null);
  const yt = useRef(null);
  const listo = useRef(false);
  const usuarioPauso = useRef(false);
  const iniciado = useRef(false);
  const fade = useRef(null);
  const reanudar = useRef(null);
  const [sonando, setSonando] = useState(false);
  const [mini, setMini] = useState(false);
  const [error, setError] = useState(false);

  // Sube o baja el volumen suavemente
  const fundido = (hasta, ms, alTerminar) => {
    clearInterval(fade.current);
    const p = yt.current;
    if (!p || !p.getVolume) return alTerminar?.();
    let v = p.getVolume();
    const paso = (hasta - v) / (ms / 50);
    fade.current = setInterval(() => {
      v += paso;
      if ((paso >= 0 && v >= hasta) || (paso < 0 && v <= hasta)) {
        v = hasta; clearInterval(fade.current); p.setVolume(v); alTerminar?.();
      } else p.setVolume(v);
    }, 50);
  };

  const sonar = () => {
    const p = yt.current;
    if (!listo.current || !p) return;
    p.unMute(); p.setVolume(0); p.playVideo();
    fundido(volumen, 1500);
  };
  const pausarSuave = () => {
    if (!listo.current || !yt.current) return;
    fundido(0, 400, () => yt.current?.pauseVideo());
  };

  // La pantalla de entrada llama a iniciar() al tocarla
  useImperativeHandle(ref, () => ({
    iniciar() { iniciado.current = true; usuarioPauso.current = false; sonar(); },
  }));

  useEffect(() => {
    let cancelado = false;
    const quitar = registrarReproductor(pausarSuave);

    // Si el video o la playlist se detienen, el tema vuelve después de un momento
    const quitarOyente = alCambiarSonando((hayOtro) => {
      clearTimeout(reanudar.current);
      if (hayOtro) return pausarSuave();
      if (!iniciado.current || usuarioPauso.current) return;
      reanudar.current = setTimeout(sonar, 1800);
    });

    cargarYouTube().then((YT) => {
      if (cancelado) return;
      const hueco = document.createElement("div");
      destino.current.replaceChildren(hueco);
      yt.current = new YT.Player(hueco, {
        videoId: youtubeId,
        width: "100%", height: "100%",
        playerVars: { rel: 0, playsinline: 1, controls: 0, modestbranding: 1, disablekb: 1 },
        events: {
          onReady: () => { listo.current = true; if (iniciado.current && !usuarioPauso.current) sonar(); },
          onStateChange: (e) => {
            setSonando(e.data === YT.PlayerState.PLAYING);
            if (e.data === YT.PlayerState.ENDED) { yt.current.seekTo(0, true); yt.current.playVideo(); } // en bucle
          },
          onError: () => setError(true),
        },
      });
    });

    return () => {
      cancelado = true;
      clearInterval(fade.current); clearTimeout(reanudar.current);
      quitar(); quitarOyente();
      if (yt.current && yt.current.destroy) yt.current.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [youtubeId]);

  const alternar = () => {
    if (sonando) { usuarioPauso.current = true; pausarSuave(); }
    else { usuarioPauso.current = false; iniciado.current = true; pausarOtros(pausarSuave); sonar(); }
  };

  return (
    <div
      className={`fixed left-1/2 top-3 z-40 -translate-x-1/2 transition-all duration-700
                  ${visible ? "opacity-100 translate-y-0" : "pointer-events-none -translate-y-24 opacity-0"}`}
    >
      <div className="flex items-center gap-3 rounded-full bg-black/45 py-1.5 pl-1.5 pr-2 shadow-2xl ring-1 ring-white/15 backdrop-blur-xl">
        {/* Reproductor de YouTube (pequeño pero visible) */}
        <div className="h-11 w-[78px] shrink-0 overflow-hidden rounded-full bg-black [&_iframe]:h-full [&_iframe]:w-full">
          <div ref={destino} className="h-full w-full" />
        </div>

        <div className={`min-w-0 overflow-hidden transition-all duration-500 ${mini ? "max-w-0 opacity-0" : "max-w-[190px] opacity-100"}`}>
          <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[.2em] text-acento">
            <Ondas activo={sonando} /> {error ? "Solo en la página publicada" : "Nuestra canción"}
          </p>
          <p className="truncate font-titulo text-base leading-tight text-white">{titulo}</p>
          {artista && <p className="truncate text-[11px] leading-tight text-white/60">{artista}</p>}
        </div>

        <button
          onClick={alternar}
          disabled={error}
          aria-label={sonando ? "Pausar canción" : "Reproducir canción"}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-acento text-fondo shadow-lg transition hover:scale-110 disabled:opacity-40"
        >
          {sonando ? "❚❚" : "▶"}
        </button>
        <button
          onClick={() => setMini((m) => !m)}
          aria-label={mini ? "Mostrar detalles" : "Minimizar"}
          className="grid h-8 w-6 shrink-0 place-items-center text-white/60 transition hover:text-white"
        >
          {mini ? "‹" : "›"}
        </button>
      </div>
    </div>
  );
});

// Barritas que se mueven cuando suena
function Ondas({ activo }) {
  return (
    <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
      {[0, 150, 300].map((d) => (
        <span
          key={d}
          className={`w-[3px] rounded-full bg-acento ${activo ? "animate-[ondas_900ms_ease-in-out_infinite]" : "h-1"}`}
          style={{ animationDelay: `${d}ms`, height: activo ? undefined : 4 }}
        />
      ))}
    </span>
  );
}

export default TemaMusical;
