// Функція defineConfig допомагає правильно записати налаштування Vite.
import { defineConfig } from "vite";
// Плагін, який вчить Vite розуміти React і розмітку JSX.
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Підключаємо плагін React до Vite.
  plugins: [react()],
});