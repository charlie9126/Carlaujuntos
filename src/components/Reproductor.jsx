import { useEffect, useRef, useState } from "react";
import { Aparece } from "../hooks/useAparece.jsx";
import { cargarYouTube, registrarReproductor, pausarOtros, marcarSonando } from "../hooks/useYouTube.js";

// Reproductor de canciones con lista. Usa videos de YouTube (sirve con YouTube Music).
// Ojo: en Live Server/localhost muchas canciones salen "no disponibles" por las
// disqueras; en la página publicada sí suenan.
export default function Reproductor({ titulo, subtitulo, canciones }) {
  const destino = useRef(null);
  const yt = useRef(null);
  const [listo, setListo] = useState(false);
  const [actual, setActual] = useState(0);
  const [sonando, setSonando] = useState(false);
  const [noDisp, setNoDisp] = useState(() => new Set());
  const [tiempo, setTiempo] = useState({ t: 0, d: 0 });
  const arrastrando = useRef(false);
  const actualRef = useRef(0);
  actualRef.current = actual;
  const noDispRef = useRef(noDisp);
  noDispRef.current = noDisp;

  const fmt = (s) => { s = Math.floor(s || 0); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

  const siguienteDisponible = (paso, bloqueadas = noDispRef.current) => {
    const n = canciones.length;
    for (let k = 1; k <= n; k++) {
      const i = (actualRef.current + paso * k + n) % n;
      if (!bloqueadas.has(i)) return tocar(i);
    }
  };
  const tocar = (i) => {
    setActual(i);
    actualRef.current = i;
    if (yt.current && yt.current.loadVideoById) yt.current.loadVideoById(canciones[i].id);
  };

  useEffect(() => {
    let cancelado = false;
    const pausar = () => { if (yt.current && yt.current.pauseVideo) yt.current.pauseVideo(); };
    const quitar = registrarReproductor(pausar);

    cargarYouTube().then((YT) => {
      if (cancelado) return;
      const hueco = document.createElement("div");
      destino.current.replaceChildren(hueco);
      yt.current = new YT.Player(hueco, {
        videoId: canciones[0].id,
        playerVars: { rel: 0, playsinline: 1, modestbranding: 1 },
        events: {
          onReady: () => setListo(true),
          onStateChange: (e) => {
            setSonando(e.data === YT.PlayerState.PLAYING);
            // Al terminar una canción pasa a la siguiente: no se marca como detenido para que el tema no se cuele
            if (e.data !== YT.PlayerState.ENDED) {
              marcarSonando("playlist", e.data === YT.PlayerState.PLAYING || e.data === YT.PlayerState.BUFFERING);
            }
            if (e.data === YT.PlayerState.PLAYING) pausarOtros(pausar);
            if (e.data === YT.PlayerState.ENDED) siguienteDisponible(1);
          },
          onError: () => {
            setNoDisp((prev) => {
              const nuevo = new Set(prev).add(actualRef.current);
              if (nuevo.size < canciones.length) setTimeout(() => siguienteDisponible(1, nuevo), 0);
              return nuevo;
            });
          },
        },
      });
    });

    const id = setInterval(() => {
      const p = yt.current;
      if (!p || !p.getDuration || arrastrando.current) return;
      setTiempo({ t: p.getCurrentTime(), d: p.getDuration() });
    }, 500);

    return () => {
      cancelado = true;
      marcarSonando("playlist", false);
      clearInterval(id);
      quitar();
      if (yt.current && yt.current.destroy) yt.current.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const playPausa = () => {
    if (!listo) return;
    sonando ? yt.current.pauseVideo() : yt.current.playVideo();
  };

  const c = canciones[actual];
  const progreso = tiempo.d ? (tiempo.t / tiempo.d) * 100 : 0;

  return (
    <section>
      <Aparece className="titulo">
        <h2>{titulo}</h2>
        {subtitulo && <p>{subtitulo}</p>}
      </Aparece>
      <Aparece className="reproductor">
        <div className="rep-pantalla"><div ref={destino} /></div>
        <div className="rep-info"><b>{c.titulo}</b><span>{c.artista}</span></div>
        <div className="rep-barra">
          <span>{fmt(tiempo.t)}</span>
          <input
            type="range" min="0" max="100" step="0.1" value={progreso} aria-label="Progreso"
            onChange={(e) => {
              arrastrando.current = true;
              setTiempo((x) => ({ ...x, t: (x.d * e.target.value) / 100 }));
            }}
            onMouseUp={(e) => { yt.current?.seekTo((tiempo.d * e.target.value) / 100, true); arrastrando.current = false; }}
            onTouchEnd={(e) => { yt.current?.seekTo((tiempo.d * e.target.value) / 100, true); arrastrando.current = false; }}
          />
          <span>{fmt(tiempo.d)}</span>
        </div>
        <div className="rep-controles">
          <button onClick={() => siguienteDisponible(-1)} aria-label="Anterior">⏮</button>
          <button className="play" onClick={playPausa} aria-label={sonando ? "Pausar" : "Reproducir"}>
            {sonando ? "❚❚" : "▶"}
          </button>
          <button onClick={() => siguienteDisponible(1)} aria-label="Siguiente">⏭</button>
        </div>
        <ol className="rep-lista">
          {canciones.map((s, i) => (
            <li
              key={s.id}
              className={`${i === actual ? "sonando" : ""} ${noDisp.has(i) ? "no-disp" : ""}`}
              onClick={() => !noDisp.has(i) && tocar(i)}
            >
              <img src={`https://i.ytimg.com/vi/${s.id}/mqdefault.jpg`} alt="" loading="lazy" />
              <div><span className="t">{s.titulo}</span><span className="a">{s.artista}</span></div>
              <span className="ico">{i === actual ? "♪" : ""}</span>
            </li>
          ))}
        </ol>
      </Aparece>
    </section>
  );
}
