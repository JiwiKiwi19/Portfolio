import type { ReactNode } from "react";

interface SectionHeadingProps {
  id: string;
  title: ReactNode;
  description?: ReactNode;
}

// Ruled scoreboard slat over a condensed headline.
const SectionHeading = ({ id, title, description }: SectionHeadingProps) => (
  <div className="mb-8 border-t-4 border-foreground pt-4 md:mb-10">
    <h2 id={id} className="font-display text-[clamp(2.75rem,6vw,4.5rem)] font-black leading-[0.95]">
      {title}
    </h2>
    {description && (
      <p className="mt-2 max-w-[65ch] text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>
    )}
  </div>
);

export default SectionHeading;
