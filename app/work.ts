import p from "../data/profile.json";
import { z } from "zod";
const cases = [
  {
    image: "text",
    live: "https://text-to-learn-gules.vercel.app",
    summary:
      "An AI tutor that answers questions with citations from your study material.",
    problem:
      "A fluent answer is hard to trust when a student can’t trace it to the lesson. Exact terms also miss questions phrased in different words.",
    steps: [
      [
        "Course material",
        "The React studio turns documents into lessons and passages for a course.",
      ],
      [
        "Hybrid search",
        "Express combines lexical and embedding rankings. A failed embedding request leaves the keyword path usable.",
      ],
      [
        "Answer review",
        "The tutor checks excerpts against retrieved text before displaying citations. A reviewer can still miss a misleading interpretation.",
      ],
    ],
    result:
      "10 of 10 local tutor tests passed, including checks for invalid citations and unsupported answers. These tests cover behavior, not factual accuracy on unseen courses.",
    next: "Measure retrieval recall and citation accuracy separately with instructor-labelled questions.",
  },
  {
    image: "film",
    live: "https://movie-rec-weld.vercel.app",
    summary:
      "A film discovery engine that plans a movie night around your available time.",
    problem:
      "A list of individually relevant films can run past the end of the evening. The planner needs to consider both relevance and runtime.",
    steps: [
      [
        "Archive",
        "A batch job computes TF-IDF similarities in blocks of 64 rows and saves up to 12 neighbors per film.",
      ],
      [
        "Ranking",
        "The recommender uses content and collaborative signals. The offline MovieLens experiment compares four strategies.",
      ],
      [
        "Planner",
        "FastAPI passes runtime and slot constraints to a dynamic program. Each state keeps the best score for a film count and elapsed time.",
      ],
    ],
    result:
      "All 544,781 similarity links point to other valid titles. On MovieLens, hybrid and collaborative ranking were close at 0.1189 and 0.1183 NDCG@10. The experiment does not establish a meaningful difference between them.",
    next: "Test cold-start users separately and check the runtime of the optimal planner under concurrent requests.",
  },
  {
    image: "stock",
    live: "https://vishalydv3406-rgb.github.io/vishal-stock-market-analyzer/",
    summary:
      "A forecasting study that tests when financial text adds value to price history.",
    problem:
      "Random train and test splits can let future observations influence earlier predictions. A fair comparison also needs a simple benchmark.",
    steps: [
      [
        "Time series",
        "Align market features and dated text by company and forecast origin.",
      ],
      [
        "Model fitting",
        "Train candidate models on earlier observations and use a separate period to set ensemble weights.",
      ],
      [
        "Evaluation",
        "Calibrate intervals before testing. Compare paired errors in blocks to preserve some dependence across nearby observations.",
      ],
    ],
    result:
      "The paired intervals favored persistence in 20 settings and the ensemble in seven. The remaining intervals included zero. Settings overlap, so the counts are exploratory.",
    next: "Repeat the frozen evaluation on a later period and adjust for multiple comparisons.",
  },
];
export const work = z
  .array(
    z.object({
      repo: z.string(),
      title: z.string(),
      live: z.url().optional(),
      stack: z.array(z.string()),
      ai: z.array(z.string()).default([]),
      bullets: z.array(z.string()),
      steps: z.array(z.array(z.string())),
      summary: z.string(),
      image: z.string(),
      problem: z.string(),
      result: z.string(),
      next: z.string(),
    }),
  )
  .parse(p.projects.map((v, i) => ({ ...v, ...cases[i] })));
