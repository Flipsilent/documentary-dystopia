import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base: './' — сборка открывается с любого адреса (GitHub Pages, зеркало, локальный файл-сервер).
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    environment: 'node',
  },
});
