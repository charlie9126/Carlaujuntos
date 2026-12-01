import { useEffect, useRef, useState } from "react";

// Devuelve [ref, visible]: visible pasa a true la primera vez que el elemento entra en pantalla.
export function useAparece(umbral = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); obs.disconnect(); }
    }, { threshold: umbral });
    obs.observe(el);
    return () => obs.disconnect();
  }, [umbral]);
  return [ref, visible];
}

// Componente de ayuda: envuelve cualquier cosa y la hace aparecer al hacer scroll.
export function Aparece({ as: Tag = "div", className = "", children, ...resto }) {
  const [ref, visible] = useAparece();
  return (
    <Tag ref={ref} className={`aparece ${visible ? "visible" : ""} ${className}`} {...resto}>
      {children}
    </Tag>
  );
}
