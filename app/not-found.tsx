import Link from "next/link";
export default function Missing() {
  return (
    <main className="wrap blocky">
      <h1>Page missing</h1>
      <Link href="/">Return home</Link>
    </main>
  );
}
