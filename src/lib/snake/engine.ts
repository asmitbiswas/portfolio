import type { Point, SnakeConfig } from './types';
import { getSnakeTheme } from './theme';
import { keyOf, seedContributions, spawnSingleContribution } from './grid';
import { findNextStep } from './pathfinder';
import { createStaticGridBuffer, renderSnakeFrame } from './renderer';

const DEFAULT_CONFIG: SnakeConfig = {
  cellSize: 13,
  gap: 5,
  stepMs: 120,
  maxBodyLength: 18,
};

export function startBackgroundSnake(
  canvas: HTMLCanvasElement,
  customConfig: Partial<SnakeConfig> = {}
): () => void {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return () => {};

  const config: SnakeConfig = { ...DEFAULT_CONFIG, ...customConfig };
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let cols = 0;
  let rows = 0;
  let snake: Point[] = [];
  let food = new Map<string, number>();
  let staticBuffer: HTMLCanvasElement | null = null;
  let rafId = 0;
  let resizeTimer = 0;
  let lastStepTime = 0;
  let destroyed = false;

  function rebuildStaticBuffer(): void {
    staticBuffer = createStaticGridBuffer(
      width,
      height,
      dpr,
      cols,
      rows,
      config,
      getSnakeTheme()
    );
  }

  function draw(): void {
    if (!staticBuffer) return;
    renderSnakeFrame(
      ctx!,
      width,
      height,
      cols,
      rows,
      config,
      getSnakeTheme(),
      staticBuffer,
      food,
      snake
    );
  }

  function initBoard(): void {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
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

    const startX = Math.floor(cols / 8);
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
    rebuildStaticBuffer();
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
    if (destroyed || document.hidden) return;

    if (timestamp - lastStepTime >= config.stepMs) {
      advanceSnake();
      draw();
      lastStepTime = timestamp;
    }

    rafId = window.requestAnimationFrame(frame);
  }

  function onResize(): void {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (destroyed) return;
      initBoard();
      draw();
    }, 120);
  }

  function onVisibilityChange(): void {
    if (destroyed || prefersReducedMotion) return;
    if (document.hidden) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    } else if (!rafId) {
      lastStepTime = performance.now();
      rafId = window.requestAnimationFrame(frame);
    }
  }

  const themeObserver = new MutationObserver(() => {
    if (destroyed) return;
    rebuildStaticBuffer();
    draw();
  });
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  initBoard();
  draw();

  window.addEventListener('resize', onResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  if (!prefersReducedMotion && !document.hidden) {
    lastStepTime = performance.now() - config.stepMs;
    rafId = window.requestAnimationFrame(frame);
  }

  return () => {
    destroyed = true;
    if (rafId) window.cancelAnimationFrame(rafId);
    if (resizeTimer) window.clearTimeout(resizeTimer);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    themeObserver.disconnect();
    staticBuffer = null;
  };
}
