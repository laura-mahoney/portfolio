import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { DiagramFigure } from '../components/Diagrams';
import { Looks } from '../components/Looks';
import { ScreenshotFigure } from '../components/ProjectMedia';
import { UserFlow } from '../components/UserFlow';
import { findProject, projects } from '../content/projects';
import { site } from '../content/site';
import { NotFound } from './NotFound';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cs-section">
      <h2>{title}</h2>
      <div className="cs-body">{children}</div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="plain-list">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export function ProjectPage() {
  const project = findProject(useParams().slug);
  if (!project) return <NotFound />;

  const { caseStudy: study, links } = project;
  const [cover, ...moreShots] = project.screenshots ?? [];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="case-study wrap">
      <Link className="back" to="/#work">
        All work
      </Link>
      <header className="cs-header">
        <div>
          <h1>{project.name}</h1>
          <p className="cs-summary">{project.summary}</p>
        </div>
        <dl className="cs-facts">
          <div>
            <dt>Type</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.statusLabel}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.confirmedStack.join(', ')}</dd>
          </div>
          {project.ai && (
            <div>
              <dt>AI models</dt>
              {project.ai.models.map((model) => (
                <dd key={model.name}>
                  {model.name}, for {model.use}
                </dd>
              ))}
            </div>
          )}
          {project.plannedStack && (
            <div>
              <dt>Planned, not built yet</dt>
              <dd>{project.plannedStack.join(', ')}</dd>
            </div>
          )}
          {links?.source && (
            <div>
              <dt>Code</dt>
              <dd>
                <a href={links.source}>View on GitHub</a>
              </dd>
            </div>
          )}
          {links?.liveDemo && (
            <div>
              <dt>Demo</dt>
              <dd>
                <a href={links.liveDemo}>Open the live app</a>
              </dd>
              <dd className="wake-note">{site.wakeNote}</dd>
            </div>
          )}
        </dl>
      </header>

      {cover && <ScreenshotFigure shot={cover} sizes="(min-width: 1160px) 1044px, 90vw" eager />}

      <Section title="The problem">
        <p>{study.problem}</p>
      </Section>
      {project.userFlow && (
        <>
          <Section title="How someone uses it">
            <p>{project.userFlow.intro}</p>
          </Section>
          <UserFlow steps={project.userFlow.steps} />
        </>
      )}
      {project.featureFlow && (
        <>
          <Section title={project.featureFlow.title}>
            <p>{project.featureFlow.intro}</p>
          </Section>
          <UserFlow steps={project.featureFlow.steps} />
        </>
      )}
      {project.otherFeatures && (
        <>
          <Section title={project.otherFeatures.title}>
            <dl className="looks-rules">
              {project.otherFeatures.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </Section>
          {project.otherFeatures.screenshots.map((shot) => (
            <ScreenshotFigure key={shot.src} shot={shot} sizes="(min-width: 1160px) 1044px, 90vw" />
          ))}
        </>
      )}
      <Section title="My part">
        <p>{study.contribution}</p>
      </Section>
      <Section title="How it works">
        <p>{study.architecture}</p>
      </Section>
      <DiagramFigure diagram={project.diagram} />
      {project.backendDiagram && <DiagramFigure diagram={project.backendDiagram} />}
      {project.looks && (
        <>
          <Section title={project.looks.title}>
            <dl className="looks-rules">
              {project.looks.rules.map((rule) => (
                <div key={rule.title}>
                  <dt>{rule.title}</dt>
                  <dd>{rule.detail}</dd>
                </div>
              ))}
            </dl>
          </Section>
          <Looks shots={project.looks.shots} caption={project.looks.caption} />
        </>
      )}

      <Section title="Decisions">
        {study.decisions.map((decision) => (
          <div className="decision" key={decision.title}>
            <h3>{decision.title}</h3>
            <p>{decision.choice}</p>
            <dl>
              <dt>Alternative</dt>
              <dd>{decision.alternative}</dd>
              <dt>Tradeoff</dt>
              <dd>{decision.tradeoff}</dd>
            </dl>
          </div>
        ))}
      </Section>

      {study.excerpt && (
        <Section title="In the code">
          <figure className="excerpt">
            {/* Focusable so keyboard users can scroll long lines. */}
            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
            <pre tabIndex={0} aria-label={`Code from ${study.excerpt.file}`}>
              <code>{study.excerpt.code}</code>
            </pre>
            <figcaption>
              <code>{study.excerpt.file}</code>. {study.excerpt.note}
            </figcaption>
          </figure>
        </Section>
      )}

      {moreShots.map((shot) => (
        <ScreenshotFigure key={shot.src} shot={shot} sizes="(min-width: 1160px) 1044px, 90vw" />
      ))}

      <Section title="What I’ve verified">
        <List items={study.evidence} />
      </Section>
      <Section title="Limitations">
        <List items={study.limitations} />
      </Section>
      <Section title="What’s next">
        <List items={study.nextSteps} />
      </Section>

      <nav className="cs-next" aria-label="More projects">
        <Link to={`/projects/${next.slug}`}>
          Next project: <strong>{next.name}</strong>
        </Link>
      </nav>
    </article>
  );
}
