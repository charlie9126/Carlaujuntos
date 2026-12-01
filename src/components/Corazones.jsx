import { useEffect, useState } from "react";

// Corazones que flotan de abajo hacia arriba en el fondo.
export default function Corazones({ simbolo = "♥" }) {
  const [lista, setLista] = useState([]);
  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      const c = {
        id: n++,
        left: Math.random() * 100,
        size: 12 + Math.random() * 18,
        dur: 8 + Math.random() * 6,
      };
      setLista((l) => [...l.slice(-20), c]);
    }, 900);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="corazones" aria-hidden="true">
      {lista.map((c) => (
        <span
          key={c.id}
          className="corazon"
          style={{ left: c.left + "vw", fontSize: c.size, animationDuration: c.dur + "s" }}
        >
          {simbolo}
        </span>
      ))}
    </div>
  );
}
