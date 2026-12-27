"use client";
import { useEffect, useRef, useState } from "react";
import p from "../data/profile.json";
export default function Knot() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, set] = useState(-1);
  useEffect(() => {
    const c = canvas.current!,
      ctx = c.getContext("2d")!;
    if (!ctx || typeof OffscreenCanvas === "undefined") return;
    const media = matchMedia("(min-width:761px)");
    let activeWorker: Worker | undefined;
    function draw() {
      activeWorker?.terminate();
      if (!media.matches) return;
      const worker = new Worker("/knot.js");
      worker.onmessage = ({ data }) => {
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.drawImage(data, 0, 0);
        data.close();
        worker.terminate();
      };
      activeWorker = worker;
      worker.postMessage(active);
    }
    draw();
    media.addEventListener("change", draw);
    return () => {
      media.removeEventListener("change", draw);
      activeWorker?.terminate();
    };
  }, [active]);
  return (
    <div
      className="knot"
      onPointerMove={(e) => {
        if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--turn",
          ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg",
        );
      }}
      onMouseLeave={(e) => {
        set(-1);
        e.currentTarget.style.removeProperty("--turn");
      }}
    >
      <canvas ref={canvas} width="1020" height="940" aria-hidden="true" />
      {["Applied AI", "Algorithms", "Data science"].map((s, i) => (
        <a
          key={s}
          className={"node n" + i}
          onFocus={() => set(i)}
          onBlur={() => set(-1)}
          onMouseEnter={() => set(i)}
          href={"/projects/" + p.projects[i].repo}
        >
          <i />
          {active === i ? p.projects[i].title : s}
        </a>
      ))}
    </div>
  );
}
