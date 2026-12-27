import { Link } from 'react-router';
import type { Project } from '../types/project';
import { Flow } from './Diagrams';
import { ScreenshotImage } from './ProjectMedia';

export function ProjectCard({ project }: { project: Project }) {
  const shot = project.screenshots?.[0];
  return (
    <article className={`card card-${project.slug}`}>
      <div className="card-media">
        {shot ? (
          <ScreenshotImage shot={shot} sizes="(min-width: 900px) 380px, 100vw" />
        ) : (
          project.cardSteps && <Flow steps={project.cardSteps} />
        )}
      </div>
      <h3>
        <Link to={`/projects/${project.slug}`}>{project.name}</Link>
      </h3>
      <p>{project.summary}</p>
      <p className="card-meta">{project.confirmedStack.slice(0, 4).join(', ')}</p>
      <p className="card-meta">{project.statusLabel}</p>
    </article>
  );
}
