import { Aparece } from "../hooks/useAparece.jsx";

// Galería de fotos con dos estilos (cliente.json → galeria.estilo):
//   "mosaico"   → columnas tipo Pinterest; cada foto conserva su forma (vertical u horizontal)
//   "polaroids" → fotos tipo polaroid regadas sobre la mesa, se enderezan al pasar el mouse
export default function Galeria({ titulo, subtitulo, fotos, estilo = "mosaico", onAbrirFoto }) {
  if (!fotos?.length) return null;
  const abrir = (i) => onAbrirFoto(fotos.map((f) => f.src), i);

  return (
    <section className="!max-w-6xl">
      <Aparece className="titulo">
        <h2>{titulo}</h2>
        {subtitulo && <p>{subtitulo}</p>}
      </Aparece>
      {estilo === "polaroids" ? <Polaroids fotos={fotos} abrir={abrir} /> : <Mosaico fotos={fotos} abrir={abrir} />}
    </section>
  );
}

function Mosaico({ fotos, abrir }) {
  return (
    <div className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
      {fotos.map((f, i) => (
        <Aparece key={f.src} className="mb-3 break-inside-avoid md:mb-4">
          <button
            onClick={() => abrir(i)}
            className="group relative block w-full overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-lg"
            aria-label={f.texto || `Ver foto ${i + 1}`}
          >
            <img
              src={f.src}
              alt={f.texto || ""}
              loading="lazy"
              className="w-full transition duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            {f.texto && (
              <span className="absolute inset-x-0 bottom-0 translate-y-4 p-4 text-left font-titulo text-lg italic text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {f.texto}
              </span>
            )}
          </button>
        </Aparece>
      ))}
    </div>
  );
}

const GIROS = ["-rotate-6", "rotate-3", "-rotate-2", "rotate-6", "-rotate-3", "rotate-2"];
function Polaroids({ fotos, abrir }) {
  return (
    <div className="flex flex-wrap justify-center gap-6 md:gap-10">
      {fotos.map((f, i) => (
        <Aparece key={f.src}>
          <button
            onClick={() => abrir(i)}
            className={`block w-40 bg-[#fdfaf5] p-2 pb-10 shadow-xl transition duration-500 hover:z-10 hover:rotate-0 hover:scale-110 md:w-52
                        ${GIROS[i % GIROS.length]}`}
            aria-label={f.texto || `Ver foto ${i + 1}`}
          >
            <img src={f.src} alt={f.texto || ""} loading="lazy" className="aspect-square w-full object-cover" />
            <span className="mt-2 block truncate font-script text-2xl text-[#3a2a2f]">{f.texto || "♥"}</span>
          </button>
        </Aparece>
      ))}
    </div>
  );
}
