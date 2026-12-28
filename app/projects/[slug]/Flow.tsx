"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
export default function Flow({ steps }: { steps: string[][] }) {
  const [i, set] = useState(0);
  return (
    <div className="flow">
      <div role="group" aria-label="Select a stage in the data flow">
        {steps.map(([name], j) => (
          <button key={name} aria-pressed={j === i} onClick={() => set(j)}>
            <small>0{j + 1}</small>
            {name}
            {j < steps.length - 1 && <ArrowRight size={17} />}
          </button>
        ))}
      </div>
      <p aria-live="polite">{steps[i][1]}</p>
    </div>
  );
}
