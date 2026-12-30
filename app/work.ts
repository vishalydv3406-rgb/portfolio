import p from "../data/profile.json";
const details: Record<string, string[]> = {
  "text-to-learn": [
    "Applied AI · Education",
    "I built the retrieval and citation checks that connect a tutor’s answers to the student’s own lessons.",
    "10 tutor tests passed, including rejection of unsupported citations.",
    "Keyword search catches exact terms. Gemini embeddings help with paraphrases, but introduce an external dependency. I kept a lexical path so a failed embedding request can still return course excerpts.",
    "MongoDB stores the course material. The tutor normalizes whitespace before checking quoted text against the chosen passage. That verifies a match, but a real quote can still be misinterpreted.",
    "The demo runs the local course search on the sample photography course. I reran the Node tutor suite against known questions, missing evidence and invalid quotes.",
    "tutor",
    "Text to Learn tutor showing a photography question and an expanded Aperture citation",
    "Local demo · Photography lesson · Course search",
  ],
  "movie-rec": [
    "Recommendations · Algorithms",
    "I extended an open-source film archive with personalized ranking and a planner that fits films and breaks into one evening.",
    "45,421 titles and 544,781 validated similarity links.",
    "I precomputed a short neighbor list for each title. Processing 64 rows at a time avoids materializing a square matrix, at the cost of rebuilding the archive when titles change.",
    "The planner tracks the best shortlist for each film count and number of minutes used. Updating counts in reverse keeps a film from being selected twice. The initial shortlist limits which combinations it can consider.",
    "I held out the latest 20% of ratings per user. For 590 eligible users the hybrid method scored 0.119 NDCG@10, compared with 0.059 for popularity. This is an offline ranking test.",
    "personal",
    "Vishal Rangmanch personalized film recommendations",
    "Repository screenshots · Recommendations and movie-night planner",
  ],
  "java-hireai-portal": [
    "Backend · Full stack",
    "I built the recruiter and candidate workflows, application checks and database constraints.",
    "A unique job and candidate pair prevents duplicate applications.",
    "A service check gives a clear error when a candidate applies twice. Concurrent requests can both pass that check, so PostgreSQL enforces uniqueness as the final safeguard.",
    "Spring Boot checks that a job is published and that the candidate owns the résumé before saving the application. A compound index ties each job to a candidate once. JPA specifications compose the search filters.",
    "The test suite exercises accepted and rejected status transitions. A transition test does not establish how the API behaves under concurrent load.",
    "hire",
    "Recruiter workspace with open positions and candidate review actions",
    "Original recruiter interface · Sample jobs and applicants",
  ],
  "vishal-stock-market-analyzer": [
    "Machine learning · Evaluation",
    "I designed chronological comparisons of price forecasts across 11 equities.",
    "18 methods across 99 overlapping forecast settings.",
    "I reserved separate periods for fitting, weighting, calibration and testing. Gaps reduce leakage at the expense of training data.",
    "I compared PyTorch sequence models and XGBoost with persistence. The ensemble weights come from earlier validation errors. A SQLite run ledger records completed experiments.",
    "Paired circular block bootstrap intervals use 2,000 resamples of ten observations at a time. Nearby observations can be dependent. These comparisons have no multiplicity correction.",
    "chart",
    "Mean absolute errors for four methods",
    "Historical holdout · Agilent · 20-session lookback · One session ahead",
  ],
  "scholarmind-research-assistant": [
    "Search · Document AI",
    "I built the evidence retrieval and paper comparison workflow.",
    "22.2 ms median lexical ranking time for 500 synthetic passages.",
    "I combined lexical and optional vector rankings by rank position because their raw scores have different scales. The trade-off is losing the size of the gap between scores.",
    "SQLite keeps document and page references with the passages. The extractive path can return a sentence with an evidence ID without calling a generator. When there is no supporting passage the interface flags the gap.",
    "The local timing isolates lexical ranking, excluding PDF parsing, network calls and answer generation. I used one warm-up and 21 measured runs.",
    "evidence",
    "Extracted queue definition with its source page",
    "Real extractive output · Two sample passages",
  ],
  "vishal-packet-inspector": [
    "Systems · C++",
    "I separated the capture reader, decoder and command-line reporting.",
    "The sample run decoded one TCP packet with zero parse errors.",
    "A command-line limit lets me inspect a capture incrementally. The default target reads offline files and does not run an inline filtering service.",
    "The C++17 reader passes raw records to the parser. The command counts failed decodes separately so malformed input can be distinguished from the total number of packets read.",
    "I compiled the three files in the default CMake target with g++, generated test_dpi.pcap with the supplied script and ran the reader with a one-packet limit. This is a smoke test.",
    "packet",
    "Console output for the generated TCP packet",
    "Captured output · test_dpi.pcap · Limit 1",
  ],
  cipherlane: [
    "Networking · Education",
    "I built the browser chat and delivery receipts for a two-device teaching demo.",
    "The receiving client acknowledges delivery separately from reading.",
    "A public test broker makes the demonstration accessible across devices. It can see connection metadata, and the room has no persistent history.",
    "The browser renders incoming message content as text. The hosted chat exchanges messages over MQTT using WebSockets. An invite connects two current sessions.",
    "The repository separates the lab tests and message tests. The sample below exercises the message renderer only. It does not establish live delivery or provide an independent security audit.",
    "cipher",
    "Cipherlane conversation panel with two illustrative messages",
    "Local UI rendering · Sample messages · No live peer",
  ],
  "inkflow-whiteboard": [
    "Frontend · Collaboration",
    "I updated the branding, UI and client routes on Veet Moradiya’s existing whiteboard.",
    "The canvas opens on its own route without the workspace navigation.",
    "I used the route configuration to distinguish workspace screens from the canvas. This keeps navigation out of the drawing area while leaving it available elsewhere.",
    "The upstream React and Redux board tracks elements locally and uses Socket.IO for room updates. My changes did not implement the synchronization engine.",
    "I rendered the original whiteboard component with a sample board, isolated from the socket service. The capture demonstrates the interface, not multi-user performance.",
    "ink",
    "InkFlow whiteboard with an example room architecture drawing",
    "Original canvas component · Local sample drawing",
  ],
};
const catalog = [
  "text-to-learn",
  "movie-rec",
  "java-hireai-portal",
  "vishal-stock-market-analyzer",
  "scholarmind-research-assistant",
  "vishal-packet-inspector",
  "cipherlane",
  "inkflow-whiteboard", "marginlens", "vaaniai", "interviewforge",
].map((repo, index) => {
  const project = p.projects.find((x) => x.repo === repo)!;
  const [
    category,
    role,
    highlight,
    decision,
    implementation,
    testing,
    visual,
    alt,
    caption,
  ] = project.study ?? details[repo];
  return {
    ...project,
    ai: project.ai ?? [],
    index,
    category,
    role,
    highlight,
    decision,
    implementation,
    testing,
    visual,
    alt,
    caption,
    href: "/projects/" + repo,
    source: project.privateSource ? undefined : p.github + "/" + repo,
  };
});
export const work = [8,9,0,1,10,2,3,4,5,6,7].map((id,rank)=>({...catalog[id],rank}));
export type Project = (typeof work)[number];
export const social = {
  GitHub: p.github,
  LinkedIn: p.linkedin,
  LeetCode: p.leetcode,
};
export const sections = ["Projects", "Coding", "Skills", "Journal", "About", "Contact"];
export const groups: Record<string, string[]> = {
  "Programming languages": [
    "Python",
    "Java",
    "C++",
    "JavaScript",
    "TypeScript",
    "SQL",
  ],
  "Frontend engineering": ["React", "Next.js", "Redux"],
  "Backend engineering": [
    "Node.js",
    "Spring Boot",
    "Express",
    "FastAPI",
    "Socket.IO",
    "WebSockets",
    "Auth0", "Kafka", "FFmpeg",
  ],
  Databases: ["PostgreSQL", "MongoDB", "SQLite", "SQLAlchemy"],
  "AI engineering": [
    "RAG",
    "Gemini",
    "Text embeddings",
    "Hybrid search",
    "BM25",
    "Reciprocal rank fusion", "Speech recognition", "MiniLM",
  ],
  "Machine learning": [
    "PyTorch",
    "scikit-learn",
    "Recommendation systems",
    "Model evaluation",
    "LSTM",
    "XGBoost",
    "Time series forecasting",
    "Collaborative filtering",
    "Bayesian knowledge tracing",
    "TF-IDF",
    "pandas",
    "NumPy",
  ],
  "Developer tools": ["Docker", "JUnit", "CMake", "Streamlit"],
  "CS fundamentals": [
    "Dynamic programming",
    "PCAP",
    "Database transactions",
    "Graph traversal",
  ],
};
export const skills = Object.values(groups).flat();
export function uses(x: Project, s: string) {
  return (
    x.stack.includes(s) ||
    x.ai.includes(s) ||
    (s === "Database transactions" && x.index === 2) ||
    (s === "Graph traversal" && x.index === 0)
  );
}
export const origin = process.env.SITE_URL || p.portfolio;
