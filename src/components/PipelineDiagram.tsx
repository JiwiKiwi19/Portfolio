import { ArrowDown, ArrowRight } from "lucide-react";

const stages = [
  { name: "MLB Stats API", note: "Live pitch data, read by the producer" },
  { name: "Redpanda (Kafka)", note: "Keyed by game and pitcher, so pitch order holds" },
  { name: "Python consumer", note: "Fatigue detector; offsets commit after the batch is written" },
  { name: "Supabase", note: "Idempotent upserts" },
  { name: "Next.js", note: "Deployed dashboard" },
];

const PipelineDiagram = () => (
  <figure className="rounded-md border border-border bg-card p-4">
    <figcaption className="sr-only">Architecture of the MLB pitch pipeline, in order of data flow</figcaption>
    <ol className="flex flex-col lg:flex-row lg:items-stretch">
      {stages.map((stage, i) => (
        <li key={stage.name} className="flex flex-col items-center lg:flex-1 lg:flex-row">
          <div className="w-full self-stretch rounded-sm border border-input bg-background px-3 py-2.5">
            <p className="font-display text-xl font-extrabold leading-tight">{stage.name}</p>
            <p className="mt-1 text-[13px] leading-snug text-muted-foreground">{stage.note}</p>
          </div>
          {i < stages.length - 1 && (
            <>
              <ArrowDown size={18} className="my-1 shrink-0 text-primary lg:hidden" aria-hidden />
              <ArrowRight size={18} className="mx-1 hidden shrink-0 text-primary lg:block" aria-hidden />
            </>
          )}
        </li>
      ))}
    </ol>
    <p className="mt-3 border-t border-dashed border-input pt-3 text-[13px] leading-snug text-muted-foreground">
      Side path: invalid messages leave the consumer for a dead-letter topic. Delivery is at-least-once.
    </p>
  </figure>
);

export default PipelineDiagram;
