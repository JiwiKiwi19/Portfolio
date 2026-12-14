// Pitch flight: gravity, quadratic drag and Magnus lift, integrated with RK4.
// Catcher's view, in feet: x to the right, y up, z distance from the plate.

export const PITCHES = {
  fourSeam: {
    label: "Four-seam",
    mph: 94,
    // Direction the Magnus force pushes: backspin lifts, with a little arm-side run.
    lift: [-0.4, 0.92],
    activeRpm: 1800,
    target: [0, 2.85],
  },
  slider: {
    label: "Slider",
    mph: 85,
    lift: [0.97, 0.1],
    activeRpm: 900,
    target: [0.4, 2.1],
  },
  curveball: {
    label: "Curveball",
    mph: 79,
    lift: [0.45, -0.89],
    activeRpm: 2200,
    target: [0.05, 2.0],
  },
} as const;

export type PitchType = keyof typeof PITCHES;

export type Point = { t: number; x: number; y: number; z: number };

const GRAVITY = 32.174; // ft/s^2
const DRAG = 0.0053; // (rho * area / 2 * mass), per foot, for a baseball
const CD = 0.35;
const BALL_RADIUS = 0.12; // ft
export const RELEASE = { x: -1.8, y: 5.9, z: 55 }; // right-handed pitcher
const DT = 1 / 240;

type Vec = [number, number, number, number, number, number]; // x y z vx vy vz

function derivative(s: Vec, type: PitchType): Vec {
  const [, , , vx, vy, vz] = s;
  const speed = Math.hypot(vx, vy, vz);
  const { lift, activeRpm } = PITCHES[type];

  // Lift coefficient from the spin factor (Nathan's fit).
  const spin = (BALL_RADIUS * activeRpm * Math.PI) / 30 / speed;
  const cl = 1 / (2.32 + 0.4 / spin);

  // Magnus acts perpendicular to velocity: project the lift direction off it.
  const along = (lift[0] * vx + lift[1] * vy) / (speed * speed);
  const mx = lift[0] - along * vx;
  const my = lift[1] - along * vy;
  const mz = -along * vz;
  const magnus = (DRAG * cl * speed * speed) / Math.hypot(mx, my, mz);
  const drag = DRAG * CD * speed;

  return [vx, vy, vz, magnus * mx - drag * vx, magnus * my - drag * vy - GRAVITY, magnus * mz - drag * vz];
}

const add = (a: Vec, b: Vec, h: number) => a.map((v, i) => v + b[i] * h) as Vec;

function rk4(s: Vec, type: PitchType): Vec {
  const k1 = derivative(s, type);
  const k2 = derivative(add(s, k1, DT / 2), type);
  const k3 = derivative(add(s, k2, DT / 2), type);
  const k4 = derivative(add(s, k3, DT), type);
  return s.map((v, i) => v + (DT / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) as Vec;
}

function fly(type: PitchType, speed: number, aimX: number, aimY: number): Point[] {
  const dx = aimX - RELEASE.x;
  const dy = aimY - RELEASE.y;
  const length = Math.hypot(dx, dy, RELEASE.z);
  let s: Vec = [
    RELEASE.x,
    RELEASE.y,
    RELEASE.z,
    (speed * dx) / length,
    (speed * dy) / length,
    (-speed * RELEASE.z) / length,
  ];
  const path: Point[] = [{ t: 0, x: s[0], y: s[1], z: s[2] }];

  for (let step = 1; s[2] > 0 && step < 480; step++) {
    const next = rk4(s, type);
    // Cut the last step exactly at the front of the plate.
    const f = next[2] < 0 ? s[2] / (s[2] - next[2]) : 1;
    path.push({
      t: (step - 1 + f) * DT,
      x: s[0] + (next[0] - s[0]) * f,
      y: s[1] + (next[1] - s[1]) * f,
      z: s[2] + (next[2] - s[2]) * f,
    });
    s = next;
  }
  return path;
}

const gaussian = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

/** A pitch released at `mph` that finishes near the type's usual spot. */
export function throwPitch(type: PitchType, mph: number): Point[] {
  const speed = mph * 1.46667;
  const [tx, ty] = PITCHES[type].target;
  const wantX = tx + gaussian() * 0.28;
  const wantY = ty + gaussian() * 0.3;

  // Shoot, see where it crossed, move the aim by the miss.
  let aimX = wantX;
  let aimY = wantY;
  for (let i = 0; i < 4; i++) {
    const end = fly(type, speed, aimX, aimY).at(-1)!;
    aimX += wantX - end.x;
    aimY += wantY - end.y;
  }
  return fly(type, speed, aimX, aimY);
}
