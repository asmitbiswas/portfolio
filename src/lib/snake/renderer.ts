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

    ctx.fillStyle = i === 0 ? theme.snakeHead : theme.snakeBody;
    ctx.globalAlpha = i === 0 ? 1 : 0.35 + ratio * 0.65;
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
