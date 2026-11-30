import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BLOCK_COUNT,
  BLOCK_SIZE,
  LIST_EDGES,
  PUSH_POP_PERIOD,
  STAGES,
  STAGE_IDS,
  TREE_EDGES,
  blendStage,
  edgeEndpoints,
  getBlockInfo,
  pushPopLift,
  stageFromCenters,
  stageIdFromIndex,
  stageWeight,
  type Vec3,
} from './homeScene';

const HALF: Vec3 = [BLOCK_SIZE[0] / 2, BLOCK_SIZE[1] / 2, BLOCK_SIZE[2] / 2];

test('every stage defines one position, value and address per block', () => {
  for (const id of STAGE_IDS) {
    const stage = STAGES[id];
    assert.equal(stage.layout.length, BLOCK_COUNT, `${id} layout`);
    assert.equal(stage.values.length, BLOCK_COUNT, `${id} values`);
    assert.equal(stage.addresses.length, BLOCK_COUNT, `${id} addresses`);
    assert.ok(stage.activeIndex >= 0 && stage.activeIndex < BLOCK_COUNT);
  }
});

test('blocks in every stage layout do not overlap each other', () => {
  for (const id of STAGE_IDS) {
    const layout = STAGES[id].layout;
    for (let a = 0; a < layout.length; a += 1) {
      for (let b = a + 1; b < layout.length; b += 1) {
        const overlaps = [0, 1, 2].every(
          (k) => Math.abs(layout[a][k] - layout[b][k]) < BLOCK_SIZE[k]
        );
        assert.equal(overlaps, false, `${id}: blocks ${a} and ${b} overlap`);
      }
    }
  }
});

test('stage addresses are contiguous for stack and queue and scattered for the list', () => {
  const parse = (hex: string) => Number.parseInt(hex, 16);
  for (const id of ['stack', 'queue'] as const) {
    const addrs = STAGES[id].addresses.map(parse);
    addrs.slice(1).forEach((addr, i) => assert.equal(addr - addrs[i], 4));
  }
  const list = STAGES.list.addresses.map(parse);
  const sorted = [...list].sort((a, b) => a - b);
  assert.notDeepEqual(list, sorted);
  assert.equal(new Set(list).size, BLOCK_COUNT);
});

test('tree values form a valid binary search tree', () => {
  const v = STAGES.tree.values;
  for (const [parent, child] of TREE_EDGES) {
    const isLeft = child === (parent === 0 ? 1 : 3);
    if (isLeft) assert.ok(v[child] < v[parent], `left child ${child} of ${parent}`);
    else assert.ok(v[child] > v[parent], `right child ${child} of ${parent}`);
  }
});

test('stageIdFromIndex rounds and clamps', () => {
  assert.equal(stageIdFromIndex(-3), 'stack');
  assert.equal(stageIdFromIndex(0.4), 'stack');
  assert.equal(stageIdFromIndex(0.6), 'queue');
  assert.equal(stageIdFromIndex(2), 'list');
  assert.equal(stageIdFromIndex(99), 'tree');
});

test('stageFromCenters clamps outside the steps and holds near each step', () => {
  const centers = [100, 500, 900, 1300];
  assert.equal(stageFromCenters(centers, 0), 0);
  assert.equal(stageFromCenters(centers, 100), 0);
  assert.equal(stageFromCenters(centers, 1300), 3);
  assert.equal(stageFromCenters(centers, 5000), 3);
  assert.equal(stageFromCenters([], 10), 0);
  // 10% of the way to the next step is still the previous stage.
  assert.equal(stageFromCenters(centers, 140), 0);
  // Halfway is exactly between.
  assert.equal(stageFromCenters(centers, 300), 0.5);
  // 90% of the way is already the next stage.
  assert.equal(stageFromCenters(centers, 460), 1);
});

test('stageFromCenters never decreases as the reference line moves down the page', () => {
  const centers = [100, 500, 900, 1300];
  let previous = -Infinity;
  for (let y = 0; y <= 1400; y += 7) {
    const value = stageFromCenters(centers, y);
    assert.ok(value >= previous, `value dropped at y=${y}`);
    previous = value;
  }
});

test('blendStage returns exact layouts at integer stages and midpoints between them', () => {
  STAGE_IDS.forEach((id, index) => {
    const blend = blendStage(index);
    assert.deepEqual(blend.positions, STAGES[id].layout);
    assert.equal(blend.extentW, STAGES[id].extentW);
    assert.equal(blend.focusY, STAGES[id].focusY);
  });
  const mid = blendStage(0.5);
  const expectedX = (STAGES.stack.layout[0][0] + STAGES.queue.layout[0][0]) / 2;
  assert.ok(Math.abs(mid.positions[0][0] - expectedX) < 1e-9);
  assert.deepEqual(blendStage(-5).positions, STAGES.stack.layout);
  assert.deepEqual(blendStage(50).positions, STAGES.tree.layout);
});

test('stageWeight peaks at its own stage and fades one stage away', () => {
  assert.equal(stageWeight(2, 2), 1);
  assert.equal(stageWeight(1.5, 2), 0.5);
  assert.equal(stageWeight(0, 2), 0);
  assert.equal(stageWeight(3, 2), 0);
});

test('pushPopLift stays within 0..1, repeats each period, and visits both extremes', () => {
  let min = 1;
  let max = 0;
  for (let t = 0; t < PUSH_POP_PERIOD; t += 0.05) {
    const lift = pushPopLift(t);
    assert.ok(lift >= 0 && lift <= 1);
    assert.ok(Math.abs(lift - pushPopLift(t + PUSH_POP_PERIOD)) < 1e-9);
    min = Math.min(min, lift);
    max = Math.max(max, lift);
  }
  assert.equal(min, 0);
  assert.equal(max, 1);
  assert.ok(pushPopLift(-1) >= 0 && pushPopLift(-1) <= 1);
});

test('edgeEndpoints starts and ends on box surfaces with a gap', () => {
  const a: Vec3 = [0, 0, 0];
  const b: Vec3 = [4, 0, 0];
  const ends = edgeEndpoints(a, b, HALF, 0.1);
  assert.ok(ends);
  assert.ok(Math.abs(ends.start[0] - (HALF[0] + 0.1)) < 1e-9);
  assert.ok(Math.abs(ends.end[0] - (4 - HALF[0] - 0.1)) < 1e-9);
});

test('edgeEndpoints exits through the nearest face and returns null when boxes touch', () => {
  const down = edgeEndpoints([0, 1.4, 0], [-2, 0.2, 0], HALF, 0);
  assert.ok(down);
  // Steeper than wide relative to half extents, so it leaves through the bottom face.
  assert.ok(Math.abs(down.start[1] - (1.4 - HALF[1])) < 1e-9);
  assert.equal(edgeEndpoints([0, 0, 0], [1, 0, 0], HALF), null);
  assert.equal(edgeEndpoints([0, 0, 0], [0, 0, 0], HALF), null);
});

test('every list and tree edge has visible length in its own layout', () => {
  for (const [from, to] of LIST_EDGES) {
    const layout = STAGES.list.layout;
    assert.ok(edgeEndpoints(layout[from], layout[to], HALF), `list edge ${from}->${to}`);
  }
  for (const [from, to] of TREE_EDGES) {
    const layout = STAGES.tree.layout;
    assert.ok(edgeEndpoints(layout[from], layout[to], HALF), `tree edge ${from}->${to}`);
  }
});

test('getBlockInfo reports roles, pointers and NULL terminators', () => {
  const top = getBlockInfo('stack', 4);
  assert.equal(top.tag, 'top');
  assert.equal(top.isActive, true);

  assert.equal(getBlockInfo('queue', 0).tag, 'front');
  assert.equal(getBlockInfo('queue', 4).tag, 'rear');

  const head = getBlockInfo('list', 0);
  assert.equal(head.tag, 'head');
  assert.equal(head.next, STAGES.list.addresses[1]);
  assert.equal(getBlockInfo('list', 4).next, 'NULL');

  const root = getBlockInfo('tree', 0);
  assert.equal(root.tag, 'root');
  assert.equal(root.left, String(STAGES.tree.values[1]));
  assert.equal(root.right, String(STAGES.tree.values[2]));
  assert.equal(getBlockInfo('tree', 2).left, 'NULL');

  assert.equal(getBlockInfo('stack', 99).index, BLOCK_COUNT - 1);
});
