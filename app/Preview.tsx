import Image from "next/image";
import {
  ArrowDown,
  Layers,
  FileText,
  Database,
  Network,
  MessagesSquare,
  PenTool,
  BookOpen,
  Search,
  CheckCircle2,
} from "lucide-react";
import type { work } from "./work";
type Project = (typeof work)[number];
export const highlights: Record<string, string> = {
  "text-to-learn":
    "I combined keyword and vector search, then checked citations against the retrieved passages.",
  "movie-rec":
    "I extended an open-source recommender with a time-budget planner for 45,421 films.",
  "java-hireai-portal":
    "I used a unique database index to prevent duplicate applications, even when requests overlap.",
  "vishal-stock-market-analyzer":
    "I compared 18 forecasting methods across 99 settings.",
  "scholarmind-research-assistant":
    "I kept each paper’s evidence separate during comparison.",
  "vishal-packet-inspector": "I separated file reading from decoding in C++17.",
  cipherlane: "I built the learning interface and a separate chat experience.",
  "inkflow-whiteboard":
    "I updated the interface and routes on Veet Moradiya’s whiteboard.",
};
export default function Preview({ project: x }: { project: Project }) {
  if (x.image && x.image !== "text")
    return (
      <div className={"shot s" + x.image}>
        <Image
          src={"/" + x.image + ".png"}
          alt={x.title + " interface"}
          width={1360}
          height={850}
          sizes="(max-width:760px) 90vw, 540px"
        />
      </div>
    );
  const tutor = x.repo === "text-to-learn",
    hire = x.repo === "java-hireai-portal";
  const Symbol =
    {
      "scholarmind-research-assistant": FileText,
      "vishal-packet-inspector": Network,
      cipherlane: MessagesSquare,
      "inkflow-whiteboard": PenTool,
    }[x.repo] ?? Layers;
  const icons = tutor
    ? [BookOpen, Search, CheckCircle2]
    : [FileText, Layers, Database];
  const notes = tutor
    ? ["Course passages", "BM25 + embeddings", "Citation checks"]
    : ["Job and résumé", "Transaction checks", "Unique application"];
  return (
    <div className={"scheme tone-" + x.repo} aria-hidden="true">
      {tutor || hire ? (
        <div className="diagram">
          {x.steps.map(([step], i) => {
            const Icon = icons[i];
            return (
              <div key={step}>
                {i > 0 && <ArrowDown size={16} />}
                <div className="stage">
                  <Icon size={19} />
                  <b>{step}</b>
                  <span>{notes[i]}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <>
          <Symbol size={34} />
          <div className="route">
            {x.steps.map(([name]) => (
              <span key={name}>{name}</span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
