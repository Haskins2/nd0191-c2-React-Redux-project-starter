import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className="card not-found">
      <h1>404</h1>
      <p>Sorry, we couldn&apos;t find that page or poll.</p>
      <Link className="button" to="/">
        Back to home
      </Link>
    </section>
  );
}
