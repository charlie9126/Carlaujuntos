import { Aparece } from "../hooks/useAparece.jsx";

// Mensaje de cierre al final de la página.
export default function Final({ frase, subfrase }) {
  return (
    <Aparece as="section" className="final">
      <div className="script">{frase}</div>
      {subfrase && <p>{subfrase}</p>}
    </Aparece>
  );
}
