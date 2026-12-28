import Link from "next/link";
export default function Missing() {
  return (
    <main id="main" className="wrap detail">
      <div className="eyebrow">404</div>
      <h1>Page not found</h1>
      <p>
        This link may have moved. Browse the project index or return to the
        homepage.
      </p>
      <div className="links">
        <Link href="/#projects">Projects →</Link>
        <Link href="/">Home</Link>
      </div>
    </main>
  );
}
