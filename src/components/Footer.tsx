import { site } from '../content/site';

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <h2>Get in touch</h2>
        <p>Email me or find me on LinkedIn. My code is on GitHub.</p>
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
          © {site.year} {site.name}
        </p>
      </div>
    </footer>
  );
}
