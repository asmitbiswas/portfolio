export interface Point {
  x: number;
  y: number;
}

export interface SnakeTheme {
  emptyCell: string;
  levels: readonly [string, string, string, string];
  snakeHead: string;
  snakeBody: string;
}

export interface SnakeConfig {
  cellSize: number;
  gap: number;
  stepMs: number;
  maxBodyLength: number;
}
