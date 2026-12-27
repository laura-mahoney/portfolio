import { projects } from './projects';
import { site } from './site';

export function pageMeta(path: string): { title: string; description: string } {
  const clean = path.replace(/\/+$/, '') || '/';
  if (clean === '/') return { title: `${site.name} | ${site.title}`, description: site.description };
  const project = projects.find((p) => clean === `/projects/${p.slug}`);
  if (project) return { title: `${project.name} | ${site.name}`, description: project.summary };
  return { title: `Page not found | ${site.name}`, description: site.description };
}
