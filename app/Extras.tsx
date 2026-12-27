"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
export function Progress() {
  return <div className="reading" aria-hidden="true" />;
}
export function Resume() {
  const ref = useRef<HTMLDialogElement>(null);
  const [show, set] = useState(false);
  return (
    <>
      <button
        className="button"
        onClick={() => {
          set(true);
          ref.current?.showModal();
        }}
      >
        Preview résumé
      </button>
      <dialog
        className="wide"
        ref={ref}
        aria-label="Résumé preview"
        onClose={() => set(false)}
      >
        <div className="bar">
          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            Open PDF ↗
          </a>
          <button
            aria-label="Close preview"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
        </div>
        {show && <iframe title="Public résumé PDF" src="/resume.pdf" />}
      </dialog>
    </>
  );
}
export function Print() {
  return (
    <button className="button" onClick={() => window.print()}>
      Print profile
    </button>
  );
}
export function Gallery({ slug }: { slug: string }) {
  const modal = useRef<HTMLDialogElement>(null),
    [index, pick] = useState(0);
  const files =
    slug === "movie-rec"
      ? ["archive.webp", "personal.webp", "planner.webp"]
      : slug === "vishal-stock-market-analyzer"
        ? ["stock.png"]
        : [];
  if (!files.length) return null;
  const labels =
    files.length === 1
      ? ["Forecast evaluation"]
      : ["Archive", "Personal picks", "Movie planner"];
  const controls = (
    <div className="tags">
      {files.map((file, i) => (
        <button key={file} aria-pressed={i === index} onClick={() => pick(i)}>
          {labels[i]}
        </button>
      ))}
    </div>
  );
  const photo = (
    <Image
      unoptimized
      alt={labels[index] + " screenshot"}
      width={1300}
      height={899}
      src={"/" + files[index]}
    />
  );
  return (
    <section className="gallery">
      <div className="bar">
        {controls}
        <button
          aria-label="Full screen gallery"
          onClick={() => modal.current?.showModal()}
        >
          <Maximize2 />
        </button>
      </div>
      {photo}
      <dialog aria-label="Full screen gallery" className="wide" ref={modal}>
        <div className="bar">
          {controls}
          <button
            aria-label="Close gallery"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        {photo}
      </dialog>
    </section>
  );
}
