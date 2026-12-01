import { useEffect, useState } from "react";

// Pantalla de entrada tipo sobre: al tocarla empieza la canción de tema y se abre la página.
// (Los navegadores no dejan sonar música hasta que la persona toca algo.)
export default function Entrada({ nombre1, nombre2, saludo, boton = "Toca para abrir", onAbrir }) {
  const [saliendo, setSaliendo] = useState(false);
  const [fuera, setFuera] = useState(false);

  useEffect(() => {
    document.body.style.overflow = fuera ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [fuera]);

  if (fuera) return null;

  const abrir = () => {
    if (saliendo) return;
    onAbrir();
    setSaliendo(true);
    setTimeout(() => setFuera(true), 1100);
  };

  return (
    <div
      onClick={abrir}
      className={`fixed inset-0 z-50 grid cursor-pointer place-items-center overflow-hidden bg-fondo px-6 transition-all duration-1000
                  ${saliendo ? "scale-110 opacity-0" : "opacity-100"}`}
      style={{ background: "radial-gradient(ellipse at center, color-mix(in srgb, var(--acento) 18%, var(--bg)) 0%, var(--bg) 70%)" }}
    >
      <div className={`relative w-full max-w-sm text-center transition-transform duration-1000 ${saliendo ? "-translate-y-10" : ""}`}>
        {/* Sobre */}
        <div className="relative mx-auto mb-10 h-44 w-64 md:h-52 md:w-80">
          <div className="absolute inset-0 rounded-2xl bg-tarjeta shadow-[0_30px_60px_-15px_rgba(0,0,0,.8)] ring-1 ring-borde" />
          {/* Solapa */}
          <div
            className={`absolute inset-x-0 top-0 h-1/2 origin-top transition-transform duration-700 ${saliendo ? "[transform:rotateX(180deg)]" : ""}`}
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", background: "color-mix(in srgb, var(--acento) 35%, var(--card))" }}
          />
          {/* Sello */}
          <div className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-acento text-2xl text-fondo shadow-xl animate-[latido-sello_1.6s_ease-in-out_infinite]">
            ♥
          </div>
        </div>

        {saludo && <p className="font-script text-3xl text-acento md:text-4xl">{saludo}</p>}
        <h1 className="mt-2 font-titulo text-5xl md:text-6xl">
          {nombre1} <span className="italic text-dorado">&amp;</span> {nombre2}
        </h1>
        <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/5 px-5 py-2 text-xs uppercase tracking-[.25em] text-suave ring-1 ring-white/10">
          <span className="animate-pulse">♪</span> {boton}
        </p>
      </div>
    </div>
  );
}
