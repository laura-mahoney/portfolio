import { Link } from 'react-router';
import { DiagramFigure } from '../components/Diagrams';
import { ProjectCard } from '../components/ProjectCard';
import { featuredProject, otherProjects } from '../content/projects';
import { about, site } from '../content/site';

export function Home() {
  return (
    <>
      <section className="hero wrap">
        <h1>{site.statement}</h1>
        <p>{site.intro}</p>
        <div className="actions">
          <Link className="button button-primary" to="/#work">
            See my work
          </Link>
          <a className="button" href={site.github}>
            GitHub
          </a>
          <a className="button" href={site.linkedin}>
            LinkedIn
          </a>
        </div>
        <dl className="hero-facts">
          {site.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="work" className="wrap" aria-label="Work">
        <article className="featured">
          <div className="featured-head">
            <h2>{featuredProject.name}</h2>
            <div>
              <p className="featured-summary">{featuredProject.summary}</p>
              <p className="card-meta">
                {featuredProject.statusLabel}. {featuredProject.confirmedStack.slice(0, 3).join(', ')}
              </p>
            </div>
          </div>
          <DiagramFigure diagram={featuredProject.diagram} />
          <Link className="button" to={`/projects/${featuredProject.slug}`}>
            Read the Meridian case study
          </Link>
        </article>

        <div className="cards">
          {otherProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="about" className="about wrap">
        <h2>About</h2>
        <div className="about-body">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {about.experience.map((job) => (
            <section className="experience" key={job.company}>
              <h3>
                {job.role}, {job.company}
              </h3>
              <p className="experience-dates">{job.dates}</p>
              <ul className="plain-list">
                {job.highlights.map((text) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            </section>
          ))}
          <section className="experience">
            <h3>Education</h3>
            <ul className="plain-list education">
              {about.education.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </section>
          <dl>
            {about.skills.map((skill) => (
              <div key={skill.area}>
                <dt>{skill.area}</dt>
                <dd>{skill.items}</dd>
              </div>
            ))}
          </dl>
          <p>{about.personal}</p>
        </div>
      </section>
    </>
  );
}
