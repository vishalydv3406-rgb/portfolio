import Image from "next/image";
import type { Project } from "./work";
import sample from "../data/sample.json";
export default function Preview({
  x,
  detail = false,
}: {
  x: Project;
  detail?: boolean;
}) {
  const graphic = x.visual;
  function shot(name: string, alt: string) {
    return (
      <Image
        key={name}
        src={"/" + name + ".webp"}
        alt={alt}
        width={1100}
        height={688}
        sizes={
          detail
            ? "(max-width: 900px) 92vw, 900px"
            : "(max-width:760px) 92vw, 550px"
        }
        unoptimized={false}
        priority={detail}
      />
    );
  }
  return (
    <figure className={detail ? "detailFigure" : ""}>
      <div className={"preview " + graphic}>
        {graphic === "chart" ? (
          <div className="plot">
            <b>Forecast error · MAE</b>
            {sample.bench.map((v) => (
              <div key={v.name}>
                <span>
                  {v.name.replace("H Adaptive multimodal", "Ensemble")}
                </span>
                <i style={{ width: v.mae * 60 + "%" }} />
                <b>{v.mae}</b>
              </div>
            ))}
            <small>Lower is better · One-session horizon</small>
          </div>
        ) : graphic === "evidence" ? (
          <div className="quote">
            <small>ScholarMind / Extractive search</small>
            <b>{sample.question}</b>
            <blockquote>{sample.claim.text} [1]</blockquote>
            <small>Source 1 · Sample notes, page 1</small>
          </div>
        ) : graphic === "packet" ? (
          <pre>
            {sample.packet.slice(
              sample.packet.indexOf("[IPv4]"),
              sample.packet.indexOf("  Sequence"),
            )}
          </pre>
        ) : graphic === "tutor" ? (
          <>
            {shot("tutor", x.alt)}
            <div className="lesson">
              <small>COURSE SEARCH</small>
              <b>What is aperture?</b>
              <p>
                A lower f-number gives a wider aperture and can reduce depth of
                field.
              </p>
              <span>↳ Source 1 · Aperture</span>
            </div>
          </>
        ) : graphic === "personal" ? (
          <>
            {shot("personal", x.alt)}
            {shot(
              "planner",
              "Movie night planner showing the runtime budget and selected films",
            )}
          </>
        ) : (
          shot(graphic, x.alt)
        )}
      </div>
      {detail && (
        <figcaption>
          {x.caption}
          {["tutor", "personal", "hire", "cipher", "ink", "margin", "forge", "vaani"].includes(graphic) && (
            <a href={"/" + graphic + ".webp"}>Open full screenshot</a>
          )}
          {graphic === "personal" && <a href="/planner.webp">Open planner</a>}
        </figcaption>
      )}
    </figure>
  );
}
