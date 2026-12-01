import { useEffect, useState } from "react";

// Contador de visitas con el servicio gratuito Abacus (abacus.jasoncameron.dev).
// - Cuenta una vez por sesión del navegador (recargar no suma).
// - En localhost / Live Server solo muestra el número, sin sumar.
// Para un producto serio, cambia esto por tu propio backend (Node + MongoDB).
export default function ContadorVisitas({ clave }) {
  const [valor, setValor] = useState(null);

  useEffect(() => {
    if (!clave) return;
    const local = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
    let yaContada = false;
    try { yaContada = sessionStorage.getItem("visita:" + clave) === "1"; } catch (e) { /* sin storage */ }
    const sumar = !local && !yaContada;

    fetch(`https://abacus.jasoncameron.dev/${sumar ? "hit" : "get"}/${clave}`)
      .then((r) => (r.ok ? r.json() : { value: 0 }))
      .then(({ value }) => {
        if (sumar) { try { sessionStorage.setItem("visita:" + clave, "1"); } catch (e) { /* nada */ } }
        setValor(value);
      })
      .catch(() => setValor(0));
  }, [clave]);

  if (!clave) return null;
  return (
    <span title="Veces que se ha abierto esta página">
      <span className="ojo">👁</span>{" "}
      {valor === null ? "—" : <><b>{Number(valor).toLocaleString("es-CO")}</b> {valor === 1 ? "visita" : "visitas"}</>}
    </span>
  );
}
