import { Aparece } from "../hooks/useAparece.jsx";
import { useCarrusel } from "../hooks/useCarrusel.js";

// Carrusel de fotos con tres estilos (se elige en cliente.json → carrusel.estilo):
//   "coverflow"  → la foto del centro grande y las de los lados en 3D
//   "difuminado" → foto completa con su propio fondo desenfocado + miniaturas
//   "polaroid"   → pila de fotos tipo polaroid que se van pasando
export default function Carrusel({ titulo, subtitulo, fotos, intervalo = 4500, estilo = "coverflow", onAbrirFoto }) {
  const c = useCarrusel(fotos.length, intervalo);
  if (!fotos.length) return null;
  const abrir = (i) => onAbrirFoto(fotos.map((f) => f.src), i);
  const Estilo = { coverflow: Coverflow, difuminado: Difuminado, polaroid: Polaroid }[estilo] || Coverflow;

  return (
    <section className="!max-w-6xl">
      <Aparece className="titulo">
        <h2>{titulo}</h2>
        {subtitulo && <p>{subtitulo}</p>}
      </Aparece>
      <Aparece className="relative select-none touch-pan-y" {...c.eventos}>
        <Estilo fotos={fotos} c={c} abrir={abrir} />
        <Flechas c={c} />
      </Aparece>
      <Progreso total={fotos.length} c={c} intervalo={intervalo} />
    </section>
  );
}

/* ---------- Estilo 1: Coverflow 3D ---------- */
function Coverflow({ fotos, c, abrir }) {
  return (
    <>
      <div className="relative h-[62vh] max-h-[560px] min-h-[380px] [perspective:1400px]">
        {fotos.map((f, i) => {
          const o = c.offset(i), a = Math.abs(o);
          if (a > 3) return null;
          return (
            <button
              key={f.src}
              onClick={() => (o === 0 ? abrir(i) : c.ir(i))}
              aria-label={o === 0 ? "Ver foto en grande" : `Ir a la foto ${i + 1}`}
              className="absolute left-1/2 top-1/2 w-[64vw] max-w-[380px] aspect-[3/4] overflow-hidden rounded-3xl
                         shadow-[0_30px_60px_-15px_rgba(0,0,0,.7)] ring-1 ring-white/10 transition-all duration-700 ease-out"
              style={{
                transform: `translate(-50%,-50%) translateX(${o * 58}%) scale(${1 - a * 0.16}) rotateY(${-o * 28}deg)`,
                zIndex: 10 - a,
                opacity: a > 2 ? 0 : 1 - a * 0.28,
                filter: a ? "brightness(.55) saturate(.8)" : "none",
              }}
            >
              <img src={f.src} alt={f.texto || ""} className="h-full w-full object-cover" loading={a <= 1 ? "eager" : "lazy"} />
            </button>
          );
        })}
      </div>
      <Leyenda texto={fotos[c.actual].texto} />
    </>
  );
}

/* ---------- Estilo 2: Fondo difuminado + miniaturas ---------- */
function Difuminado({ fotos, c, abrir }) {
  return (
    <>
      <div className="relative h-[70vh] max-h-[640px] min-h-[380px] overflow-hidden rounded-[2rem] ring-1 ring-white/10 shadow-2xl">
        {fotos.map((f, i) => {
          const activa = i === c.actual;
          return (
            <div
              key={f.src}
              aria-hidden={!activa}
              className={`absolute inset-0 transition-opacity duration-1000 ${activa ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            >
              {/* La misma foto, grande y desenfocada, como fondo */}
              <img src={f.src} alt="" className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl opacity-60" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
              {/* La foto completa, sin recortar */}
              <img
                key={activa ? "on" : "off"}
                src={f.src}
                alt={f.texto || `Foto ${i + 1}`}
                onClick={() => abrir(i)}
                className={`relative mx-auto h-full w-auto max-w-full cursor-zoom-in object-contain p-4 md:p-8 drop-shadow-2xl ${activa ? "animate-kenburns" : ""}`}
                loading={Math.abs(c.offset(i)) <= 1 ? "eager" : "lazy"}
              />
              {f.texto && (
                <p className="absolute inset-x-0 bottom-6 px-6 text-center font-titulo text-2xl italic text-white drop-shadow-lg md:text-3xl">
                  {f.texto}
                </p>
              )}
            </div>
          );
        })}
      </div>
      {/* Miniaturas */}
      <div className="mt-4 flex snap-x gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
        {fotos.map((f, i) => (
          <button
            key={f.src}
            onClick={() => c.ir(i)}
            aria-label={`Foto ${i + 1}`}
            className={`h-16 w-16 shrink-0 snap-center overflow-hidden rounded-xl transition md:h-20 md:w-20
              ${i === c.actual ? "ring-2 ring-acento opacity-100 scale-105" : "opacity-50 hover:opacity-90"}`}
          >
            <img src={f.src} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
    </>
  );
}

/* ---------- Estilo 3: Pila de polaroids ---------- */
const GIROS = [-6, 4, -3, 7, -5, 2, 6, -2];
function Polaroid({ fotos, c, abrir }) {
  const total = fotos.length;
  return (
    <div className="relative h-[66vh] max-h-[600px] min-h-[420px]">
      {fotos.map((f, i) => {
        // Posición en la pila: 0 = arriba, 1, 2… = debajo; la anterior sale volando
        const pos = (i - c.actual + total) % total;
        const salio = pos === total - 1 && total > 2;
        if (pos > 3 && !salio) return null;
        const giro = GIROS[i % GIROS.length];
        return (
          <figure
            key={f.src}
            onClick={() => pos === 0 && abrir(i)}
            className={`absolute left-1/2 top-1/2 w-[72vw] max-w-[340px] bg-[#fdfaf5] p-3 pb-16 shadow-[0_25px_50px_-12px_rgba(0,0,0,.75)]
                        transition-all duration-700 ease-out ${pos === 0 ? "cursor-zoom-in" : ""}`}
            style={{
              transform: salio
                ? `translate(-160%,-60%) rotate(-25deg)`
                : `translate(-50%,-50%) translate(${pos * 10}px, ${pos * -8}px) rotate(${pos === 0 ? giro / 2 : giro}deg)`,
              zIndex: salio ? 0 : 20 - pos,
              opacity: salio ? 0 : 1,
            }}
          >
            <img src={f.src} alt={f.texto || ""} className="aspect-square w-full object-cover" loading={pos <= 1 ? "eager" : "lazy"} />
            <figcaption className="absolute inset-x-3 bottom-3 truncate text-center font-script text-2xl md:text-3xl text-[#3a2a2f]">
              {f.texto || "♥"}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/* ---------- Partes compartidas ---------- */
function Leyenda({ texto }) {
  return (
    <p key={texto} className="mt-2 min-h-[2.5rem] text-center font-titulo text-2xl italic text-texto transition-opacity">
      {texto}
    </p>
  );
}

function Flechas({ c }) {
  const base =
    "absolute top-[45%] z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-3xl text-white " +
    "backdrop-blur-md ring-1 ring-white/20 transition hover:scale-110 hover:bg-black/55";
  return (
    <>
      <button onClick={c.anterior} aria-label="Anterior" className={`${base} left-1 md:left-4`}>‹</button>
      <button onClick={c.siguiente} aria-label="Siguiente" className={`${base} right-1 md:right-4`}>›</button>
    </>
  );
}

// Barritas de progreso tipo "historias": la actual se va llenando
function Progreso({ total, c, intervalo }) {
  if (total < 2) return null;
  return (
    <div className="mx-auto mt-4 flex max-w-md gap-1 px-4">
      {Array.from({ length: total }, (_, i) => (
        <button key={i} onClick={() => c.ir(i)} aria-label={`Foto ${i + 1}`} className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
          <span
            key={i === c.actual ? `a${c.actual}` : "x"}
            className="block h-full rounded-full bg-acento"
            style={
              i < c.actual ? { width: "100%" }
              : i === c.actual ? { animation: `avanza ${intervalo}ms linear forwards`, animationPlayState: c.pausado ? "paused" : "running" }
              : { width: 0 }
            }
          />
        </button>
      ))}
    </div>
  );
}
