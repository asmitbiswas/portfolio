import type { Point, SnakeConfig, SnakeTheme } from './types';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  radius: number
): void {
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, radius);
  ctx.fill();
}

function edgeDepthAlpha(px: number, width: number): number {
  const half = Math.max(1, width / 2);
  const dist = Math.abs(px - half) / half;
  return Math.min(1, Math.max(0.15, 0.2 + dist * 0.85));
}

export function renderSnakeFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cols: number,
  rows: number,
  config: SnakeConfig,
  theme: SnakeTheme,
  food: Map<string, number>,
  snake: readonly Point[]
): void {
  ctx.clearRect(0, 0, width, height);

  const step = config.cellSize + config.gap;
  const offsetX = Math.floor((width - cols * step + config.gap) / 2);
  const offsetY = Math.floor((height - rows * step + config.gap) / 2);

  ctx.fillStyle = theme.emptyCell;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const k = `${x},${y}`;
      if (!food.has(k)) {
        const cx = offsetX + x * step + config.cellSize / 2;
        ctx.globalAlpha = edgeDepthAlpha(cx, width);
        drawRoundedRect(
          ctx,
          offsetX + x * step,
          offsetY + y * step,
          config.cellSize,
          3
        );
      }
    }
  }

  food.forEach((level, key) => {
    const [sx, sy] = key.split(',').map(Number);
    const cx = offsetX + sx * step + config.cellSize / 2;
    ctx.globalAlpha = edgeDepthAlpha(cx, width);
    ctx.fillStyle = theme.levels[Math.min(3, Math.max(0, level - 1))];
    drawRoundedRect(
      ctx,
      offsetX + sx * step,
      offsetY + sy * step,
      config.cellSize,
      3
    );
  });

  const len = snake.length;
  for (let i = len - 1; i >= 0; i--) {
    const seg = snake[i];
    const ratio = 1 - i / Math.max(1, len);
    const shrink = (1 - ratio) * 2.5;
    const size = Math.max(4, config.cellSize - shrink * 2);
    const pad = (config.cellSize - size) / 2;
    const cx = offsetX + seg.x * step + config.cellSize / 2;

    ctx.fillStyle = i === 0 ? theme.snakeHead : theme.snakeBody;
    ctx.globalAlpha = (i === 0 ? 1 : 0.35 + ratio * 0.65) * edgeDepthAlpha(cx, width);
    drawRoundedRect(
      ctx,
      offsetX + seg.x * step + pad,
      offsetY + seg.y * step + pad,
      size,
      i === 0 ? 4 : 3
    );
  }
  ctx.globalAlpha = 1;
}
