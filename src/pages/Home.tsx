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
        <p className="hero-title">{site.title}</p>
        <div className="hero-side">
          <p>{site.intro}</p>
          <p className="actions">
            <Link className="button" to="/#work">
              Explore my work
            </Link>
            <a href={site.github}>GitHub</a>
          </p>
        </div>
      </section>

      <section id="work" aria-label="Work">
        <article className="featured">
          <div className="wrap">
            <div className="featured-head">
              <h2>{featuredProject.name}</h2>
              <div>
                <p className="featured-summary">{featuredProject.summary}</p>
                <p>
                  {featuredProject.statusLabel}. The foundations are built and tested, and the agent comes next.
                </p>
              </div>
            </div>
            <DiagramFigure diagram={featuredProject.diagram} />
            <Link className="button button-light" to={`/projects/${featuredProject.slug}`}>
              Read the Meridian case study
            </Link>
          </div>
        </article>

        <div className="wrap selected">
          <h2>More projects</h2>
          <div className="cards">
            {otherProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="about wrap">
        <h2>About</h2>
        <div className="about-body">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <section className="experience">
            <h3>
              {about.experience.role}, {about.experience.company}
            </h3>
            <p className="experience-dates">{about.experience.dates}</p>
            <ul className="plain-list">
              {about.experience.highlights.map((text) => (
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
