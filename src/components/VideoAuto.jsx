import { useEffect, useRef, useState } from "react";
import { Aparece } from "../hooks/useAparece.jsx";
import { cargarYouTube, registrarReproductor, pausarOtros, marcarSonando } from "../hooks/useYouTube.js";

// Video de YouTube que arranca solo al llegar a la sección y se pausa al salir.
// Si la persona no ha tocado la página, el navegador solo deja arrancar en silencio:
// en ese caso aparece el botón "Toca para escuchar".
export default function VideoAuto({ titulo, youtubeId, formato = "vertical" }) {
  const marco = useRef(null);
  const destino = useRef(null);
  const player = useRef(null);
  const listo = useRef(false);
  const visible = useRef(false);
  const [mostrarBoton, setMostrarBoton] = useState(false);

  useEffect(() => {
    let cancelado = false;
    const pausar = () => { if (listo.current) player.current.pauseVideo(); };
    const quitar = registrarReproductor(pausar);

    const reproducir = () => {
      if (!listo.current || !visible.current) return;
      const p = player.current;
      const puedeSonar = navigator.userActivation ? navigator.userActivation.hasBeenActive : false;
      if (puedeSonar) { p.unMute(); p.setVolume(100); setMostrarBoton(false); }
      else { p.mute(); setMostrarBoton(true); }
      p.playVideo();
    };

    cargarYouTube().then((YT) => {
      if (cancelado) return;
      // YouTube reemplaza este div por un iframe; lo creamos aparte para no chocar con React
      const hueco = document.createElement("div");
      destino.current.replaceChildren(hueco);
      player.current = new YT.Player(hueco, {
        videoId: youtubeId,
        playerVars: { rel: 0, playsinline: 1, modestbranding: 1 },
        events: {
          onReady: () => { listo.current = true; reproducir(); },
          onStateChange: (e) => {
            marcarSonando("video", e.data === YT.PlayerState.PLAYING || e.data === YT.PlayerState.BUFFERING);
            if (e.data === YT.PlayerState.PLAYING) {
              pausarOtros(pausar);
              if (!player.current.isMuted()) setMostrarBoton(false);
            }
          },
        },
      });
    });

    const obs = new IntersectionObserver(([e]) => {
      visible.current = e.intersectionRatio >= 0.6;
      if (visible.current) reproducir(); else pausar();
    }, { threshold: [0, 0.6] });
    obs.observe(marco.current);

    return () => {
      cancelado = true;
      marcarSonando("video", false);
      obs.disconnect();
      quitar();
      if (player.current && player.current.destroy) player.current.destroy();
    };
  }, [youtubeId]);

  const activarSonido = () => {
    const p = player.current;
    if (!p) return;
    p.unMute(); p.setVolume(100); p.playVideo();
    setMostrarBoton(false);
  };

  return (
    <section>
      <Aparece className="titulo"><h2>{titulo}</h2></Aparece>
      <div className={`marco-video ${formato}`} ref={marco}>
        <div ref={destino} />
        {mostrarBoton && (
          <button className="btn-sonido" onClick={activarSonido}>🔊 Toca para escuchar</button>
        )}
      </div>
    </section>
  );
}
