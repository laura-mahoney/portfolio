import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { projects } from './content/projects';

export { pageMeta } from './content/meta';
export { site } from './content/site';

export const routes = ['/', ...projects.map((p) => `/projects/${p.slug}`)];

export const render = (path: string) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>,
  );
