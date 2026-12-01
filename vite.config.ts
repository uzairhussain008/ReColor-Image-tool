import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { defineConfig, Plugin } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SUBPAGE_SLUGS = [
  'duotone-photo-effect',
  'private-image-color-changer',
  'photo-color-tint',
  'change-object-color-with-brush',
  'product-color-preview',
  'about',
  'contact',
  'privacy-policy',
];

function cleanUrlMpaPlugin(): Plugin {
  const rewriteCleanRoutes = (req: { url?: string }, _res: unknown, next: () => void) => {
    if (req.url) {
      const [pathname, search] = req.url.split('?');
      const normalized = pathname.replace(/\/+$/, '');
      const slug = normalized.startsWith('/') ? normalized.slice(1) : normalized;
      if (SUBPAGE_SLUGS.includes(slug)) {
        const target = `/${slug}/index.html`;
        if (fs.existsSync(path.resolve(__dirname, slug, 'index.html'))) {
          req.url = search ? `${target}?${search}` : target;
        }
      }
    }
    next();
  };

  return {
    name: 'clean-url-mpa-routing',
    configureServer(server) {
      server.middlewares.use(rewriteCleanRoutes);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteCleanRoutes);
    },
  };
}

export default defineConfig(() => {
  const rollupInputs: Record<string, string> = {
    main: path.resolve(__dirname, 'index.html'),
  };
  for (const slug of SUBPAGE_SLUGS) {
    rollupInputs[slug] = path.resolve(__dirname, slug, 'index.html');
  }

  return {
    plugins: [cleanUrlMpaPlugin(), react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      target: 'es2022',
      cssCodeSplit: true,
      minify: 'esbuild',
      assetsInlineLimit: 4096, // Inline small SVG/icons under 4KB to save roundtrips
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        input: rollupInputs,
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'vendor-react';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
