import { defineConfig } from 'vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
const root = new URL("../../..", import.meta.url).pathname.replace(/\/$/, "")
export default defineConfig({
  root: root + '/src/examples/_preview',
  resolve: { tsconfigPaths: true },
  server: { port: 3007, strictPort: true, fs: { allow: [root] } },
  cacheDir: '/private/tmp/claude-501/s/706048115860/scratchpad/vite-cache',
  plugins: [
    tailwindcss(),
    viteReact(),
    { name: 'watch-examples', configureServer: (server) => void server.watcher.add(root + '/src/examples') },
  ],
})
