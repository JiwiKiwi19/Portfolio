import type { ReactNode } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import PipelineDiagram from "@/components/PipelineDiagram";

type Link = { label: string; href: string };

type Featured = {
  id: string;
  title: string;
  when: string;
  proof: string;
  problem: string;
  part: string;
  decisions: string;
  outcome: string;
  note?: string;
  stack: string[];
  links: Link[];
  visual?: ReactNode;
};

const featured: Featured[] = [
  {
    id: "mlb",
    title: "Live MLB pitch pipeline",
    when: "Solo · 2026",
    proof: "Deployed dashboard, with tests and CI",
    problem: "A pitcher's velocity can sag mid-game; I wanted a system that notices while the game is still on.",
    part: "Built it end to end: producer, stream, consumer, database, dashboard, CI.",
    decisions:
      "At-least-once delivery with idempotent upserts: offsets commit only after the batch is written. Messages are keyed by game and pitcher so pitch order holds. Invalid messages go to a dead-letter topic. The fatigue detector freezes its baseline and keeps memory bounded.",
    outcome: "A deployed dashboard, with tests and CI on the repo.",
    note: "The live feed is quiet between games and in the off-season.",
    stack: ["MLB Stats API", "Redpanda (Kafka)", "Python", "Supabase", "Next.js"],
    links: [
      { label: "Live dashboard", href: "https://mlb-platform-mauve.vercel.app" },
      { label: "Code", href: "https://github.com/JiwiKiwi19/mlb-platform" },
    ],
    visual: <PipelineDiagram />,
  },
  {
    id: "rocksim",
    title: "RockSim",
    when: "Solo rebuild 2026 · original ROCsim, Fall 2025 course project",
    proof: "84 GoogleTest cases · convergence orders 1.02 / 1.01 / 2.00 / 4.00",
    problem: "A physics sim that looks right can still be numerically wrong. The rebuild proves its own accuracy.",
    part: "Original ROCsim (CS3307, team of four): I was on the two-person physics and GPU-compute team with Jacob Lee; Eric Jean and Maharshii Patel did visualization and UI. The 2026 rebuild is mine, with the original team's agreement: a new C++20 engine, four integrators, spring and N-body models, a validation suite, WebAssembly bindings and a React interface.",
    decisions:
      "The engine uses only the standard library and compiles to WebAssembly. Four integrators (explicit Euler, symplectic Euler, velocity Verlet, RK4) switch while it runs. It is checked against closed-form solutions and conservation laws. Rewind the timeline, change the past, and a second run branches off.",
    outcome:
      "Measured convergence orders 1.02 / 1.01 / 2.00 / 4.00 against theory 1 / 1 / 2 / 4. 84 GoogleTest cases. Bit-identical results on x86-64 Linux, ARM64 Linux and WebAssembly.",
    note: "The original was built with C++17, HIP/ROCm, Qt 6 and OpenGL.",
    stack: ["C++20", "WebAssembly", "React", "GoogleTest"],
    links: [
      { label: "Run the demo", href: "https://rock-sim2.vercel.app" },
      { label: "Rebuild code", href: "https://github.com/JiwiKiwi19/RockSim2" },
      { label: "Original code", href: "https://github.com/JiwiKiwi19/RockSim" },
    ],
    visual: (
      <a
        href="https://rock-sim2.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="block overflow-hidden rounded-md border border-border shadow-[var(--shadow-card)]"
      >
        <img
          src="/work/rocksim.webp"
          alt="Screenshot of the RockSim demo. Opens the live demo."
          width={1200}
          height={750}
          loading="lazy"
          className="h-auto w-full"
        />
      </a>
    ),
  },
  {
    id: "kbrc",
    title: "Kingsbridge Rehab Centre website",
    when: "May–Aug 2025",
    proof: "1,000+ patient visits at the practice it serves",
    problem: "A clinic needed a web presence whose open/closed status stays right without manual edits.",
    part: "Full-stack developer; Jacob Lee was project lead.",
    decisions:
      "A timezone-aware availability module with date-fns computes open and closed status across the 7-day schedule.",
    outcome: "Shipped and live for a practice handling 1,000+ patient visits, with no manual status updates.",
    stack: ["Next.js 15", "React 19", "TypeScript", "date-fns"],
    links: [{ label: "kbrc.ca", href: "https://kbrc.ca" }],
  },
];

const also: { title: string; line: string; links: Link[] }[] = [
  {
    title: "Holy Wars",
    line: "A tabs-vs-spaces style tug-of-war for a room: phones join by QR and a big screen shows the rope live. Supabase realtime. Dec 2026.",
    links: [
      { label: "Live", href: "https://holy-wars.vercel.app" },
      { label: "Code", href: "https://github.com/JiwiKiwi19/holy-wars" },
    ],
  },
  {
    title: "LinkedOut",
    line: "A parody professional network for the people in one room: endorse your neighbours, with a live projector screen. Supabase. Dec 2026.",
    links: [
      { label: "Live", href: "https://linkedout-delta-nine.vercel.app" },
      { label: "Code", href: "https://github.com/JiwiKiwi19/linkedout" },
    ],
  },
  {
    title: "Sentimentrix",
    line: "Team, 2025. Reddit sentiment pipeline; an SVM on BERT embeddings reproducing VADER labels: 78.4% accuracy, 0.77 weighted F1, 0.83 ROC AUC. Python, BERT, scikit-learn.",
    links: [{ label: "Code", href: "https://github.com/patelMaharshii/Sentimentrix" }],
  },
  {
    title: "Pong RL",
    line: "Team of four, 2026. Curriculum learning vs direct training for a PPO agent in Atari Pong over a 25M-timestep budget.",
    links: [{ label: "Code", href: "https://github.com/JiwiKiwi19/PongRL" }],
  },
  {
    title: "THOTH",
    line: "Team project. I owned the Next.js frontend for a Wi-Fi motion-tracking research platform (FastAPI, Supabase), including the AI assistant chat UI. No public link.",
    links: [],
  },
  {
    title: "SPOT restaurant management",
    line: "Team, 2025. Order tracking, table layout and a live queue. React Native, Node, PostgreSQL.",
    links: [{ label: "Code", href: "https://github.com/JiwiKiwi19/NewSpot" }],
  },
  {
    title: "MLB performance predictor",
    line: "2024. Models forecasting player performance, including OPS.",
    links: [{ label: "Report", href: "https://github.com/JiwiKiwi19/Baseball-Prediction" }],
  },
];

const Links = ({ title, links }: { title: string; links: Link[] }) => (
  <ul className="flex flex-wrap gap-x-5">
    {links.map(({ label, href }) => (
      <li key={href}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-9 items-center gap-1.5 text-sm font-bold text-primary"
        >
          {href.startsWith("https://github.com") && <Github size={15} aria-hidden />}
          <span className="ink-link">{label}</span>
          <span className="sr-only"> for {title}</span>
          {!href.startsWith("https://github.com") && <ArrowUpRight size={15} aria-hidden />}
        </a>
      </li>
    ))}
  </ul>
);

const Projects = () => (
  <section id="work" aria-labelledby="work-title" className="relative px-4 py-16 sm:px-6 md:py-20">
    {/* Old #projects links still land here. */}
    <span id="projects" className="absolute top-0" aria-hidden />
    <div className="mx-auto max-w-7xl">
      <SectionHeading id="work-title" title="The lineup" description="Batting order: strongest work first." />

      <ol>
        {featured.map((project, index) => (
          <li key={project.id} id={project.id} className="border-b border-border py-10 first:pt-0 md:py-14">
            <article className="grid gap-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="font-display text-6xl font-black leading-none text-primary">
                  <span className="sr-only">Batting </span>
                  {index + 1}
                </p>
                <h3 className="mt-3 font-display text-4xl font-extrabold leading-none md:text-5xl">{project.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{project.when}</p>
                <p className="mt-4 border-y border-border py-2 font-display text-2xl font-extrabold leading-tight">
                  {project.proof}
                </p>
                <p className="stack-line mt-4">{project.stack.join(" / ")}</p>
                <div className="mt-2">
                  <Links title={project.title} links={project.links} />
                </div>
              </div>

              <dl className="divide-y divide-border border-y border-border lg:col-span-8">
                {(
                  [
                    ["Problem", project.problem],
                    ["My part", project.part],
                    ["Key decisions", project.decisions],
                    ["Outcome", project.outcome],
                  ] as const
                ).map(([term, text]) => (
                  <div key={term} className="grid gap-1 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                    <dt className="text-sm font-bold">{term}</dt>
                    <dd
                      className={`max-w-[68ch] leading-relaxed ${term === "Outcome" ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {text}
                      {term === "Outcome" && project.note && (
                        <span className="mt-2 block text-sm text-muted-foreground">{project.note}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              {project.visual && (
                <div className={project.id === "rocksim" ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-12"}>
                  {project.visual}
                </div>
              )}
            </article>
          </li>
        ))}
      </ol>

      <h3 className="mb-3 mt-14 font-display text-3xl font-extrabold md:text-4xl">Also built</h3>
      <ul className="border-t border-foreground">
        {also.map((project) => (
          <li
            key={project.title}
            className="grid gap-x-6 gap-y-1 border-b border-border py-4 md:grid-cols-[15rem_1fr_9rem] md:items-baseline"
          >
            <p className="font-display text-2xl font-extrabold leading-tight">{project.title}</p>
            <p className="max-w-[68ch] text-[15px] leading-relaxed text-muted-foreground">{project.line}</p>
            <Links title={project.title} links={project.links} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Projects;
