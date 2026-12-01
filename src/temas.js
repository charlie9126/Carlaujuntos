// Paletas de color. El cliente elige una en cliente.json ("tema": "romantico").
// Para crear un tema nuevo, copia uno y cambia los colores.
export const TEMAS = {
  romantico: {
    bg: "#1a1014", card: "#2c1b22", borde: "#3d2630",
    acento: "#e8a0a8", dorado: "#d9b77e", texto: "#f5ece8", suave: "#bfa9ad",
  },
  elegante: {
    bg: "#0f1115", card: "#1a1d24", borde: "#2a2f3a",
    acento: "#c9a96e", dorado: "#e6d3a3", texto: "#f2f0eb", suave: "#a3a6ad",
  },
  esmeralda: {
    bg: "#0d1714", card: "#16241f", borde: "#24382f",
    acento: "#8fd3b6", dorado: "#e2c98c", texto: "#eef6f2", suave: "#9fb8ad",
  },
  claro: {
    bg: "#fbf6f2", card: "#ffffff", borde: "#ecdfd6",
    acento: "#c9677a", dorado: "#b08a4a", texto: "#3a2a2f", suave: "#8a767b",
  },
};

export function aplicarTema(nombre) {
  const t = TEMAS[nombre] || TEMAS.romantico;
  const r = document.documentElement.style;
  r.setProperty("--bg", t.bg);
  r.setProperty("--card", t.card);
  r.setProperty("--borde", t.borde);
  r.setProperty("--acento", t.acento);
  r.setProperty("--dorado", t.dorado);
  r.setProperty("--texto", t.texto);
  r.setProperty("--suave", t.suave);
}
