import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppContent from './AppContent';
import AppRoutes from './AppRoutes';

export { getPrerenderRoutes, getNotFoundRoute } from './lib/prerenderRoutes';
export { renderSeoHead } from './lib/seo';

export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const stream = renderToPipeableStream(
      <StaticRouter location={path}>
        <AppContent>
          <AppRoutes />
        </AppContent>
      </StaticRouter>,
      {
        onAllReady() {
          const chunks: Buffer[] = [];
          stream.pipe(
            new Writable({
              write(chunk, _encoding, callback) {
                chunks.push(Buffer.from(chunk));
                callback();
              },
              final(callback) {
                resolve(Buffer.concat(chunks).toString('utf8'));
                callback();
              },
            }),
          );
        },
        onShellError: reject,
        onError: reject,
      },
    );
  });
}
