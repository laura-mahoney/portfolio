import { Link } from 'react-router';
import type { Project } from '../types/project';
import { Flow } from './Diagrams';
import { ScreenshotImage } from './ProjectMedia';

function CardMedia({ project }: { project: Project }) {
  const shot = project.screenshots?.[0];
  if (project.cardCrops) return project.cardCrops.map((crop) => <img key={crop.src} loading="lazy" {...crop} alt={crop.alt} />);
  if (shot) return <ScreenshotImage shot={shot} sizes="(min-width: 820px) 580px, 90vw" />;
  return project.cardSteps && <Flow steps={project.cardSteps} />;
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card" data-project={project.slug}>
      <div className="card-text">
        <h2>
          <Link to={`/projects/${project.slug}`}>{project.name}</Link>
        </h2>
        <p>{project.summary}</p>
        <p className="card-meta">
          {project.confirmedStack.slice(0, 4).join(', ')}
          <br />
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
      <div className={project.cardCrops ? 'card-media has-crops' : 'card-media'}>
        <CardMedia project={project} />
      </div>
    </article>
  );
}
