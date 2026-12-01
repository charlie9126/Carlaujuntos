import { useEffect, useState } from "react";

// Años, días, horas y minutos desde una fecha (ej. "2019-11-30T16:00:00-05:00").
export function tiempoDesde(inicio, ahora = new Date()) {
  let anios = ahora.getFullYear() - inicio.getFullYear();
  const aniv = new Date(inicio);
  aniv.setFullYear(inicio.getFullYear() + anios);
  if (aniv > ahora) { anios--; aniv.setFullYear(aniv.getFullYear() - 1); }
  const resto = ahora - aniv;
  return {
    anios,
    dias: Math.floor(resto / 864e5),
    horas: Math.floor(resto / 36e5) % 24,
    minutos: Math.floor(resto / 6e4) % 60,
  };
}

// Días que faltan para una fecha (0 = hoy, negativo = ya pasó).
export function diasPara(fecha) {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const objetivo = new Date(fecha); objetivo.setHours(0, 0, 0, 0);
  return Math.round((objetivo - hoy) / 864e5);
}

// Hook que se actualiza solo cada 15 segundos.
export function useAhora(intervalo = 15000) {
  const [ahora, setAhora] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), intervalo);
    return () => clearInterval(id);
  }, [intervalo]);
  return ahora;
}
