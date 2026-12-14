import { FileText, Github } from "lucide-react";
import PitchLab from "@/components/bullpen/PitchLab";

const Hero = () => (
  <section id="top" aria-labelledby="hero-title" className="board px-4 pb-10 pt-[4.25rem] sm:px-6 sm:pt-20 lg:pb-8 lg:pt-[4.5rem]">
    <div className="mx-auto grid min-h-[calc(100svh-7rem)] max-w-7xl content-start gap-4 sm:gap-8 lg:grid-cols-12 lg:content-center lg:items-center lg:gap-10">
      <div className="lg:col-span-5">
        <h1
          id="hero-title"
          className="flex flex-wrap items-baseline gap-x-3 font-display text-[clamp(3.5rem,9vw,6rem)] font-black leading-[0.88] tracking-[-0.01em] lg:block"
        >
          Jiwon Lee
          <span lang="ko" className="font-sans text-xl font-bold tracking-normal sm:text-2xl lg:mt-3 lg:block">
            이지원
          </span>
        </h1>
        <p className="mt-3 max-w-[30ch] text-lg font-medium leading-snug sm:mt-5 sm:text-2xl">
          I build real-time data and simulation software, then make it something people can use.
        </p>
        <ul className="mt-3 max-w-md divide-y divide-border border-y border-border text-[13px] leading-snug text-muted-foreground sm:mt-6 sm:text-sm sm:leading-relaxed">
          <li className="py-1.5 sm:py-2.5">
            CS at Western University (2023–2028) · Software Engineering Intern at INVENTIS Korea, Seoul
          </li>
          <li className="py-1.5 font-bold text-foreground sm:py-2.5">Open to hackathon teams and internships</li>
        </ul>
        <div className="mt-3 flex flex-wrap gap-2 max-sm:[&>a]:flex-1 max-sm:[&>a]:px-2 sm:mt-6">
          <a href="#work" className="btn-primary">
            See the work
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-line">
            <FileText size={16} aria-hidden />
            Résumé
          </a>
          <a href="https://github.com/JiwiKiwi19" target="_blank" rel="noopener noreferrer" className="btn-line">
            <Github size={16} aria-hidden />
            GitHub
          </a>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-7">
        <PitchLab />
      </div>
    </div>
  </section>
);

export default Hero;
