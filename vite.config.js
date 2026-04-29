import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
    proxy: {
      '/api/webhooks': {
        target: 'https://fusion-ai-api.medifus.dev',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/webhooks/, '/webhooks'),
      },
    },
  },
});
