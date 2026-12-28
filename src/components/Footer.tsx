import { useSyncExternalStore } from 'react';
import { site } from '../content/site';

const neverChanges = () => () => {};
/** The built page says `site.year`, then the visitor's browser updates it. */
const useYear = () =>
  useSyncExternalStore(
    neverChanges,
    () => new Date().getFullYear(),
    () => site.year,
  );

export function Footer() {
  const year = useYear();
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <ul className="contact-links">
          <li>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <a href={site.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
        </ul>
        <p className="copyright">
          © {year} {site.name}
        </p>
      </div>
    </footer>
  );
}
