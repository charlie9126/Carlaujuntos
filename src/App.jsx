import { useEffect, useRef, useState } from "react";
import cliente from "./config/cliente.json";
import { aplicarTema } from "./temas.js";
import Corazones from "./components/Corazones.jsx";
import Portada from "./components/Portada.jsx";
import Contadores from "./components/Contadores.jsx";
import NuestraHistoria from "./components/NuestraHistoria.jsx";
import Carta from "./components/Carta.jsx";
import Carrusel from "./components/Carrusel.jsx";
import Galeria from "./components/Galeria.jsx";
import VideoAuto from "./components/VideoAuto.jsx";
import Reproductor from "./components/Reproductor.jsx";
import Final from "./components/Final.jsx";
import ContadorVisitas from "./components/ContadorVisitas.jsx";
import VisorFotos from "./components/VisorFotos.jsx";
import Entrada from "./components/Entrada.jsx";
import TemaMusical from "./components/TemaMusical.jsx";

// Arma la página a partir de src/config/cliente.json.
// Cada sección se muestra solo si está en "secciones" y tiene sus datos.
export default function App() {
  const c = cliente;
  const [visor, setVisor] = useState(null); // { fotos: [...], indice: n }
  const tema = useRef(null);
  const conEntrada = c.secciones?.includes("entrada");
  const [abierta, setAbierta] = useState(!conEntrada);

  useEffect(() => {
    aplicarTema(c.tema);
    document.title = c.tituloPestana || `${c.nombre1} & ${c.nombre2}`;
  }, [c]);

  const abrirFoto = (fotos, indice) => setVisor({ fotos, indice });
  const on = (s) => c.secciones?.includes(s);

  const abrir = () => { setAbierta(true); tema.current?.iniciar(); };

  return (
    <>
      {conEntrada && (
        <Entrada {...c.entrada} nombre1={c.nombre1} nombre2={c.nombre2} onAbrir={abrir} />
      )}
      {on("temaMusical") && c.temaMusical?.youtubeId && (
        <TemaMusical ref={tema} {...c.temaMusical} visible={abierta} />
      )}
      {on("corazones") && <Corazones simbolo={c.simboloFlotante} />}
      <main>
        <Portada {...c.portada} nombre1={c.nombre1} nombre2={c.nombre2} />
        {on("contadores") && c.contadores?.length > 0 && <Contadores contadores={c.contadores} />}
        {on("historia") && c.historia?.momentos?.length > 0 && (
          <NuestraHistoria {...c.historia} onAbrirFoto={abrirFoto} />
        )}
        {on("carta") && c.carta && <Carta {...c.carta} />}
        {on("carrusel") && c.carrusel?.fotos?.length > 0 && <Carrusel {...c.carrusel} onAbrirFoto={abrirFoto} />}
        {on("galeria") && c.galeria?.fotos?.length > 0 && <Galeria {...c.galeria} onAbrirFoto={abrirFoto} />}
        {on("video") && c.video?.youtubeId && <VideoAuto {...c.video} />}
        {on("musica") && c.musica?.canciones?.length > 0 && <Reproductor {...c.musica} />}
        {c.final && <Final {...c.final} />}
      </main>
      <footer className="pie">
        {on("visitas") && <ContadorVisitas clave={c.contadorVisitas} />}
      </footer>
      {visor && (
        <VisorFotos
          fotos={visor.fotos}
          indice={visor.indice}
          onCambiar={(i) => setVisor((v) => ({ ...v, indice: i }))}
          onCerrar={() => setVisor(null)}
        />
      )}
    </>
  );
}
