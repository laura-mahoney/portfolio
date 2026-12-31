import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { Glitter } from '../components/Glitter';
import { Icon, type IconName } from '../components/Icon';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../content/projects';
import { about, site } from '../content/site';

type AboutRowProps = { icon: IconName; title: string; role?: string; dates?: string; children: ReactNode };

function AboutRow({ icon, title, role, dates, children }: AboutRowProps) {
  return (
    <section className="about-row">
      <div className="about-head">
        <span className="icon-tile">
          <Icon name={icon} />
        </span>
        <div>
          <h3>{title}</h3>
          {role && <p className="about-role">{role}</p>}
          {dates && <p className="about-dates">{dates}</p>}
        </div>
      </div>
      <div className="about-detail">{children}</div>
    </section>
  );
}

function Entries({ entries }: { entries: { title: string; detail: string }[] }) {
  return (
    <ul className="entries">
      {entries.map((entry) => (
        <li key={entry.title}>
          <h4>{entry.title}</h4>
          <p>{entry.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function Home() {
  // Only the page someone lands on has this key, so moving around the site doesn't replay the shimmer.
  const landed = useLocation().key === 'default';

  return (
    <>
      <section className="hero wrap">
        <h1 className={landed ? 'shimmer' : undefined}>
          {site.statement}
          {landed && <Glitter />}
        </h1>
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
        <p className="wake-note">{site.wakeNote}</p>
        <div className="cards">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="about" className="about wrap">
        <div className="about-row about-intro">
          <h2>About</h2>
          <div>
            <p className="about-lead">{about.lead}</p>
            <p className="about-approach">{about.approach}</p>
          </div>
        </div>

        <ul className="skills">
          {about.skills.map((skill) => (
            <li key={skill.area}>
              <Icon name={skill.icon} />
              <h3>{skill.area}</h3>
              <p>{skill.items}</p>
            </li>
          ))}
        </ul>

        {about.experience.map((job) => (
          <AboutRow key={job.company} icon={job.icon} title={job.company} role={job.role} dates={job.dates}>
            <Entries entries={job.highlights} />
          </AboutRow>
        ))}
        <AboutRow icon="cap" title="Education">
          <Entries entries={about.education} />
        </AboutRow>
        <AboutRow icon="wave" title="Outside of work">
          <p>{about.personal}</p>
        </AboutRow>
      </section>
    </>
  );
}
