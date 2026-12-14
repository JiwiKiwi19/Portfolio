const groups = [
  {
    name: "Languages",
    skills: ["C#", "C/C++", "Python", "TypeScript", "JavaScript", "SQL (PostgreSQL)", "Java", "HTML/CSS"],
  },
  {
    name: "Frameworks",
    skills: ["ASP.NET", "React", "React Native", "Next.js", "Node.js", "Express.js", "FastAPI", "Qt"],
  },
  {
    name: "ML & Data",
    skills: ["PyTorch", "scikit-learn", "pandas", "NumPy", "Matplotlib", "Jupyter"],
  },
  {
    name: "Systems & Platforms",
    skills: ["CUDA", "HIP/ROCm", "OpenGL", "Linux", "Git", "Supabase", "Google Cloud Platform"],
  },
  {
    name: "Baseball Analytics",
    skills: ["Sabermetrics", "MLB-StatsAPI", "pybaseball"],
  },
];

// Part of the About section; keeps its own anchor for old #skills links.
const SkillsSection = () => (
  <div id="skills">
    <h3 className="font-display text-3xl font-extrabold">Skills</h3>
    <dl className="mt-3 border-t border-foreground">
      {groups.map(({ name, skills }) => (
        <div key={name} className="grid gap-1 border-b border-border py-2.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
          <dt className="text-sm font-bold">{name}</dt>
          <dd className="text-[15px] leading-relaxed text-muted-foreground">{skills.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default SkillsSection;
