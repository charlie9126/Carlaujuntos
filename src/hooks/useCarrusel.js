import { useCallback, useEffect, useRef, useState } from "react";

// Lógica compartida por todos los estilos de carrusel:
// pasa solo, se pausa con el mouse y se desliza con el dedo.
export function useCarrusel(total, intervalo = 4500) {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const toqueX = useRef(null);

  const ir = useCallback((i) => setActual(((i % total) + total) % total), [total]);
  const siguiente = useCallback(() => ir(actual + 1), [ir, actual]);
  const anterior = useCallback(() => ir(actual - 1), [ir, actual]);

  useEffect(() => {
    if (pausado || total < 2) return;
    const id = setTimeout(siguiente, intervalo);
    return () => clearTimeout(id);
  }, [actual, pausado, intervalo, siguiente, total]);

  // Props para poner en el contenedor del carrusel
  const eventos = {
    onMouseEnter: () => setPausado(true),
    onMouseLeave: () => setPausado(false),
    onTouchStart: (e) => { toqueX.current = e.touches[0].clientX; setPausado(true); },
    onTouchEnd: (e) => {
      if (toqueX.current !== null) {
        const dx = e.changedTouches[0].clientX - toqueX.current;
        if (Math.abs(dx) > 40) (dx < 0 ? siguiente : anterior)();
      }
      toqueX.current = null;
      setPausado(false);
    },
  };

  // Distancia circular entre una foto y la actual (-2, -1, 0, 1, 2…)
  const offset = (i) => {
    let d = i - actual;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  };

  return { actual, ir, siguiente, anterior, pausado, eventos, offset };
}
