import { Link } from 'react-router';
import { site } from '../content/site';

export function Header() {
  return (
    <header className="site-header wrap">
      <div>
        <Link className="wordmark" to="/">
          {site.name}
        </Link>
        <p className="role">{site.role}</p>
      </div>
      <nav aria-label="Main">
        <Link to="/#work">Work</Link>
        <Link to="/#about">About</Link>
        <Link to="/#contact">Contact</Link>
        <a className="nav-github" href={site.github}>
          GitHub
        </a>
      </nav>
    </header>
  );
}
