import Link from "next/link";

export default function NotFound() {
  return (
    <section className="splash">
      <div className="splash-inner">
        <h1 className="splash-title">Page not found</h1>
        <div className="splash-buttons">
          <Link className="button" href="/work">View my work</Link>
        </div>
      </div>
    </section>
  );
}
