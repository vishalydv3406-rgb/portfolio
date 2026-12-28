"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, ArrowUpRight } from "lucide-react";
import { work } from "./work";
export default function Knot() {
  const root = useRef<HTMLDivElement>(null),
    canvas = useRef<HTMLCanvasElement>(null);
  const [paused, pause] = useState(false);
  useEffect(() => {
    const container = root.current!,
      c = canvas.current!;
    const media = matchMedia("(min-width:761px)");
    let worker: Worker | undefined,
      visible = false;
    function sync() {
      const on = visible && media.matches && !document.hidden;
      container.classList.toggle("running", on);
      if (!on || worker || !window.OffscreenCanvas) return;
      worker = new Worker("/knot.js");
      worker.onmessage = ({ data }) => {
        c.getContext("2d")?.drawImage(data, 0, 0);
        data.close();
        container.classList.add("painted");
        worker?.terminate();
      };
      worker.postMessage(-1);
    }
    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    watch.observe(container);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      worker?.terminate();
      watch.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return (
    <div
      ref={root}
      className={"mesh" + (paused ? " paused" : "")}
      onPointerMove={(e) => {
        if (paused || e.pointerType !== "mouse") return;
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--tilt",
          ((e.clientX - b.left) / b.width - 0.5) * 16 + "deg",
        );
        e.currentTarget.style.setProperty(
          "--lift",
          ((e.clientY - b.top) / b.height - 0.5) * 18 + "px",
        );
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--tilt");
        e.currentTarget.style.removeProperty("--lift");
      }}
    >
      <div className="orbit">
        <canvas aria-hidden ref={canvas} width="1020" height="940" />
      </div>
      {["Applied AI", "Algorithms", "Backend"].map((s, i) => (
        <a key={s} href={work[i].href} className={"node n" + i}>
          <i />
          {s}
          <ArrowUpRight size={13} />
        </a>
      ))}
      <button
        className="pause"
        aria-label={paused ? "Play mesh" : "Pause mesh"}
        onClick={() => pause(!paused)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}
