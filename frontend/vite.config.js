import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Open the app in Google Chrome when the dev server starts (`npm start` in the root,
// or `npm run dev -- --open`). Set BROWSER yourself to use another browser.
if (!process.env.BROWSER) {
  process.env.BROWSER =
    process.platform === 'win32' ? 'chrome' : process.platform === 'darwin' ? 'google chrome' : 'google-chrome';
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
    // Forward API calls to the backend. Photos and the video are served from public/media.
    proxy: {
      '/api': { target: 'http://localhost:5050', changeOrigin: true }
    }
  }
});
