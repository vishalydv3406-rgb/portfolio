"use client";
import { useState } from "react";
export default function Flow({ steps }: { steps: string[][] }) {
  const [i, set] = useState(0);
  return (
    <div className="flow">
      <div className="tags">
        {steps.map(([name], j) => (
          <button key={name} aria-pressed={i === j} onClick={() => set(j)}>
            {j + 1} → {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{steps[i][1]}</p>
    </div>
  );
}
