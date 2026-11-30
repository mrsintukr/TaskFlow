/**
 * Pure geometry and timing helpers for the home page 3D scene.
 * Kept free of React and three.js so they can be unit tested with `tsx --test`.
 */

export type Vec3 = [number, number, number];

export const STAGE_IDS = ['stack', 'queue', 'list', 'tree'] as const;
export type StageId = (typeof STAGE_IDS)[number];

export const BLOCK_COUNT = 5;
/** Block width (x), height (y), depth (z) in world units. */
export const BLOCK_SIZE: Vec3 = [1.5, 0.62, 1.0];

/** Block index that animates push/pop while the stack stage is showing. */
export const PUSH_BLOCK_INDEX = BLOCK_COUNT - 1;
/** World units the pending block hovers above its resting place. */
export const PUSH_LIFT = 1.3;

interface StageDefinition {
  id: StageId;
  /** Block resting positions (centers). */
  layout: Vec3[];
  /** World extents that must fit inside the canvas. */
  extentW: number;
  extentH: number;
  /** World y the camera looks at. */
  focusY: number;
  values: number[];
  addresses: string[];
  /** Index of the block drawn in the accent color. */
  activeIndex: number;
}

const CONTIGUOUS_ADDRESSES = ['0x1000', '0x1004', '0x1008', '0x100C', '0x1010'];

export const STAGES: Record<StageId, StageDefinition> = {
  stack: {
    id: 'stack',
    layout: [0, 1, 2, 3, 4].map((i): Vec3 => [0, (i - 2) * 0.72, 0]),
    extentW: 3.2,
    extentH: 5.2,
    focusY: 0.65,
    values: [42, 17, 8, 23, 5],
    addresses: CONTIGUOUS_ADDRESSES,
    activeIndex: PUSH_BLOCK_INDEX,
  },
  queue: {
    id: 'queue',
    layout: [0, 1, 2, 3, 4].map((i): Vec3 => [(i - 2) * 1.85, 0, 0]),
    extentW: 8.4,
    extentH: 2.8,
    focusY: 0,
    values: [42, 17, 8, 23, 5],
    addresses: CONTIGUOUS_ADDRESSES,
    activeIndex: 0,
  },
  list: {
    id: 'list',
    layout: [
      [-4.4, 0.35, 0.5],
      [-2.2, -0.3, -0.5],
      [0, 0.4, 0.4],
      [2.2, -0.35, -0.5],
      [4.4, 0.3, 0.4],
    ],
    extentW: 10.8,
    extentH: 3.4,
    focusY: 0,
    values: [42, 17, 8, 23, 5],
    addresses: ['0x2040', '0x20A8', '0x2010', '0x2090', '0x2058'],
    activeIndex: 0,
  },
  tree: {
    id: 'tree',
    layout: [
      [0.55, 1.4, 0],
      [-1.55, 0.2, 0],
      [2.65, 0.2, 0],
      [-2.65, -1.0, 0],
      [-0.45, -1.0, 0],
    ],
    extentW: 6.8,
    extentH: 4.2,
    focusY: 0.2,
    values: [17, 8, 23, 5, 12],
    addresses: ['0x3000', '0x3018', '0x3030', '0x3048', '0x3060'],
    activeIndex: 0,
  },
};

/** Directed pointer edges drawn while the list stage is showing. */
export const LIST_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
];

/** Parent -> child edges drawn while the tree stage is showing. */
export const TREE_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
];

const TREE_CHILDREN: Record<number, [number | null, number | null]> = {
  0: [1, 2],
  1: [3, 4],
  2: [null, null],
  3: [null, null],
  4: [null, null],
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function smoothstep(x: number): number {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function stageIdFromIndex(index: number): StageId {
  return STAGE_IDS[clamp(Math.round(index), 0, STAGE_IDS.length - 1)];
}

/**
 * Maps the viewport reference line to a continuous stage value in [0, n - 1].
 * `centers` are the vertical centers of the story steps in document order.
 * The value holds close to each integer while the step is centered, and eases
 * across the gap between two steps.
 */
export function stageFromCenters(centers: number[], referenceY: number): number {
  const n = centers.length;
  if (n === 0) return 0;
  if (referenceY <= centers[0]) return 0;
  if (referenceY >= centers[n - 1]) return n - 1;
  for (let i = 0; i < n - 1; i += 1) {
    const a = centers[i];
    const b = centers[i + 1];
    if (referenceY >= a && referenceY <= b) {
      const span = b - a;
      if (span <= 0) return i;
      const f = (referenceY - a) / span;
      return i + smoothstep((f - 0.25) / 0.5);
    }
  }
  return n - 1;
}

export interface BlendedStage {
  positions: Vec3[];
  extentW: number;
  extentH: number;
  focusY: number;
}

/** Interpolates block positions and framing between neighbouring stages. */
export function blendStage(stage: number): BlendedStage {
  const s = clamp(stage, 0, STAGE_IDS.length - 1);
  const lo = Math.floor(s);
  const hi = Math.min(lo + 1, STAGE_IDS.length - 1);
  const f = smoothstep(s - lo);
  const a = STAGES[STAGE_IDS[lo]];
  const b = STAGES[STAGE_IDS[hi]];
  const positions: Vec3[] = a.layout.map((p, i) => [
    lerp(p[0], b.layout[i][0], f),
    lerp(p[1], b.layout[i][1], f),
    lerp(p[2], b.layout[i][2], f),
  ]);
  return {
    positions,
    extentW: lerp(a.extentW, b.extentW, f),
    extentH: lerp(a.extentH, b.extentH, f),
    focusY: lerp(a.focusY, b.focusY, f),
  };
}

/** 1 when `stage` is exactly `index`, falling linearly to 0 one stage away. */
export function stageWeight(stage: number, index: number): number {
  return clamp(1 - Math.abs(stage - index), 0, 1);
}

/**
 * Push/pop loop for the top block of the stack.
 * Returns 0 when the block rests on the stack and 1 when it hovers above it.
 */
export const PUSH_POP_PERIOD = 8;
export function pushPopLift(timeSeconds: number): number {
  const u = ((timeSeconds % PUSH_POP_PERIOD) + PUSH_POP_PERIOD) % PUSH_POP_PERIOD;
  if (u < 1.4) return 1;
  if (u < 2.2) return 1 - smoothstep((u - 1.4) / 0.8);
  if (u < 5.0) return 0;
  if (u < 5.8) return smoothstep((u - 5.0) / 0.8);
  return 1;
}

/** True while the loop is showing the pushed (resting) state. */
export function isPushedState(timeSeconds: number): boolean {
  return pushPopLift(timeSeconds) < 0.5;
}

/**
 * Shortens the segment a -> b so it starts and ends on the surfaces of two
 * axis-aligned boxes centered at a and b (both with the same half extents),
 * plus a small gap. Returns null when the boxes touch or overlap along the segment.
 */
export function edgeEndpoints(
  a: Vec3,
  b: Vec3,
  half: Vec3,
  gap = 0.08
): { start: Vec3; end: Vec3 } | null {
  const d: Vec3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  let tExit = Infinity;
  for (let k = 0; k < 3; k += 1) {
    const mag = Math.abs(d[k]);
    if (mag > 1e-9) tExit = Math.min(tExit, half[k] / mag);
  }
  if (!Number.isFinite(tExit)) return null;
  const len = Math.hypot(d[0], d[1], d[2]);
  const tGap = gap / len;
  const t0 = tExit + tGap;
  const t1 = 1 - tExit - tGap;
  if (t0 >= t1) return null;
  return {
    start: [a[0] + d[0] * t0, a[1] + d[1] * t0, a[2] + d[2] * t0],
    end: [a[0] + d[0] * t1, a[1] + d[1] * t1, a[2] + d[2] * t1],
  };
}

export interface BlockInfo {
  index: number;
  value: number;
  address: string;
  /** Short role label drawn on the block, or null. */
  tag: string | null;
  isActive: boolean;
  /** Address of the next node, or 'NULL'. Only meaningful for the list stage. */
  next: string;
  /** Child values, or 'NULL'. Only meaningful for the tree stage. */
  left: string;
  right: string;
}

const STAGE_TAGS: Record<StageId, Record<number, string>> = {
  stack: { 4: 'top' },
  queue: { 0: 'front', 4: 'rear' },
  list: { 0: 'head' },
  tree: { 0: 'root' },
};

export function getBlockInfo(stageId: StageId, index: number): BlockInfo {
  const stage = STAGES[stageId];
  const i = clamp(index, 0, BLOCK_COUNT - 1);
  const children = TREE_CHILDREN[i] ?? [null, null];
  return {
    index: i,
    value: stage.values[i],
    address: stage.addresses[i],
    tag: STAGE_TAGS[stageId][i] ?? null,
    isActive: stage.activeIndex === i,
    next: i < BLOCK_COUNT - 1 ? stage.addresses[i + 1] : 'NULL',
    left: children[0] === null ? 'NULL' : String(stage.values[children[0]]),
    right: children[1] === null ? 'NULL' : String(stage.values[children[1]]),
  };
}
