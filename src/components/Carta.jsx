import { Aparece } from "../hooks/useAparece.jsx";

// Carta con saludo, párrafos y firma.
export default function Carta({ saludo, parrafos, firma }) {
  return (
    <Aparece as="section" className="carta">
      <div className="script">{saludo}</div>
      {parrafos.map((p, i) => <p key={i}>{p}</p>)}
      <div className="firma">{firma}</div>
    </Aparece>
  );
}
