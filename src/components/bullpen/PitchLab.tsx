import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, RotateCcw, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import BatCursor from "@/components/BatCursor";
import { drawField, WARM_SECONDS, type Dot } from "./field";
import { WINDUP } from "./figure";
import { FATIGUE, FatigueDetector, type Alert } from "./fatigue";
import { PITCHES, throwPitch, type PitchType, type Point } from "./physics";

const SOURCE = "https://github.com/JiwiKiwi19/mlb-platform/blob/main/backend/src/mlb_pipeline/fatigue.py";
const SLOW_MOTION = 1.7; // real flight is about 0.4 s, too quick to follow

// The simulated arm: fresh for 8 pitches, then loses about 0.28 mph a pitch, up to 6.
const armSpeed = (type: PitchType, thrown: number) =>
  PITCHES[type].mph - Math.min(6, Math.max(0, thrown - 8) * 0.28) + (Math.random() * 0.8 - 0.4);

type Pitch = { type: PitchType; mph: number };
type Flight = { type: PitchType; path: Point[]; mph: number | null; t: number }; // mph null: demo pitch

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function VelocityChart({ label, speeds, baseline }: { label: string; speeds: number[]; baseline: number | null }) {
  const shown = speeds.slice(-30);
  // Keep a few mph in view so ordinary scatter doesn't look like a collapse.
  const around = baseline ?? shown[0] ?? 0;
  const low = Math.min(...shown, around - 3);
  const high = Math.max(...shown, around + 1);
  const x = (i: number) => 4 + (i * 312) / Math.max(14, shown.length - 1);
  const y = (v: number) => 4 + ((high - v) / (high - low || 1)) * 36;

  if (!shown.length) {
    return (
      <p className="flex aspect-[320/44] items-center justify-center text-center text-xs leading-snug text-muted-foreground">
        No {label.toLowerCase()} pitches yet. Throw until the rule trips.
      </p>
    );
  }

  return (
    <svg
      viewBox="0 0 320 44"
      className="h-auto w-full"
      role="img"
      aria-label={
        baseline === null
          ? `${label} velocity chart, ${shown.length} pitches so far`
          : `${label} velocity chart with a baseline of ${baseline.toFixed(1)} miles per hour`
      }
    >
      {baseline !== null && (
        <>
          <line x1="0" x2="320" y1={y(baseline)} y2={y(baseline)} className="stroke-foreground/60" />
          <line
            x1="0"
            x2="320"
            y1={y(baseline - FATIGUE.dropMph)}
            y2={y(baseline - FATIGUE.dropMph)}
            className="stroke-primary"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
        </>
      )}
      {shown.length > 1 && (
        <polyline
          points={shown.map((v, i) => `${x(i)},${y(v)}`).join(" ")}
          fill="none"
          className="stroke-score"
          strokeWidth="1.5"
        />
      )}
      {shown.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="2.5" className="fill-score" />
      ))}
    </svg>
  );
}

// Number plates hung in a painted slot; a new `hang` key drops a fresh set in.
function Plates({ value, hang, big }: { value: string; hang: number; big?: boolean }) {
  return (
    <dd className="slot">
      <span className="sr-only">{value}</span>
      {[...value].map((char, i) => (
        <span
          key={`${hang}-${i}-${char}`}
          aria-hidden
          className={cn(
            "plate",
            big ? "h-14 min-w-8 text-5xl" : "h-9 min-w-5 text-2xl",
            char === "." && (big ? "!min-w-3.5" : "!min-w-2.5"),
          )}
          style={{ animationDelay: `${i * 50}ms` }}
        >
          {char}
        </span>
      ))}
    </dd>
  );
}

const PitchLab = () => {
  const [type, setType] = useState<PitchType>("fourSeam");
  const [log, setLog] = useState<Pitch[]>([]);
  const [alert, setAlert] = useState<(Alert & { type: PitchType }) | null>(null);
  const [tripped, setTripped] = useState<Partial<Record<PitchType, Alert["severity"]>>>({});
  const [announcement, setAnnouncement] = useState("");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const detector = useRef(new FatigueDetector());
  const thrown = useRef(0);
  const dots = useRef<Dot[]>([]);
  const flight = useRef<Flight | null>(null);
  const queue = useRef<PitchType[]>([]);
  const frame = useRef(0);
  const lastTime = useRef(0);
  const visible = useRef(true);
  const warm = useRef<number | null>(null); // seconds since the alert
  const alertRef = useRef<HTMLDivElement>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) drawField(canvas, dots.current, flight.current, warm.current);
  }, []);

  /** The ball has reached the plate: score it and let the detector look. */
  const land = useCallback((pitch: Flight) => {
    if (pitch.mph === null) return;
    const end = pitch.path[pitch.path.length - 1];
    dots.current = [...dots.current.slice(-39), { x: end.x, y: end.y, type: pitch.type }];
    const mph = pitch.mph;
    setLog((previous) => [...previous, { type: pitch.type, mph }]);

    const name = PITCHES[pitch.type].label;
    const found = detector.current.observe(pitch.type, mph);
    if (found) {
      warm.current ??= reducedMotion() ? WARM_SECONDS : 0;
      setAlert({ ...found, type: pitch.type });
      setTripped((previous) => ({ ...previous, [pitch.type]: found.severity }));
      setAnnouncement(
        `Fatigue alert: ${name.toLowerCase()} down ${found.drop.toFixed(1)} miles per hour, from ${found.baseline.toFixed(1)} to ${found.recent.toFixed(1)}. Warm up the bullpen.`,
      );
    } else {
      setAnnouncement(`${name}, ${mph.toFixed(1)} miles per hour.`);
    }
  }, []);

  const launch = useCallback((pitchType: PitchType) => {
    thrown.current += 1;
    const mph = armSpeed(pitchType, thrown.current);
    return { type: pitchType, mph, path: throwPitch(pitchType, mph), t: -WINDUP };
  }, []);

  // Something is moving: a pitch in the air, or the reliever warming up.
  const animating = () => flight.current !== null || (warm.current !== null && warm.current < WARM_SECONDS);

  const tick = useCallback(
    (now: number) => {
      // Clamped so a paused tab or offscreen canvas resumes where it left off.
      const elapsed = Math.min(now - lastTime.current, 50) / 1000;
      lastTime.current = now;
      if (warm.current !== null) warm.current = Math.min(WARM_SECONDS, warm.current + elapsed);
      const current = flight.current;
      if (current) {
        current.t += elapsed / SLOW_MOTION;
        if (current.t >= current.path[current.path.length - 1].t) {
          flight.current = null;
          land(current);
          const next = queue.current.shift();
          if (next) flight.current = launch(next);
        }
      }
      draw();
      if (animating() && visible.current) frame.current = requestAnimationFrame(tick);
    },
    [draw, land, launch],
  );

  const resume = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (!animating() || !visible.current) return;
    lastTime.current = performance.now();
    frame.current = requestAnimationFrame(tick);
  }, [tick]);

  const pitch = (count: number) => {
    if (reducedMotion()) {
      for (let i = 0; i < count; i++) land(launch(type));
      draw();
      return;
    }
    if (flight.current?.mph === null) flight.current = null; // drop the demo pitch
    const room = 25 - queue.current.length;
    queue.current.push(...Array<PitchType>(Math.max(0, Math.min(count, room))).fill(type));
    if (!flight.current) {
      const next = queue.current.shift();
      if (next) flight.current = launch(next);
      resume();
    }
  };

  const reset = () => {
    cancelAnimationFrame(frame.current);
    detector.current = new FatigueDetector();
    thrown.current = 0;
    dots.current = [];
    flight.current = null;
    queue.current = [];
    warm.current = null;
    setLog([]);
    setAlert(null);
    setTripped({});
    setAnnouncement("Fresh arm. Count and baseline cleared.");
    draw();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let demoThrown = false;
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    const sight = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      // One demo pitch so the lab reads as live, not counted.
      if (visible.current && !demoThrown) {
        demoThrown = true;
        if (!reducedMotion() && !flight.current && !thrown.current) {
          flight.current = { type: "fourSeam", path: throwPitch("fourSeam", 94), mph: null, t: -WINDUP };
        }
      }
      resume();
    });
    sight.observe(canvas);
    return () => {
      resize.disconnect();
      sight.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [draw, resume]);

  // On a small screen the alert sits below the buttons: bring it into view.
  useEffect(() => {
    if (alert && visible.current) alertRef.current?.scrollIntoView({ block: "nearest" });
  }, [alert]);

  const speeds = log.filter((p) => p.type === type).map((p) => p.mph);
  const stats = detector.current.stats(type);
  const last = log[log.length - 1];
  const alerted = tripped[type];
  const label = PITCHES[type].label;
  const status = alerted
    ? alerted === "critical"
      ? "Critical"
      : "Fatigue"
    : stats.baseline === null
      ? "Warming up"
      : "Watching";

  const cells = [
    { key: "count", kind: "", label: "All pitches", value: String(log.length) },
    {
      key: "baseline",
      kind: label,
      label: "baseline",
      value: stats.baseline === null ? `${stats.baselineCount}/${FATIGUE.baselinePitches}` : stats.baseline.toFixed(1),
    },
    { key: "recent", kind: label, label: "last 3", value: stats.recent === null ? "--" : stats.recent.toFixed(1) },
  ];

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card shadow-[var(--shadow-card)]">
      <fieldset className="flex border-b border-border">
        <legend className="sr-only">Pitch type</legend>
        {(Object.keys(PITCHES) as PitchType[]).map((key) => {
          const own = detector.current.stats(key);
          return (
            <label key={key} className="flex-1 border-r border-border last:border-r-0">
              <input
                type="radio"
                name="pitch-type"
                value={key}
                checked={type === key}
                onChange={() => setType(key)}
                className="peer sr-only"
              />
              <span className="flex min-h-12 cursor-pointer flex-col items-center justify-center px-1 py-1 text-muted-foreground transition-colors hover:text-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-4 peer-focus-visible:outline-ring">
                <span className="text-sm font-bold leading-tight">{PITCHES[key].label}</span>
                <span className="flex items-center gap-1 text-xs font-medium tabular-nums leading-tight">
                  {tripped[key] && <TriangleAlert size={12} className="shrink-0" aria-label="fatigue alert" />}
                  {own.baseline === null
                    ? `${own.baselineCount}/${FATIGUE.baselinePitches}`
                    : `base ${own.baseline.toFixed(1)}`}
                </span>
              </span>
            </label>
          );
        })}
      </fieldset>

      <div className="relative">
        <canvas
          ref={canvasRef}
          onClick={() => pitch(1)}
          role="img"
          aria-label="Catcher's view of the pitcher, the strike zone and the bullpen beyond left field. Dots mark where earlier pitches crossed. Use the Throw button to pitch."
          className="block h-[260px] w-full touch-manipulation sm:h-auto sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(240px,34svh,460px)]"
        />
        <BatCursor targetRef={canvasRef} />
      </div>

      <div className="flex gap-2 border-t border-border p-3">
        <button type="button" className="btn-primary flex-1" onClick={() => pitch(1)}>
          Throw
        </button>
        <button type="button" className="btn-line" onClick={() => pitch(5)}>
          Throw 5
        </button>
        <button type="button" className="btn-line" onClick={reset}>
          <RotateCcw size={15} aria-hidden />
          Fresh arm
        </button>
      </div>

      {/* Fixed height and below the buttons, so an alert never covers or moves them. */}
      <div
        ref={alertRef}
        className={cn(
          "flex h-[8.5rem] flex-col justify-center border-t border-border px-4 sm:h-28 xl:h-[4.75rem]",
          alert && "bg-primary text-primary-foreground",
        )}
      >
        {alert ? (
          <div className="flex animate-in fade-in flex-col gap-2 duration-300 xl:flex-row xl:items-center xl:justify-between xl:gap-4">
            <div>
              <p className="font-display text-xl font-extrabold leading-tight sm:text-2xl">Warm up the bullpen</p>
              <p className="text-[13px] font-bold tabular-nums leading-snug">
                Fatigue alert: {PITCHES[alert.type].label.toLowerCase()} down {alert.drop.toFixed(1)} mph (
                {alert.baseline.toFixed(1)} → {alert.recent.toFixed(1)})
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1">
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-sm bg-primary-foreground px-3 text-sm font-bold text-foreground"
              >
                <RotateCcw size={14} aria-hidden />
                Fresh arm
              </button>
              <a href="#mlb" className="text-sm font-bold underline underline-offset-4">
                See how the pipeline does this
              </a>
            </div>
          </div>
        ) : (
          <p className="text-[13px] leading-snug text-muted-foreground">
            Bullpen quiet. The first {FATIGUE.baselinePitches} pitches of a type set its baseline; a{" "}
            {FATIGUE.dropMph} mph drop over the latest {FATIGUE.recentPitches} raises the alert.
          </p>
        )}
      </div>

      {/* Manual scoreboard */}
      <dl className="grid grid-cols-3 gap-x-3 gap-y-2 border-t border-border bg-background px-3 py-2 sm:grid-cols-[auto_auto_auto_auto_1fr]">
        <div className="col-span-2 sm:col-span-1">
          <dt className="painted">Last pitch, mph</dt>
          <Plates big hang={log.length} value={last ? last.mph.toFixed(1) : "--.-"} />
        </div>
        {cells.map((cell) => (
          <div key={cell.key}>
            <dt className="painted">
              {cell.kind && <span className="block lg:inline">{cell.kind} </span>}
              {cell.label}
            </dt>
            <Plates hang={log.length} value={cell.value} />
          </div>
        ))}
        <div>
          <dt className="painted">Status</dt>
          <dd className="slot">
            <span
              key={status}
              className={cn(
                "plate h-9 w-full whitespace-nowrap px-2 text-xl !text-foreground",
                alerted && "!bg-primary !text-primary-foreground",
              )}
            >
              {status}
            </span>
          </dd>
        </div>
      </dl>

      <div className="border-t border-border px-3 py-1">
        <p className="text-xs leading-snug text-muted-foreground">
          <span className="font-bold text-foreground">{label} velocity.</span> Each pitch type gets its own baseline, as
          in the pipeline.
        </p>
        <VelocityChart label={label} speeds={speeds} baseline={stats.baseline} />
      </div>

      <p className="border-t border-border px-4 py-2 text-[13px] leading-relaxed text-muted-foreground">
        A simulation in your browser. The alert rule is the one from my MLB pipeline.{" "}
        <a href={SOURCE} target="_blank" rel="noopener noreferrer" className="ink-link inline-flex items-center text-foreground">
          Read the code
          <ArrowUpRight size={13} aria-hidden />
        </a>{" "}
        <a href="#mlb" className="ink-link ml-2 text-foreground">
          See the project
        </a>
      </p>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
};

export default PitchLab;
