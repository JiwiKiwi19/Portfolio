// Canvas drawing for the catcher's view.
import { RELEASE, type PitchType, type Point } from "./physics";
import { CATCHER, delivery, drawPlayer, RELEASE_POSE, SET, TIRED, warmUp, type Kit } from "./figure";

export type Dot = { x: number; y: number; type: PitchType };

const DOT_TOKEN: Record<PitchType, string> = {
  fourSeam: "--field-chalk",
  slider: "--field-slider",
  curveball: "--primary",
};

const CAMERA_BACK = 7; // ft behind the plate
const CAMERA_HEIGHT = 5.5;
const HORIZON = 0.3;
const PITCHER_Y = 0.505; // where his feet are, as a share of canvas height
const PITCHER_UNIT = 0.052; // canvas heights per foot; larger than life so he reads

/** How long the reliever's two warm-up throws last, in seconds. */
export const WARM_SECONDS = 3.6;

export function drawField(
  canvas: HTMLCanvasElement,
  dots: Dot[],
  ball: { path: Point[]; t: number } | null,
  // Seconds since the fatigue alert, or null while the arm is fine.
  warm: number | null,
) {
  const ctx = canvas.getContext("2d");
  const W = canvas.clientWidth;
  const H = canvas.clientHeight;
  if (!ctx || !W || !H) return;

  const dpr = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const style = getComputedStyle(canvas);
  const color = (token: string, alpha = 1) => `hsl(${style.getPropertyValue(token).trim()} / ${alpha})`;
  const kit: Kit = {
    uniform: color("--field-uniform"),
    accent: color("--field-accent"),
    skin: color("--field-skin"),
    leather: color("--field-leather"),
    line: color("--field-figure"),
  };

  const focal = 0.84 * H;
  const project = (x: number, y: number, z: number) => {
    const scale = focal / (z + CAMERA_BACK);
    return { x: W / 2 + x * scale, y: HORIZON * H - (y - CAMERA_HEIGHT) * scale, scale };
  };
  const polygon = (points: { x: number; y: number }[]) => {
    ctx.beginPath();
    points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.closePath();
  };
  const line = (x1: number, y1: number, x2: number, y2: number, width: number, stroke: string) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  };
  const ellipse = (x: number, y: number, rx: number, ry: number, fill: string) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  };

  // Sky and light banks
  ctx.fillStyle = color("--field-sky");
  ctx.fillRect(0, 0, W, H);
  for (const side of [0.68, 0.9]) {
    for (let i = 0; i < 12; i++) {
      ellipse(W * side + ((i % 4) - 1.5) * 8, H * 0.07 + Math.floor(i / 4) * 7, 2, 2, color("--field-chalk", 0.85));
    }
  }

  // Outfield wall
  ctx.fillStyle = color("--field-wall");
  ctx.fillRect(0, H * 0.27, W, H * 0.07);
  ctx.fillStyle = color("--field-chalk", 0.5);
  ctx.fillRect(0, H * 0.27, W, 2);

  // The bullpen, beyond the left-field wall: back screen, dirt, mound, plate, fence.
  const pen = { left: W * 0.025, width: W * 0.36, top: H * 0.055, ground: H * 0.25 };
  const penUnit = H * 0.026;
  ctx.fillStyle = color("--field-wall", 0.6);
  ctx.fillRect(pen.left, pen.top, pen.width, pen.ground - pen.top);
  ctx.fillStyle = color("--field-dirt");
  ctx.fillRect(pen.left, pen.ground - H * 0.022, pen.width, H * 0.042);
  const moundX = pen.left + pen.width * 0.24;
  const plateX = pen.left + pen.width * 0.82;
  ellipse(moundX, pen.ground + H * 0.004, penUnit * 3, penUnit * 0.6, color("--field-dirt"));
  ctx.fillStyle = color("--field-chalk");
  ctx.fillRect(moundX - penUnit * 1.6, pen.ground - 1, penUnit, 2.5);
  ctx.fillRect(plateX - penUnit * 2, pen.ground - 1, penUnit * 1.1, 2.5);

  if (warm !== null) {
    // Two throws, then hold with the second ball on its way.
    const cycle = WARM_SECONDS / 2;
    const phase = warm >= WARM_SECONDS ? 0.68 : (warm % cycle) / cycle;
    drawPlayer(ctx, warmUp(phase), moundX, pen.ground, penUnit, kit, 1);
    drawPlayer(ctx, CATCHER, plateX, pen.ground, penUnit, kit, -1);
    const k = (phase - 0.6) / 0.25;
    if (k >= 0 && phase < 0.95) {
      const flight = Math.min(1, k);
      const from = { x: moundX + 2.25 * penUnit, y: pen.ground - 5.3 * penUnit };
      const to = { x: plateX - 1.9 * penUnit, y: pen.ground - 2.9 * penUnit };
      const r = Math.max(2, penUnit * 0.3);
      ellipse(
        from.x + (to.x - from.x) * flight,
        from.y + (to.y - from.y) * flight - Math.sin(flight * Math.PI) * penUnit * 0.6,
        r,
        r,
        color("--field-chalk"),
      );
    }
  }

  for (let x = pen.left; x <= pen.left + pen.width + 1; x += pen.width / 4) {
    line(x, pen.top, x, H * 0.27, 1.5, color("--field-chalk", 0.3));
  }
  line(pen.left, pen.top, pen.left + pen.width, pen.top, 2, color("--field-chalk", 0.55));
  ctx.fillStyle = color("--field-chalk", 0.85);
  ctx.font = `900 ${Math.max(10, H * 0.045)}px "Big Shoulders Display", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BULLPEN", pen.left + pen.width / 2, H * 0.31);

  // Grass with mowing stripes running to the vanishing point
  const top = H * 0.34;
  ctx.fillStyle = color("--field-grass");
  ctx.fillRect(0, top, W, H - top);
  ctx.fillStyle = color("--field-grass-alt");
  for (let i = -8; i < 8; i += 2) {
    polygon([
      { x: W / 2 + i * W * 0.02, y: top },
      { x: W / 2 + (i + 1) * W * 0.02, y: top },
      { x: W / 2 + (i + 1) * W * 0.2, y: H },
      { x: W / 2 + i * W * 0.2, y: H },
    ]);
    ctx.fill();
  }
  // Foul lines
  for (const side of [-1, 1]) {
    const from = project(side * 0.8, 0, 0.8);
    const to = project(side * 130, 0, 130);
    line(from.x, from.y, to.x, to.y, 1.5, color("--field-chalk", 0.45));
  }

  // Mound, rubber, plate dirt
  const footX = W / 2;
  const footY = H * PITCHER_Y;
  const unit = H * PITCHER_UNIT;
  ellipse(footX, footY + unit * 0.1, unit * 4.2, unit * 0.85, color("--field-dirt"));
  ctx.fillStyle = color("--field-chalk");
  ctx.fillRect(footX - unit * 1.2, footY - unit * 0.1, unit * 2.4, Math.max(2, unit * 0.22));
  ellipse(W / 2, H * 0.98, H * 0.62, H * 0.17, color("--field-dirt"));
  polygon(
    ([[-0.71, 1.3], [0.71, 1.3], [0.71, 0.7], [0, 0], [-0.71, 0.7]] as const).map(([x, z]) => project(x, 0, z)),
  );
  ctx.fillStyle = color("--field-chalk");
  ctx.fill();

  // Strike zone: thin, and wholly below the pitcher's feet
  const topLeft = project(-0.71, 3.5, 0);
  const bottomRight = project(0.71, 1.5, 0);
  const zoneW = bottomRight.x - topLeft.x;
  const zoneH = bottomRight.y - topLeft.y;
  ctx.lineWidth = 1;
  ctx.strokeStyle = color("--field-chalk", 0.2);
  ctx.beginPath();
  for (const third of [1 / 3, 2 / 3]) {
    ctx.moveTo(topLeft.x + zoneW * third, topLeft.y);
    ctx.lineTo(topLeft.x + zoneW * third, bottomRight.y);
    ctx.moveTo(topLeft.x, topLeft.y + zoneH * third);
    ctx.lineTo(bottomRight.x, topLeft.y + zoneH * third);
  }
  ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = color("--field-chalk", 0.75);
  ctx.strokeRect(topLeft.x, topLeft.y, zoneW, zoneH);

  // The pitcher: delivering while a pitch is live, otherwise set, or spent after an alert.
  const spent = warm !== null && !ball;
  const pose = ball ? delivery(ball.t) : spent ? TIRED : SET;
  drawPlayer(ctx, pose, footX, footY, unit, kit, 0, spent);

  // Where earlier pitches crossed
  dots.forEach((dot, i) => {
    const p = project(dot.x, dot.y, 0);
    const radius = Math.max(3, p.scale * 0.06);
    ellipse(p.x, p.y, radius + 1, radius + 1, color("--field-figure", 0.6));
    ellipse(p.x, p.y, radius, radius, color(DOT_TOKEN[dot.type], i === dots.length - 1 ? 1 : 0.65));
  });

  if (!ball) return;
  const { path, t } = ball;

  if (t < 0) {
    // Still in his hand once the hands have separated
    if (t > -0.2) {
      ellipse(footX + pose.hR[0] * unit, footY - pose.hR[1] * unit, unit * 0.2, unit * 0.2, color("--field-chalk"));
    }
    return;
  }

  // The drawn pitcher is bigger than the simulated one, so the path starts at his
  // hand and eases onto the true trajectory by the time it reaches the plate.
  const release = project(RELEASE.x, RELEASE.y, RELEASE.z);
  const offX = footX + RELEASE_POSE.hR[0] * unit - release.x;
  const offY = footY - RELEASE_POSE.hR[1] * unit - release.y;
  const flightTime = path[path.length - 1].t;
  const place = (point: { t: number; x: number; y: number; z: number }) => {
    const p = project(point.x, point.y, point.z);
    const k = 1 - Math.min(1, point.t / flightTime);
    return { x: p.x + offX * k, y: p.y + offY * k, scale: p.scale };
  };

  // Position at time t, between samples
  let i = path.findIndex((point) => point.t >= t);
  if (i < 0) i = path.length - 1;
  const a = path[Math.max(0, i - 1)];
  const b = path[i];
  const f = b.t === a.t ? 1 : Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t)));
  const at = place({
    t,
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    z: a.z + (b.z - a.z) * f,
  });

  // Trail
  const trail = path.slice(Math.max(0, i - 24), i).map(place);
  trail.push(at);
  ctx.lineCap = "round";
  for (let k = 1; k < trail.length; k++) {
    line(
      trail[k - 1].x,
      trail[k - 1].y,
      trail[k].x,
      trail[k].y,
      Math.max(1, trail[k].scale * 0.1),
      color("--field-chalk", (k / trail.length) * 0.4),
    );
  }

  const r = Math.max(2.5, at.scale * 0.135);
  ellipse(at.x, at.y, r, r, color("--field-chalk"));
  if (r > 5) {
    // Seams
    ctx.strokeStyle = color("--primary");
    ctx.lineWidth = 1.2;
    for (const side of [-1, 1]) {
      const spin = t * 25;
      ctx.beginPath();
      ctx.arc(
        at.x + Math.cos(spin) * r * 1.25 * side,
        at.y + Math.sin(spin) * r * 1.25 * side,
        r,
        spin + (side > 0 ? Math.PI - 0.7 : -0.7),
        spin + (side > 0 ? Math.PI + 0.7 : 0.7),
      );
      ctx.stroke();
    }
  }
}
