import { useEffect } from "react";

// Visor de foto en grande. Se cierra con Esc, la X o tocando afuera.
export default function VisorFotos({ fotos, indice, onCambiar, onCerrar }) {
  const total = fotos.length;
  useEffect(() => {
    const tecla = (e) => {
      if (e.key === "Escape") onCerrar();
      if (e.key === "ArrowLeft") onCambiar((indice - 1 + total) % total);
      if (e.key === "ArrowRight") onCambiar((indice + 1) % total);
    };
    document.addEventListener("keydown", tecla);
    return () => document.removeEventListener("keydown", tecla);
  }, [indice, total, onCambiar, onCerrar]);

  return (
    <div className="visor" onClick={(e) => e.target === e.currentTarget && onCerrar()}>
      <button className="cerrar" onClick={onCerrar} aria-label="Cerrar">×</button>
      {total > 1 && (
        <button className="ant" onClick={() => onCambiar((indice - 1 + total) % total)} aria-label="Anterior">‹</button>
      )}
      <img src={fotos[indice]} alt="" />
      {total > 1 && (
        <button className="sig" onClick={() => onCambiar((indice + 1) % total)} aria-label="Siguiente">›</button>
      )}
    </div>
  );
}
