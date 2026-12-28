import { Link } from 'react-router';
import type { Project } from '../types/project';
import { Placeholder } from './Placeholder';
import { ScreenshotImage } from './ProjectMedia';

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.screenshots?.[0];

  return (
    <article className="card">
      <div className="card-text">
        <h2>
          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
        </h2>
        <p>{project.summary}</p>
        <p className="card-meta">
          {project.confirmedStack.slice(0, 4).join(', ')}
          <br />
          {project.ai && (
            <>
              {project.ai.models.map((model) => model.name).join(', ')} ({project.ai.api})
              <br />
            </>
          )}
          {project.statusLabel}
        </p>
        <div className="card-actions">
          <span className="card-more" aria-hidden="true">
            View case study
          </span>
          {project.links?.liveDemo && (
            <a className="card-live" href={project.links.liveDemo} aria-label={`Open the live app: ${project.name}`}>
              Open the live app
            </a>
          )}
        </div>
      </div>
      <div className="card-media">
        {cover ? (
          <ScreenshotImage shot={cover} sizes="(min-width: 820px) 580px, 90vw" />
        ) : (
          <Placeholder />
        )}
      </div>
    </article>
  );
}
