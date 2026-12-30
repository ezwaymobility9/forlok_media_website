import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero hero-page">
      <div className="wrap">
        <h1>This page doesn&apos;t exist.</h1>
        <p className="lead">The link may be old or mistyped.</p>
        <div className="actions">
          <Link className="button" href="/">Go to the home page</Link>
        </div>
      </div>
    </section>
  );
}
