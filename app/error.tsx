"use client";
export default function ErrorView({ reset }: { reset: () => void }) {
  return (
    <main className="wrap blocky">
      <h2>Couldn’t load this page.</h2>
      <button onClick={reset}>Try again</button>
    </main>
  );
}
