import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

function uploadPlugin() {
  return {
    name: 'upload-plugin',
    configureServer(server) {
      server.middlewares.use('/api/upload', async (req, res) => {
        if (req.method === 'POST') {
          const chunks: Buffer[] = [];

          req.on('data', (chunk) => {
            chunks.push(chunk);
          });

          req.on('end', () => {
            try {
              const buffer = Buffer.concat(chunks);
              const boundary = req.headers['content-type']?.split('boundary=')[1];

              if (!boundary) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'No boundary found' }));
                return;
              }

              const parts = buffer.toString('binary').split('--' + boundary);
              let imageData = '';
              let fileName = '';

              for (const part of parts) {
                if (part.includes('Content-Disposition')) {
                  const nameMatch = part.match(/name="([^"]+)"/);
                  const filenameMatch = part.match(/filename="([^"]+)"/);

                  if (nameMatch && nameMatch[1] === 'fileName') {
                    const content = part.split('\r\n\r\n')[1].split('\r\n')[0];
                    fileName = content;
                  } else if (nameMatch && nameMatch[1] === 'image' && filenameMatch) {
                    const contentStart = part.indexOf('\r\n\r\n') + 4;
                    const contentEnd = part.lastIndexOf('\r\n');
                    imageData = part.substring(contentStart, contentEnd);
                  }
                }
              }

              if (!fileName || !imageData) {
                res.statusCode = 400;
                res.end(JSON.stringify({ error: 'Missing file data' }));
                return;
              }

              const publicDir = path.join(process.cwd(), 'public', 'uploads');
              if (!fs.existsSync(publicDir)) {
                fs.mkdirSync(publicDir, { recursive: true });
              }

              const filePath = path.join(publicDir, fileName);
              fs.writeFileSync(filePath, imageData, 'binary');

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ url: `/uploads/${fileName}` }));
            } catch (error) {
              console.error('Upload error:', error);
              res.statusCode = 500;
              res.end(JSON.stringify({ error: 'Upload failed' }));
            }
          });
        } else {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method not allowed' }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), uploadPlugin()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    outDir: 'dist',
    sourcemap: false, // Disable sourcemaps for production
    minify: 'esbuild',
    target: 'esnext',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          supabase: ['@supabase/supabase-js'],
          ui: ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  preview: {
    port: 3000,
    host: true,
  },
});
