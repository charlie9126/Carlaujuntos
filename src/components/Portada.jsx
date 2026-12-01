// Portada a pantalla completa con los nombres.
export default function Portada({ saludo, nombre1, nombre2, subtitulo }) {
  return (
    <header className="hero">
      <div className="script">{saludo}</div>
      <h1>
        {nombre1} <span>&amp;</span> {nombre2}
      </h1>
      {subtitulo && <p>{subtitulo}</p>}
      <a className="flecha" href="#contadores" aria-label="Bajar">↓</a>
    </header>
  );
}
