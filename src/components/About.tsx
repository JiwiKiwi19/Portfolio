import SectionHeading from "@/components/SectionHeading";
import SkillsSection from "@/components/SkillsSection";

const coursework = ["Operating Systems", "Databases", "Machine Learning", "Reinforcement Learning", "Data Science"];

const About = () => (
  <section id="about" aria-labelledby="about-title" className="relative px-4 py-16 sm:px-6 md:py-20">
    <div className="mx-auto max-w-7xl">
      <SectionHeading id="about-title" title="About" />

      <div className="grid gap-10 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <img
            src="/portrait.jpg"
            alt="Illustration of Jiwon leaning against a tree at dusk, hands in his hoodie pocket"
            width={784}
            height={1344}
            loading="lazy"
            className="mx-auto h-auto w-full max-w-sm rounded-md shadow-[var(--shadow-card)] md:sticky md:top-20"
          />
        </div>

        <div className="space-y-10 md:col-span-8">
          <div className="max-w-[68ch] space-y-4 text-lg leading-relaxed">
            <p>
              I'm a Computer Science student at Western University who likes building software end to end. I follow
              MLB closely, which is why this page opens with a pitching lab and has live headlines further down.
            </p>
            <p className="text-muted-foreground">
              Right now I'm a Software Engineering Intern at INVENTIS Korea in Seoul, working on ASP.NET/C#
              applications, Azure tooling and release testing. Before that, I shipped a production web application for a rehabilitation clinic in
              Mississauga.
            </p>
          </div>

          <dl className="border-t border-foreground text-[15px]">
            {[
              ["Education", "BSc Computer Science, Western University · Sep 2023 – May 2028 · GPA 3.5/4.0"],
              ["Based in", "London, ON · Aurora, ON"],
              ["Coursework", coursework.join(" · ")],
            ].map(([term, text]) => (
              <div key={term} className="grid gap-1 border-b border-border py-2.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
                <dt className="text-sm font-bold">{term}</dt>
                <dd className="leading-relaxed text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>

          <SkillsSection />
        </div>
      </div>
    </div>
  </section>
);

export default About;
