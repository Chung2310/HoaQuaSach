import './env.js';
import { createServer } from 'node:http';
import { parseArgs } from 'node:util';
import { dirname } from 'node:path';

const { values } = parseArgs({ options: {
  dev: { type: 'boolean', default: false },
  port: { type: 'string', short: 'p' },
  hostname: { type: 'string', short: 'H' },
} });
const port = Number(values.port ?? process.env.PORT ?? 9002);
const hostname = values.hostname ?? '0.0.0.0';
process.env.NODE_ENV ??= values.dev ? 'development' : 'production';

const { default: next } = await import('next');
const { app: api } = await import('./index.js');
const server = createServer();
const frontend = next({
  dev: values.dev, turbopack: values.dev, hostname, port, httpServer: server,
  dir: dirname(import.meta.dirname),
});
await frontend.prepare();
const render = frontend.getRequestHandler();
server.on('request', (req, res) => {
  const path = req.url.split('?', 1)[0];
  if (path === '/api' || path.startsWith('/api/')) {
    api(req, res);
    return;
  }
  render(req, res).catch(error => {
    console.error(error);
    if (!res.headersSent) res.statusCode = 500;
    res.end();
  });
});
server.listen(port, hostname, () => console.log(`Shop listening on http://${hostname}:${port}`));
