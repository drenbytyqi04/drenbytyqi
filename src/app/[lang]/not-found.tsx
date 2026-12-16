import Link from "next/link";

export default function NotFound() {
  return (
    <main className="nf404 wrap">
      <h1>
        <span className="sl" aria-hidden="true" />
        404
      </h1>
      <p className="mono">Faqja nuk u gjet · Page not found</p>
      <Link className="pill" href="/" style={{ justifySelf: "center" }}>
        Ballina · Home
      </Link>
    </main>
  );
}
