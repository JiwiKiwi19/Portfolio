// Port of backend/src/mlb_pipeline/fatigue.py from github.com/JiwiKiwi19/mlb-platform.
// One outing, one pitcher, so state is keyed by pitch type only.

export const FATIGUE = {
  baselinePitches: 7,
  recentPitches: 3,
  dropMph: 1.5,
  criticalDropMph: 3.0,
  cooldownPitches: 10,
} as const;

export type Alert = {
  severity: "warning" | "critical";
  baseline: number;
  recent: number;
  drop: number;
};

type State = { baseline: number[]; recent: number[]; cooldown: number };

const mean = (values: number[]) => values.reduce((sum, v) => sum + v, 0) / values.length;

export class FatigueDetector {
  private states = new Map<string, State>();

  observe(key: string, mph: number): Alert | null {
    let state = this.states.get(key);
    if (!state) {
      state = { baseline: [], recent: [], cooldown: 0 };
      this.states.set(key, state);
    }

    if (state.cooldown > 0) state.cooldown -= 1;

    if (state.baseline.length < FATIGUE.baselinePitches) {
      state.baseline.push(mph);
      return null;
    }

    state.recent.push(mph);
    if (state.recent.length > FATIGUE.recentPitches) state.recent.shift();
    if (state.recent.length < FATIGUE.recentPitches) return null;

    const baseline = mean(state.baseline);
    const recent = mean(state.recent);
    const drop = baseline - recent;
    if (state.cooldown > 0 || drop < FATIGUE.dropMph) return null;

    state.cooldown = FATIGUE.cooldownPitches;
    return { severity: drop >= FATIGUE.criticalDropMph ? "critical" : "warning", baseline, recent, drop };
  }

  /** What the scoreboard shows: the baseline once frozen, the latest-3 average once full. */
  stats(key: string) {
    const state = this.states.get(key);
    const count = state?.baseline.length ?? 0;
    return {
      baselineCount: count,
      baseline: state && count === FATIGUE.baselinePitches ? mean(state.baseline) : null,
      recent: state && state.recent.length === FATIGUE.recentPitches ? mean(state.recent) : null,
    };
  }
}
