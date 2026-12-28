import { Link } from 'react-router';
import type { Project } from '../types/project';
import { Flow } from './Diagrams';
import { ScreenshotImage } from './ProjectMedia';

export function ProjectCard({ project }: { project: Project }) {
  const shot = project.screenshots?.find((s) => s.onCard) ?? project.screenshots?.[0];
  return (
    <article className="card">
      <div className="card-media">
        {shot ? (
          <ScreenshotImage shot={shot} sizes="(min-width: 820px) 580px, 90vw" />
        ) : (
          project.cardSteps && <Flow steps={project.cardSteps} />
        )}
      </div>
      <div className="card-text">
        <h2>
          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
        </h2>
        <p>{project.summary}</p>
        <p className="card-meta">
          {project.confirmedStack.slice(0, 4).join(', ')}. {project.statusLabel}
        </p>
      </div>
    </article>
  );
}
