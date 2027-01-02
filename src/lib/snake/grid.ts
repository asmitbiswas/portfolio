import type { Point } from './types';

export function keyOf(p: Point): string {
  return `${p.x},${p.y}`;
}

export function seedContributions(
  cols: number,
  rows: number,
  occupied: Set<string>,
  density = 0.085
): Map<string, number> {
  const food = new Map<string, number>();
  const total = cols * rows;
  const targetCount = Math.max(12, Math.floor(total * density));

  let attempts = 0;
  while (food.size < targetCount && attempts < total * 3) {
    attempts++;
    const x = Math.floor(Math.random() * cols);
    const y = Math.floor(Math.random() * rows);
    const k = `${x},${y}`;
    if (!occupied.has(k) && !food.has(k)) {
      const level = Math.floor(Math.random() * 4) + 1;
      food.set(k, level);
    }
  }

  return food;
}

export function spawnSingleContribution(
  cols: number,
  rows: number,
  occupied: Set<string>,
  food: Map<string, number>
): void {
  const maxAttempts = 60;
  for (let i = 0; i < maxAttempts; i++) {
    const x = Math.floor(Math.random() * cols);
    const y = Math.floor(Math.random() * rows);
    const k = `${x},${y}`;
    if (!occupied.has(k) && !food.has(k)) {
      food.set(k, Math.floor(Math.random() * 4) + 1);
      return;
    }
  }
}
