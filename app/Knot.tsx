"use client";
import { useEffect, useRef, useState } from "react";
import p from "../data/profile.json";
export default function Knot() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, set] = useState(-1);
  useEffect(() => {
    const c = canvas.current!,
      ctx = c.getContext("2d")!;
    const worker = new Worker("/knot.js");
    worker.onmessage = ({ data }) => {
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(data, 0, 0);
      data.close();
    };
    worker.postMessage(active);
    return () => worker.terminate();
  }, [active]);
  return (
    <div className="knot" onMouseLeave={() => set(-1)}>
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
