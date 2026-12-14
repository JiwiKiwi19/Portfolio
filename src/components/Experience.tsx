import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

type Role = {
  title: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  website?: { href: string; label: string };
  responsibilities: string[];
  stack: string[];
};

const roles: Role[] = [
  {
    title: "Software Engineering Intern",
    company: "INVENTIS Korea",
    location: "Seoul, South Korea",
    period: "Sep 2026 – Feb 2027",
    current: true,
    responsibilities: [
      "Migrated the groupware’s rich-text editor from TinyMCE to Jodit across 9 modules (ASP.NET MVC 5/C#, JavaScript), including a hardened image-upload API with path allowlisting and file-type validation.",
      "Built a permission-controlled one-click startup for 5 Azure VMs (ASP.NET Core 8, Azure Resource Manager SDK), with duplicate-request prevention and access reusing existing groupware permissions, so developers no longer need Azure portal access.",
      "Improved release quality across 7 staging and production automotive service web applications by executing 517 test cases and uncovering 67 defects, including 8 critical security vulnerabilities, by building test plans from scratch without specs, testing at the UI and API level, and automating test workbooks and evidence masking in Python.",
      "Onboarded onto an AI-agent ServiceOps platform (FastAPI, React, Azure, Jira/GitLab APIs) and fixed a Docker build failure blocking local development (10/10 smoke tests passing), updated outdated onboarding docs, and flagged pipeline reliability and security gaps to the team.",
    ],
    stack: ["C#", "ASP.NET MVC 5", "ASP.NET Core 8", "JavaScript", "Azure", "Python", "FastAPI", "React", "Docker"],
  },
  {
    title: "Full-Stack Developer",
    company: "Kingsbridge Rehab Centre",
    location: "Mississauga, ON",
    period: "May 2025 – Aug 2025",
    website: { href: "https://kbrc.ca", label: "kbrc.ca" },
    responsibilities: [
      "Built and shipped the clinic's web application end to end with Next.js 15, React 19, and TypeScript, for a practice handling 1,000+ patient visits.",
      "Developed a timezone-aware availability module with date-fns that computes open and closed status across the 7-day schedule, eliminating manual updates.",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "date-fns"],
  },
];

const otherRoles = [
  {
    title: "Personal Training Assistant",
    company: "Private Care",
    location: "Aurora, ON",
    period: "Jul 2024 – Present",
    summary:
      "Coach client mobility with continuous progress tracking and iterative feedback, including step-by-step assistive-device training.",
  },
  {
    title: "Tutor",
    company: "YRDSB School Region",
    location: "Richmond Hill, ON",
    period: "Sep 2022 – Aug 2025",
    summary:
      "Helped 10+ students with custom homework, presentations, and personalized learning strategies.",
  },
];

// A ledger: dates in the left gutter, the role on the right, hairline rules between entries.
const Experience = () => (
  <section id="experience" aria-labelledby="experience-title" className="relative px-4 py-16 sm:px-6 md:py-20">
    <div className="mx-auto max-w-7xl">
      <SectionHeading id="experience-title" title="Experience" />

      <ol>
        {roles.map((role) => (
          <li key={role.company} className="grid gap-3 border-b border-border py-7 first:pt-0 md:grid-cols-12 md:gap-8">
            <div className="text-sm md:col-span-3">
              <p className="font-bold tabular-nums">{role.period}</p>
              <p className="mt-1 text-muted-foreground">{role.location}</p>
              {role.current && (
                <p className="mt-2 flex items-center gap-2 font-bold">
                  <span className="lit" aria-hidden />
                  Current
                </p>
              )}
            </div>

            <article className="md:col-span-9">
              <h3 className="font-display text-3xl font-extrabold leading-tight">
                {role.title}, {role.company}
              </h3>
              <ul className="mt-3 max-w-[72ch] list-disc space-y-2 pl-5 marker:text-primary">
                {role.responsibilities.map((item) => (
                  <li key={item} className="leading-relaxed text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                <p className="stack-line">{role.stack.join(" / ")}</p>
                {role.website && (
                  <a
                    href={role.website.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-primary"
                  >
                    <span className="ink-link">Visit {role.website.label}</span>
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>

      <ul className="grid gap-x-8 md:ml-[25%] md:grid-cols-2 md:pl-6">
        {otherRoles.map((role) => (
          <li key={role.title} className="pt-6">
            <h3 className="font-display text-2xl font-extrabold leading-tight">{role.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {role.company} · {role.location} · {role.period}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{role.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Experience;
