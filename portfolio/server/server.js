/**
 * Servidor Node.js (Express) do portfólio.
 * Serve o build do Angular (dist/portfolio/browser) com compressão, cache e
 * fallback para o index.html, e expõe /api/health para monitoramento.
 */
const path = require('node:path');
const fs = require('node:fs');
const express = require('express');
const compression = require('compression');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const DIST = path.resolve(__dirname, '..', 'dist', 'portfolio', 'browser');
const INDEX = path.join(DIST, 'index.html');

if (!fs.existsSync(INDEX)) {
  console.error('Build não encontrado em ' + DIST + '. Rode "npm run build" antes de iniciar o servidor.');
  process.exit(1);
}

const app = express();
app.disable('x-powered-by');
app.use(compression());

// cabeçalhos de segurança simples (sem depender de pacotes extras)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', uptime: Math.round(process.uptime()), time: new Date().toISOString() });
});

// arquivos com hash no nome (js/css) podem ficar em cache por um ano; o resto, por pouco tempo
app.use(
  express.static(DIST, {
    index: false,
    setHeaders(res, file) {
      if (/\.(js|css)$/.test(file) && /-[A-Z0-9]{8}\./.test(path.basename(file))) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (/\.(webp|png|ico|svg|woff2?)$/.test(file)) {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      } else {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  }),
);

// qualquer outra rota volta para o app (SPA)
app.get(/^(?!\/api\/).*/, (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(INDEX);
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'not_found' }));

const server = app.listen(PORT, HOST, () => {
  console.log('Portfólio no ar: http://localhost:' + PORT);
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => server.close(() => process.exit(0)));
}
