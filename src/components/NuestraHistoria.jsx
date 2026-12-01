import { Aparece } from "../hooks/useAparece.jsx";
import { diasPara } from "../hooks/useTiempo.js";

// Línea de tiempo en zigzag: en computador la foto va a un lado y el texto al otro,
// alternando; en celular queda en una sola columna. Cada momento puede tener foto
// y cuenta regresiva ("cuentaRegresiva": "2026-12-16").
export default function NuestraHistoria({ titulo = "Nuestra historia", momentos, onAbrirFoto }) {
  return (
    <section className="!max-w-5xl">
      <Aparece className="titulo"><h2>{titulo}</h2></Aparece>
      <div className="relative">
        {/* Línea central (a la izquierda en celular) */}
        <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-borde to-transparent md:left-1/2" />
        {momentos.map((m, i) => {
          const izquierda = i % 2 === 0;
          const faltan = m.cuentaRegresiva ? diasPara(m.cuentaRegresiva) : null;
          return (
            <Aparece key={m.titulo} className="relative mb-14 grid items-center gap-5 pl-12 md:grid-cols-2 md:gap-12 md:pl-0">
              {/* Corazón sobre la línea */}
              <span className="absolute left-4 top-2 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-fondo text-acento ring-1 ring-borde md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                ♥
              </span>

              <div className={`${izquierda ? "md:order-1 md:text-right" : "md:order-2"}`}>
                <span className="text-xs uppercase tracking-[.2em] text-dorado">{m.fecha}</span>
                <h3 className="mt-1 font-titulo text-3xl">{m.titulo}</h3>
                <p className="mt-1 text-suave">
                  {m.texto}{" "}
                  {faltan !== null && faltan >= 0 && (
                    <span className="text-acento">
                      {faltan === 0 ? "¡Es hoy!" : faltan === 1 ? "¡Es mañana!" : `¡Faltan ${faltan} días!`}
                    </span>
                  )}
                </p>
              </div>

              {m.foto && (
                <div className={`${izquierda ? "md:order-2" : "md:order-1"}`}>
                  <button
                    onClick={() => onAbrirFoto([m.foto], 0)}
                    className={`group block w-full overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10 transition duration-500
                                hover:rotate-0 ${izquierda ? "md:rotate-2" : "md:-rotate-2"}`}
                    aria-label={`Ver foto: ${m.titulo}`}
                  >
                    <img
                      src={m.foto}
                      alt={m.titulo}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  </button>
                </div>
              )}
            </Aparece>
          );
        })}
      </div>
    </section>
  );
}
