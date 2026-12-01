import { Aparece } from "../hooks/useAparece.jsx";
import { tiempoDesde, useAhora } from "../hooks/useTiempo.js";

// Uno o varios contadores ("Llevamos casados…", "Llevamos conociéndonos…").
export default function Contadores({ contadores }) {
  const ahora = useAhora();
  return (
    <section className="contador" id="contadores">
      {contadores.map((c) => {
        const t = tiempoDesde(new Date(c.desde), ahora);
        return (
          <Aparece className="bloque-contador" key={c.titulo}>
            <h2>{c.titulo}</h2>
            {c.texto && <p className="desde">{c.texto}</p>}
            <div className="numeros">
              <Num valor={t.anios} etiqueta="Años" />
              <Num valor={t.dias} etiqueta="Días" />
              <Num valor={t.horas} etiqueta="Horas" />
              <Num valor={t.minutos} etiqueta="Minutos" />
            </div>
          </Aparece>
        );
      })}
    </section>
  );
}

function Num({ valor, etiqueta }) {
  return (
    <div className="num">
      <b>{valor}</b>
      <small>{etiqueta}</small>
    </div>
  );
}
