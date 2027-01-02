import type { Point } from './types';
import { keyOf } from './grid';

const DIRS: readonly Point[] = [
  { x: 1, y: 0 },
  { x: -1, y: 0 },
  { x: 0, y: 1 },
  { x: 0, y: -1 },
];

function wrap(val: number, max: number): number {
  return (val + max) % max;
}

export function findNextStep(
  head: Point,
  cols: number,
  rows: number,
  bodySet: Set<string>,
  food: Map<string, number>
): Point {
  const queue: { point: Point; firstStep: Point | null }[] = [
    { point: head, firstStep: null },
  ];
  const visited = new Set<string>([keyOf(head)]);

  let expansions = 0;
  const maxExpansions = 1600;

  while (queue.length > 0 && expansions < maxExpansions) {
    const current = queue.shift()!;
    expansions++;

    for (const dir of DIRS) {
      const nx = wrap(current.point.x + dir.x, cols);
      const ny = wrap(current.point.y + dir.y, rows);
      const next: Point = { x: nx, y: ny };
      const k = keyOf(next);

      if (visited.has(k) || bodySet.has(k)) continue;

      const firstStep = current.firstStep ?? next;
      if (food.has(k)) {
        return firstStep;
      }

      visited.add(k);
      queue.push({ point: next, firstStep });
    }
  }

  for (const dir of DIRS) {
    const candidate: Point = {
      x: wrap(head.x + dir.x, cols),
      y: wrap(head.y + dir.y, rows),
    };
    if (!bodySet.has(keyOf(candidate))) {
      return candidate;
    }
  }

  return {
    x: wrap(head.x + 1, cols),
    y: head.y,
  };
}
