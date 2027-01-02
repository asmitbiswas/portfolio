import type { Point, SnakeConfig } from './types';
import { getSnakeTheme } from './theme';
import { keyOf, seedContributions, spawnSingleContribution } from './grid';
import { findNextStep } from './pathfinder';
import { renderSnakeFrame } from './renderer';

const DEFAULT_CONFIG: SnakeConfig = {
  cellSize: 13,
  gap: 5,
  stepMs: 115,
  maxBodyLength: 18,
};

export function startBackgroundSnake(
  canvas: HTMLCanvasElement,
  customConfig: Partial<SnakeConfig> = {}
): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const config: SnakeConfig = { ...DEFAULT_CONFIG, ...customConfig };
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let snake: Point[] = [];
  let food = new Map<string, number>();
  let rafId = 0;
  let lastStepTime = 0;
  let destroyed = false;

  function initBoard(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const step = config.cellSize + config.gap;
    cols = Math.max(12, Math.floor(width / step));
    rows = Math.max(10, Math.floor(height / step));

    const startX = Math.floor(cols / 4);
    const startY = Math.floor(rows / 3);
    snake = [
      { x: startX, y: startY },
      { x: (startX - 1 + cols) % cols, y: startY },
      { x: (startX - 2 + cols) % cols, y: startY },
      { x: (startX - 3 + cols) % cols, y: startY },
      { x: (startX - 4 + cols) % cols, y: startY },
    ];

    const occupied = new Set(snake.map(keyOf));
    food = seedContributions(cols, rows, occupied);
  }

  function advanceSnake(): void {
    const bodySet = new Set(snake.slice(0, -1).map(keyOf));
    const next = findNextStep(snake[0], cols, rows, bodySet, food);
    snake.unshift(next);

    const eatenKey = keyOf(next);
    if (food.has(eatenKey)) {
      food.delete(eatenKey);
      const occupied = new Set(snake.map(keyOf));
      spawnSingleContribution(cols, rows, occupied, food);
      if (snake.length > config.maxBodyLength) {
        snake.pop();
      }
    } else {
      snake.pop();
    }
  }

  function frame(timestamp: number): void {
    if (destroyed) return;

    if (timestamp - lastStepTime >= config.stepMs) {
      advanceSnake();
      lastStepTime = timestamp;
    }

    renderSnakeFrame(
      ctx!,
      width,
      height,
      cols,
      rows,
      config,
      getSnakeTheme(),
      food,
      snake
    );

    rafId = window.requestAnimationFrame(frame);
  }

  function onResize(): void {
    initBoard();
    renderSnakeFrame(
      ctx!,
      width,
      height,
      cols,
      rows,
      config,
      getSnakeTheme(),
      food,
      snake
    );
  }

  initBoard();
  renderSnakeFrame(
    ctx,
    width,
    height,
    cols,
    rows,
    config,
    getSnakeTheme(),
    food,
    snake
  );

  window.addEventListener('resize', onResize, { passive: true });
  if (!prefersReducedMotion) {
    rafId = window.requestAnimationFrame(frame);
  }

  return () => {
    destroyed = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
  };
}
