import { Link } from 'react-router';
import type { Project } from '../types/project';
import { Placeholder } from './Placeholder';
import { ScreenshotImage } from './ProjectMedia';

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.screenshots?.[0];

  return (
    <article className="card">
      <div className="card-text">
        <div className="card-main">
          <h2>
            <Link to={`/projects/${project.slug}`}>{project.name}</Link>
          </h2>
          <p>{project.summary}</p>
        </div>
        <div className="card-side">
          <p className="card-hood">
            <strong>Under the hood</strong>
            {project.underTheHood}
          </p>
          <ul className="tags" aria-label="Built with">
            {(project.cardStack ?? project.confirmedStack.slice(0, 4)).map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
            {project.ai &&
              [project.ai.api, ...project.ai.models.map((model) => model.name)].map((name) => (
                <li key={name} className="tag-ai">
                  {name}
                </li>
              ))}
          </ul>
          <p className="card-meta">{project.statusLabel}</p>
        </div>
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
          <ScreenshotImage shot={cover} sizes="(min-width: 1100px) 910px, 90vw" />
        ) : (
          <Placeholder />
        )}
      </div>
    </article>
  );
}
