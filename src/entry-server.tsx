import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppContent from './AppContent';
import AppRoutesEager from './AppRoutesEager';

export { getPrerenderRoutes, getNotFoundRoute } from './lib/routeMeta';
export { renderSeoHead } from './lib/seo';

export function render(path: string): string {
  return renderToString(
    <StaticRouter location={path}>
      <AppContent>
        <AppRoutesEager />
      </AppContent>
    </StaticRouter>,
  );
}
