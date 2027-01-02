import type { SnakeTheme } from './types';

const LIGHT_THEME: SnakeTheme = {
  emptyCell: 'rgba(24, 24, 27, 0.035)',
  levels: [
    'rgba(37, 99, 235, 0.14)',
    'rgba(37, 99, 235, 0.24)',
    'rgba(37, 99, 235, 0.36)',
    'rgba(37, 99, 235, 0.50)',
  ],
  snakeHead: 'rgba(37, 99, 235, 0.72)',
  snakeBody: 'rgba(37, 99, 235, 0.42)',
};

const DARK_THEME: SnakeTheme = {
  emptyCell: 'rgba(244, 244, 245, 0.03)',
  levels: [
    'rgba(96, 165, 250, 0.12)',
    'rgba(96, 165, 250, 0.22)',
    'rgba(96, 165, 250, 0.34)',
    'rgba(96, 165, 250, 0.48)',
  ],
  snakeHead: 'rgba(96, 165, 250, 0.70)',
  snakeBody: 'rgba(96, 165, 250, 0.38)',
};

export function getSnakeTheme(): SnakeTheme {
  const isDark = document.documentElement.dataset.theme === 'dark';
  return isDark ? DARK_THEME : LIGHT_THEME;
}
