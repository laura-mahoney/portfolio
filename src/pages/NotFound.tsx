import { Link } from 'react-router';

export function NotFound() {
  return (
    <section className="not-found wrap">
      <h1>This page doesn’t exist</h1>
      <p>The link may be out of date.</p>
      <Link className="button button-primary" to="/#work">
        See my work
      </Link>
    </section>
  );
}
