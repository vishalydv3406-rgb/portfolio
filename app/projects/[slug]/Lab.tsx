"use client";
import { useRef, useState } from "react";
import results from "../../../data/results.json";
type Rows = [string, string][];
function Choices({
  items,
  value,
  onPick,
}: {
  items: string[];
  value: number;
  onPick: (i: number) => void;
}) {
  return (
    <div className="tags">
      {items.map((x, i) => (
        <button key={x} aria-pressed={value === i} onClick={() => onPick(i)}>
          {x}
        </button>
      ))}
    </div>
  );
}
function Reader({ papers = false }: { papers?: boolean }) {
  const docs: Rows = papers
    ? [
        [
          "Paper A · p. 2",
          "Keyword search matches exact terms such as model numbers.",
        ],
        [
          "Paper B · p. 4",
          "Vector search retrieves similar meanings even when a query uses different terms.",
        ],
        [
          "Paper B · p. 7",
          "Combining two rankings can improve recall when keywords are sparse.",
        ],
      ]
    : [
        [
          "Graph notes · §1",
          "Breadth-first search (BFS) uses a queue and visits vertices in increasing order of distance.",
        ],
        [
          "Graph notes · §2",
          "Multi-source BFS starts every source at distance zero. Each unweighted edge adds one to the distance.",
        ],
        [
          "Graph notes · §3",
          "Dijkstra’s algorithm handles nonnegative edge weights using a priority queue.",
        ],
      ];
  const [q, set] = useState(
    papers ? "search" : "How does multi-source BFS start?",
  );
  const words = (s: string) =>
    s
      .toLowerCase()
      .match(/[a-z]{3,}/g)
      ?.filter(
        (w) =>
          ![
            "how",
            "what",
            "does",
            "the",
            "are",
            "and",
            "for",
            "can",
            "with",
            "why",
            "use",
            "which",
          ].includes(w),
      ) ?? [];
  const hits = docs
    .map(([ref, body]) => ({
      ref,
      body,
      n: words(q).filter((w) => words(body).includes(w)).length,
    }))
    .filter((h) => h.n)
    .sort((a, b) => b.n - a.n);
  return (
    <>
      <details>
        <summary>Read the sample {papers ? "papers" : "lecture notes"}</summary>
        {docs.map(([ref, line]) => (
          <p key={ref}>
            {ref} · {line}
          </p>
        ))}
      </details>
      <label>
        {papers ? "Search both papers" : "Ask the notes"}
        <input
          value={q}
          onChange={(e) => set(e.target.value)}
          maxLength={160}
        />
      </label>
      <Choices
        items={
          papers
            ? ["search", "recall", "keywords"]
            : ["multi-source BFS", "edge weights", "recursion"]
        }
        value={(papers
          ? ["search", "recall", "keywords"]
          : ["multi-source BFS", "edge weights", "recursion"]
        ).indexOf(q)}
        onPick={(i) =>
          set(
            (papers
              ? ["search", "recall", "keywords"]
              : ["multi-source BFS", "edge weights", "recursion"])[i],
          )
        }
      />
      <div aria-live="polite">
        {hits.length
          ? hits.slice(0, papers ? 3 : 1).map((h) => (
              <blockquote key={h.ref}>
                {h.body}
                <small>{h.ref}</small>
              </blockquote>
            ))
          : "No matching passage. Try another term."}
      </div>
      <small>
        Local keyword retrieval from illustrative text. Answers quote the
        matching passages.
      </small>
    </>
  );
}
const films = [
  ["Orbit", 92, 8, "Sci-fi"],
  ["Blue Hour", 78, 7, "Drama"],
  ["Signal", 108, 9, "Sci-fi"],
  ["Northbound", 117, 10, "Drama"],
  ["Pulsar", 64, 6, "Sci-fi"],
] as const;
function Cinema() {
  const [min, set] = useState(190),
    [genre, pick] = useState(0);
  const options = films.filter(
    (f) => !genre || f[3] === ["All genres", "Sci-fi", "Drama"][genre],
  );
  const pairs = options
    .flatMap((a, i) =>
      options.slice(i + 1).map((b) => ({
        title: a[0] + " + " + b[0],
        total: a[1] + b[1] + 10,
        score: a[2] + b[2],
      })),
    )
    .filter((d) => d.total <= min)
    .sort((a, b) => b.score - a.score || a.total - b.total);
  return (
    <>
      <Choices
        items={["All genres", "Sci-fi", "Drama"]}
        value={genre}
        onPick={pick}
      />
      <label>
        Time budget · {min} min
        <input
          type="range"
          min={120}
          max={260}
          step={5}
          value={min}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <small>
        Best two-film combination including a 10-minute break. Fictional titles
        and scores.
      </small>
      <blockquote aria-live="polite">
        {pairs.length ? (
          <>
            {pairs[0].title}
            <small>
              {pairs[0].total} min · {min - pairs[0].total} min spare ·{" "}
              {pairs[0].score}/20 points
            </small>
          </>
        ) : (
          "No pair fits. Increase the budget or widen the genre."
        )}
      </blockquote>
      {options.map((f) => (
        <div key={f[0]} className="labrow">
          <b>{f[0]}</b>
          <span>
            {f[1]} min · {f[2]}/10
          </span>
        </div>
      ))}
    </>
  );
}
function Hiring() {
  const [stage, set] = useState(0),
    [note, say] = useState("");
  const steps = ["Submitted", "Screening", "Interview", "Offer"];
  return (
    <>
      <p>Sample application · Backend intern</p>
      <ol className="pipeline">
        {steps.map((s, i) => (
          <li key={s} data-done={stage > i}>
            {s}
          </li>
        ))}
      </ol>
      <div className="tags">
        <button
          onClick={() => {
            say(
              stage
                ? "Duplicate blocked for this candidate and job."
                : "Application recorded.",
            );
            if (!stage) set(1);
          }}
        >
          Apply
        </button>
        <button
          disabled={!stage || stage === 4}
          onClick={() => {
            say("Recruiter moved the candidate to " + steps[stage] + ".");
            set(stage + 1);
          }}
        >
          Advance
        </button>
        <button
          onClick={() => {
            set(0);
            say("");
          }}
        >
          Reset
        </button>
      </div>
      <output>{note || "Apply twice to try the duplicate check."}</output>
    </>
  );
}
function Forecast() {
  const [index, set] = useState(0);
  const row = results[index],
    names = ["Persistence", "Random forest", "XGBoost", "Adaptive multimodal"];
  const values = row.slice(5).map(Number);
  return (
    <>
      <label>
        Stock · lookback · horizon
        <select value={index} onChange={(e) => set(+e.target.value)}>
          {results.map(([ticker, w, h], i) => (
            <option value={i} key={i}>
              {ticker} · {w} days · {h} days
            </option>
          ))}
        </select>
      </label>
      <p>
        {row[3]} to {row[4]} · Forecast error, lower is better
      </p>
      {names.map((n, i) => (
        <div key={n}>
          <div className="labrow">
            <span>{n}</span>
            <b>{values[i].toFixed(4)}</b>
          </div>
          <div
            className="stripe"
            style={{ width: (values[i] / Math.max(...values)) * 100 + "%" }}
          />
        </div>
      ))}
      <small>
        Four methods from the historical evaluation.{" "}
        <a href="https://github.com/vishalydv3406-rgb/vishal-stock-market-analyzer/blob/main/results/summary.csv">
          View source data ↗
        </a>
      </small>
    </>
  );
}
function Packet() {
  const [field, pick] = useState(0);
  const fields = [
    ["Version & size", "45", "IPv4 · 20-byte header"],
    ["Service", "00", "Default service"],
    ["Length", "00 1C", "28 bytes including payload"],
    ["ID", "00 01", "Datagram 1"],
    ["Flags", "00 00", "Unfragmented"],
    ["TTL", "40", "64 hops"],
    ["Protocol", "11", "UDP"],
    ["Header check", "8E 99", "Checksum field"],
    ["Source", "C0 00 02 01", "192.0.2.1"],
    ["Destination", "C6 33 64 02", "198.51.100.2"],
  ];
  return (
    <>
      <p>Choose bytes in this illustrative IPv4 header.</p>
      <Choices items={fields.map((x) => x[1])} value={field} onPick={pick} />
      <blockquote>
        {fields[field][0]}
        <small>{fields[field][2]}</small>
      </blockquote>
    </>
  );
}
function Chat() {
  const [history, add] = useState<string[]>([]),
    [delay, toggle] = useState(false);
  return (
    <>
      <div className="labrow">
        <b>Device A</b>
        <b>Device B</b>
      </div>
      {history.map((msg, i) => (
        <div key={i} className="labrow">
          <span>{msg}</span>
          <span>
            {delay && i === history.length - 1 ? "Pending" : "Received ✓"}
          </span>
        </div>
      ))}
      <div className="tags">
        <button
          onClick={() =>
            add(
              [
                ...history,
                ["Hello!", "Ready?", "See you soon."][history.length % 3],
              ].slice(-4),
            )
          }
        >
          Send sample
        </button>
        <button aria-pressed={delay} onClick={() => toggle(!delay)}>
          {delay ? "Release receipt" : "Delay receipt"}
        </button>
        <button
          onClick={() => {
            toggle(false);
            add([]);
          }}
        >
          Reset
        </button>
      </div>
      <small>
        Only the latest receipt is simulated. No data leaves this page.
      </small>
    </>
  );
}
function Board() {
  const [paths, set] = useState<string[]>([]),
    [color, choose] = useState(0);
  const pen = useRef(false),
    colors = ["#8263ef", "#098676", "#de6147"];
  function point(e: React.PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return (
      Math.round(((e.clientX - r.left) * 600) / r.width) +
      "," +
      Math.round(((e.clientY - r.top) * 200) / r.height)
    );
  }
  return (
    <>
      <Choices
        items={["Violet", "Teal", "Coral"]}
        value={color}
        onPick={choose}
      />
      <svg
        aria-label="Draw on the local sample board"
        viewBox="0 0 600 200"
        className="board"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          pen.current = true;
          set((old) => [...old, colors[color] + "M" + point(e) + "l.1,.1"]);
        }}
        onPointerMove={(e) => {
          if (pen.current) {
            const pos = point(e);
            set((old) =>
              old.length ? [...old.slice(0, -1), old.at(-1) + "L" + pos] : old,
            );
          }
        }}
        onLostPointerCapture={() => (pen.current = false)}
        onPointerUp={() => (pen.current = false)}
      >
        {paths.map((v, i) => (
          <path
            key={i}
            d={v.slice(7)}
            stroke={v.slice(0, 7)}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        ))}
      </svg>
      <div className="tags">
        <button
          onClick={() =>
            set([...paths, colors[color] + "M220,100 l80,-60 80,60 -80,60 Z"])
          }
        >
          Add diamond
        </button>
        <button onClick={() => set(paths.slice(0, -1))}>Undo</button>
        <button onClick={() => set([])}>Clear</button>
      </div>
      <small>
        Local drawing only. Collaboration comes from the original whiteboard.
      </small>
    </>
  );
}
function Replay() {
  const [rate,set]=useState(6);
  const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
  const payout=50000-500*rate;
  return <>
    <p>INV-1001 · ₹50,000 invoiced · ₹45,000 received</p>
    <label>Commission {rate}%<input type="range" min="0" max="12" value={rate} onChange={e=>set(+e.target.value)}/></label>
    <output>Expected {money(payout)} · {money(Math.abs(payout-45000))} {payout>=45000?"shortfall":"overpayment"}</output>
    <div className="tags"><button onClick={()=>set(6)}>Original 6%</button><button onClick={()=>set(8)}>Replay at 8%</button></div>
  </>;
}
function Transcript(){
  const [value,set]=useState("send the voice");
  const ref=["send","the","invoice"];
  const words=value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let row=Array.from({length:words.length+1},(_,i)=>i);
  ref.forEach((word,i)=>{
    const next=[i+1];
    words.forEach((w,j)=>next.push(Math.min(next[j]+1,row[j+1]+1,row[j]+Number(word!==w))));
    row=next;
  });
  const edits=row[words.length];
  return <>
    <p>Reference · send the invoice</p>
    <label>Transcript<input type="text" maxLength={120} value={value} onChange={e=>set(e.target.value)}/></label>
    <output>{edits} word edits · {Math.round(edits/3*100)}% word error rate</output>
    <div className="tags"><button onClick={()=>set("send the invoice")}>Correct transcript</button><button onClick={()=>set("send invoice")}>Drop a word</button></div>
  </>;
}
function Practice(){
  const [value,set]=useState("Use a hash map");
  const [answer,submit]=useState(value);
  return <>
    <p>How would you find a pair of numbers that sum to a target?</p>
    <label>Try a keyword-based follow-up<input type="text" maxLength={200} value={value} onChange={e=>set(e.target.value)}/></label>
    <button onClick={()=>submit(value)}>Ask follow-up</button>
    <output>{/hash|map|dictionary/i.test(answer)?"How much extra space does the map need?":/sort|pointer/i.test(answer)?"How would you preserve original indices after sorting?":"What is the time complexity of your approach?"}</output>
  </>;
}
const demos: Record<string, React.ComponentType> = {
  marginlens: Replay, vaaniai: Transcript, interviewforge: Practice,
  "text-to-learn": Reader,
  "movie-rec": Cinema,
  "java-hireai-portal": Hiring,
  "vishal-stock-market-analyzer": Forecast,
  "scholarmind-research-assistant": () => <Reader papers />,
  "vishal-packet-inspector": Packet,
  cipherlane: Chat,
  "inkflow-whiteboard": Board,
};
export default function Lab({ slug }: { slug: string }) {
  const Demo = demos[slug];
  return Demo ? (
    <section id="playground" className="surface lab">
      <div className="eyebrow">
        {slug === "vishal-stock-market-analyzer"
          ? "Historical results"
          : "Interactive sample · local simulation"}
      </div>
      <Demo />
    </section>
  ) : null;
}
