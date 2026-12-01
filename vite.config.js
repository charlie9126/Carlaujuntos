import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" hace que la página funcione en cualquier carpeta,
// por ejemplo https://usuario.github.io/nombre-del-repo/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
});
