// Ballplayers drawn as filled, jointed figures. A pose is joint positions in feet
// from a spot on the ground (x to the viewer's right, y up). R is the throwing side.

type Joint = "head" | "sR" | "sL" | "eR" | "eL" | "hR" | "hL" | "pR" | "pL" | "kR" | "kL" | "fR" | "fL";
export type Pose = Record<Joint, readonly [number, number]>;

// The pitcher, seen by the catcher: a right-hander, so his throwing arm is on our left.
export const SET: Pose = {
  head: [0, 5.75], sR: [-0.7, 4.95], sL: [0.7, 4.95], eR: [-1.05, 4.0], eL: [1.05, 4.0],
  hR: [-0.12, 4.15], hL: [0.18, 4.2], pR: [-0.4, 3.15], pL: [0.4, 3.15], kR: [-0.5, 1.65],
  kL: [0.5, 1.65], fR: [-0.55, 0.15], fL: [0.55, 0.15],
};
const LEG_LIFT: Pose = {
  head: [-0.3, 5.75], sR: [-0.95, 4.95], sL: [0.35, 5.0], eR: [-1.25, 4.1], eL: [0.7, 4.1],
  hR: [-0.45, 4.35], hL: [-0.15, 4.4], pR: [-0.65, 3.15], pL: [0.1, 3.2], kR: [-0.65, 1.65],
  kL: [0.4, 3.7], fR: [-0.55, 0.15], fL: [-0.05, 2.1],
};
const STRIDE: Pose = {
  head: [0, 5.35], sR: [-0.75, 4.65], sL: [0.65, 4.55], eR: [-1.8, 4.6], eL: [1.55, 4.25],
  hR: [-1.7, 5.85], hL: [1.8, 3.8], pR: [-0.5, 2.85], pL: [0.35, 2.8], kR: [-1.2, 1.55],
  kL: [1.0, 1.75], fR: [-1.0, 0.3], fL: [1.05, -0.1],
};
export const RELEASE_POSE: Pose = {
  head: [0.3, 5.0], sR: [-0.5, 4.55], sL: [0.85, 4.15], eR: [-1.45, 5.15], eL: [1.3, 3.25],
  hR: [-1.55, 6.35], hL: [0.6, 3.5], pR: [-0.35, 2.7], pL: [0.45, 2.65], kR: [-1.15, 1.55],
  kL: [1.1, 1.55], fR: [-1.55, 0.85], fL: [0.85, -0.25],
};
const FOLLOW: Pose = {
  head: [0.35, 3.95], sR: [-0.4, 3.85], sL: [1.05, 3.6], eR: [0.15, 2.65], eL: [1.75, 2.8],
  hR: [1.25, 1.7], hL: [1.35, 3.2], pR: [-0.35, 2.7], pL: [0.45, 2.55], kR: [-1.25, 2.2],
  kL: [1.1, 1.4], fR: [-1.7, 1.75], fL: [0.85, -0.25],
};
/** Spent: bent over with his hands on his knees. */
export const TIRED: Pose = {
  head: [0, 4.0], sR: [-0.95, 3.6], sL: [0.95, 3.6], eR: [-1.45, 2.6], eL: [1.45, 2.6],
  hR: [-0.9, 1.7], hL: [0.9, 1.7], pR: [-0.5, 2.5], pL: [0.5, 2.5], kR: [-0.9, 1.6],
  kL: [0.9, 1.6], fR: [-1.2, 0.15], fL: [1.2, 0.15],
};

// The reliever and his catcher are seen side on, throwing left to right.
const PEN_SET: Pose = {
  head: [0.1, 5.7], sR: [-0.2, 4.9], sL: [0.2, 4.9], eR: [-0.2, 3.85], eL: [0.6, 3.9],
  hR: [0.7, 4.15], hL: [0.85, 4.2], pR: [-0.2, 3.1], pL: [0.2, 3.1], kR: [-0.3, 1.65],
  kL: [0.35, 1.65], fR: [-0.5, 0.15], fL: [0.5, 0.15],
};
const PEN_LOAD: Pose = {
  head: [-0.2, 5.55], sR: [-0.65, 4.8], sL: [0.15, 4.75], eR: [-1.7, 4.8], eL: [1.15, 4.45],
  hR: [-1.85, 6.0], hL: [2.0, 4.3], pR: [-0.5, 3.0], pL: [0, 3.0], kR: [-1.0, 1.65],
  kL: [1.3, 2.3], fR: [-1.1, 0.15], fL: [1.6, 0.9],
};
const PEN_RELEASE: Pose = {
  head: [1.0, 4.9], sR: [0.35, 4.45], sL: [0.8, 4.3], eR: [1.2, 5.25], eL: [0.6, 3.35],
  hR: [2.25, 5.3], hL: [1.25, 3.6], pR: [-0.3, 2.8], pL: [0.2, 2.75], kR: [-1.35, 1.8],
  kL: [1.6, 1.7], fR: [-2.2, 1.0], fL: [1.75, 0.15],
};
export const CATCHER: Pose = {
  head: [-0.15, 3.85], sR: [0.1, 3.05], sL: [-0.25, 3.05], eR: [0.35, 2.1], eL: [-1.1, 2.55],
  hR: [-0.35, 1.7], hL: [-1.9, 2.9], pR: [0.55, 1.4], pL: [0.3, 1.4], kR: [-0.35, 1.0],
  kL: [-0.95, 1.85], fR: [0.55, 0.15], fL: [-0.6, 0.15],
};

const blend = (a: Pose, b: Pose, k: number): Pose => {
  const e = k * k * (3 - 2 * k);
  return Object.fromEntries(
    (Object.keys(a) as Joint[]).map((j) => [j, [a[j][0] + (b[j][0] - a[j][0]) * e, a[j][1] + (b[j][1] - a[j][1]) * e]]),
  ) as unknown as Pose;
};

const along = (keys: [number, Pose][], t: number): Pose => {
  const i = keys.findIndex(([at]) => at >= t);
  if (i === 0) return keys[0][1];
  if (i < 0) return keys[keys.length - 1][1];
  const [from, a] = keys[i - 1];
  const [to, b] = keys[i];
  return blend(a, b, (t - from) / (to - from));
};

/** Seconds of flight time before release during which the pitcher winds up. */
export const WINDUP = 0.45;

/** The delivery at time t, with release at t = 0. */
export const delivery = (t: number) =>
  along(
    [
      [-WINDUP, SET],
      [-0.25, LEG_LIFT],
      [-0.11, STRIDE],
      [0, RELEASE_POSE],
      [0.22, FOLLOW],
    ],
    t,
  );

/** The reliever's warm-up throw, phase 0 to 1; he lets go at 0.6. */
export const warmUp = (phase: number) =>
  along(
    [
      [0, PEN_SET],
      [0.35, PEN_LOAD],
      [0.6, PEN_RELEASE],
      [0.85, PEN_RELEASE],
      [1, PEN_SET],
    ],
    phase,
  );

export type Kit = { uniform: string; accent: string; skin: string; leather: string; line: string };

export function drawPlayer(
  ctx: CanvasRenderingContext2D,
  pose: Pose,
  originX: number,
  originY: number,
  unit: number,
  kit: Kit,
  // Which way he looks: toward us (0), or side on to the right (1) or left (-1).
  facing: -1 | 0 | 1 = 0,
  headDown = false,
) {
  type P = { x: number; y: number };
  const at = (joint: Joint): P => ({ x: originX + pose[joint][0] * unit, y: originY - pose[joint][1] * unit });
  const mid = (a: P, b: P): P => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

  // A tapered, round-ended limb segment; radii in feet.
  const segment = (a: P, ra: number, b: P, rb: number) => {
    const angle = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.moveTo(a.x + Math.cos(angle + Math.PI / 2) * ra * unit, a.y + Math.sin(angle + Math.PI / 2) * ra * unit);
    ctx.arc(a.x, a.y, ra * unit, angle + Math.PI / 2, angle - Math.PI / 2);
    ctx.arc(b.x, b.y, rb * unit, angle - Math.PI / 2, angle + Math.PI / 2);
    ctx.closePath();
  };
  // Outline then fill, so overlapping pieces of one part merge and parts stay distinct.
  const part = (color: string, trace: () => void) => {
    ctx.beginPath();
    trace();
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(1.5, unit * 0.16);
    ctx.strokeStyle = kit.line;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fill();
  };
  const oval = (p: P, rx: number, ry: number) => ctx.ellipse(p.x, p.y, rx * unit, ry * unit, 0, 0, Math.PI * 2);
  const leg = (hip: Joint, knee: Joint, foot: Joint) => {
    part(kit.uniform, () => {
      segment(at(hip), 0.42, at(knee), 0.27);
      segment(at(knee), 0.27, at(foot), 0.17);
    });
    part(kit.line, () => oval({ x: at(foot).x + facing * unit * 0.15, y: at(foot).y }, 0.34, 0.19));
  };

  const hips = mid(at("pR"), at("pL"));
  const chest = mid(at("sR"), at("sL"));
  const span = (a: Joint, b: Joint) => Math.abs(pose[a][0] - pose[b][0]) / 2;
  // Unit normal to the spine, for giving the torso its width.
  const length = Math.hypot(chest.x - hips.x, chest.y - hips.y) || 1;
  const nx = -(chest.y - hips.y) / length;
  const ny = (chest.x - hips.x) / length;
  const across = (p: P, half: number) => ({ x: p.x + nx * half * unit, y: p.y + ny * half * unit });
  const shoulders = Math.max(0.48, span("sR", "sL") + 0.16);
  const waist = Math.max(0.38, span("pR", "pL") + 0.2);

  // A leg kicked up toward us passes in front of the jersey; otherwise it sits behind.
  const lifted = pose.kL[1] > pose.pL[1] - 0.2;
  leg("pR", "kR", "fR");
  if (!lifted) leg("pL", "kL", "fL");
  // Torso, broad at the shoulders and narrower at the waist
  part(kit.uniform, () => {
    const corners = [
      across(hips, waist + 0.08),
      across(mid(hips, chest), waist - 0.02),
      across(chest, shoulders),
      across(chest, -shoulders),
      across(mid(hips, chest), -(waist - 0.02)),
      across(hips, -(waist + 0.08)),
      { x: hips.x, y: hips.y + unit * 0.4 },
    ];
    corners.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
  });
  // Belt
  ctx.beginPath();
  const belt = { x: hips.x + (chest.x - hips.x) * 0.1, y: hips.y + (chest.y - hips.y) * 0.1 };
  ctx.moveTo(across(belt, waist).x, across(belt, waist).y);
  ctx.lineTo(across(belt, -waist).x, across(belt, -waist).y);
  ctx.lineWidth = unit * 0.18;
  ctx.strokeStyle = kit.accent;
  ctx.stroke();
  if (lifted) leg("pL", "kL", "fL");

  // Neck, head, cap
  const head = at("head");
  part(kit.skin, () => segment(chest, 0.2, head, 0.2));
  part(kit.skin, () => oval(head, 0.47, 0.54));
  if (facing === 0 && !headDown) {
    ctx.fillStyle = kit.line;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      oval({ x: head.x + side * unit * 0.18, y: head.y + unit * 0.04 }, 0.065, 0.065);
      ctx.fill();
    }
  }
  const brim = head.y + unit * (headDown ? 0.16 : -0.16);
  part(kit.accent, () => {
    ctx.ellipse(head.x, brim, unit * 0.52, unit * (headDown ? 0.72 : 0.52), 0, Math.PI, Math.PI * 2);
    ctx.closePath();
  });
  part(kit.accent, () => oval({ x: head.x + facing * unit * 0.3, y: brim }, facing ? 0.5 : 0.58, 0.11));

  // Arms: short jersey sleeve, dark undershirt to the wrist
  for (const [shoulder, elbow, hand] of [
    ["sR", "eR", "hR"],
    ["sL", "eL", "hL"],
  ] as const) {
    part(kit.accent, () => segment(at(elbow), 0.2, at(hand), 0.13));
    part(kit.uniform, () => segment(at(shoulder), 0.27, at(elbow), 0.2));
    part(kit.skin, () => oval(at(hand), 0.18, 0.18));
  }
  // Glove
  const glove = at("hL");
  part(kit.leather, () => {
    oval(glove, 0.38, 0.44);
    segment(glove, 0.2, { x: glove.x - unit * 0.34, y: glove.y - unit * 0.3 }, 0.12);
  });
}
