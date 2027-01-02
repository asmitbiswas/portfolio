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

function isInCenterColumn(cx: number, width: number): boolean {
  const half = width / 2;
  return cx > half - 340 && cx < half + 340;
}

export function createStaticGridBuffer(
  width: number,
  height: number,
  dpr: number,
  cols: number,
  rows: number,
  config: SnakeConfig,
  theme: SnakeTheme
): HTMLCanvasElement {
  const buffer = document.createElement('canvas');
  buffer.width = Math.floor(width * dpr);
  buffer.height = Math.floor(height * dpr);

  const bctx = buffer.getContext('2d');
  if (!bctx) return buffer;

  bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  bctx.fillStyle = theme.emptyCell;
  bctx.beginPath();

  const step = config.cellSize + config.gap;
  const offsetX = Math.floor((width - cols * step + config.gap) / 2);
  const offsetY = Math.floor((height - rows * step + config.gap) / 2);

  for (let x = 0; x < cols; x++) {
    const px = offsetX + x * step;
    if (isInCenterColumn(px + config.cellSize / 2, width)) continue;

    for (let y = 0; y < rows; y++) {
      bctx.roundRect(px, offsetY + y * step, config.cellSize, config.cellSize, 3);
    }
  }

  bctx.fill();
  return buffer;
}

export function renderSnakeFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cols: number,
  rows: number,
  config: SnakeConfig,
  theme: SnakeTheme,
  staticBuffer: HTMLCanvasElement,
  food: Map<string, number>,
  snake: readonly Point[]
): void {
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(staticBuffer, 0, 0, width, height);

  const step = config.cellSize + config.gap;
  const offsetX = Math.floor((width - cols * step + config.gap) / 2);
  const offsetY = Math.floor((height - rows * step + config.gap) / 2);

  food.forEach((level, key) => {
    const [sx, sy] = key.split(',').map(Number);
    const px = offsetX + sx * step;
    if (isInCenterColumn(px + config.cellSize / 2, width)) return;

    ctx.fillStyle = theme.levels[Math.min(3, Math.max(0, level - 1))];
    drawRoundedRect(ctx, px, offsetY + sy * step, config.cellSize, 3);
  });

  const len = snake.length;
  for (let i = len - 1; i >= 0; i--) {
    const seg = snake[i];
    const px = offsetX + seg.x * step;
    if (isInCenterColumn(px + config.cellSize / 2, width)) continue;

    const ratio = 1 - i / Math.max(1, len);
    const shrink = (1 - ratio) * 2.5;
    const size = Math.max(4, config.cellSize - shrink * 2);
    const pad = (config.cellSize - size) / 2;

    ctx.fillStyle = i === 0 ? theme.snakeHead : theme.snakeBody;
    ctx.globalAlpha = i === 0 ? 1 : 0.35 + ratio * 0.65;
    drawRoundedRect(
      ctx,
      px + pad,
      offsetY + seg.y * step + pad,
      size,
      i === 0 ? 4 : 3
    );
  }
  ctx.globalAlpha = 1;
}
