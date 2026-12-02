import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project from /Mool-ai-assistant/.
export default defineConfig({
  base: '/Mool-ai-assistant/',
  plugins: [react()],
});
