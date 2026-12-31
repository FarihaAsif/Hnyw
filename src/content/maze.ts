export interface MazeCoord {
  row: number;
  col: number;
}

export type MazeCell = 0 | 1; // 0 = wall, 1 = walkable path

export type MazeDirection = 'up' | 'down' | 'left' | 'right';

export interface MazeConfig {
  id: string;
  rows: number;
  cols: number;
  grid: MazeCell[][];
  start: MazeCoord;
  goal: MazeCoord;
  copy: {
    scriptAccent: string;
    introParagraphs: string[];
    startButtonLabel: string;
    instructionDesktop: string;
    instructionMobile: string;
    startLabel: string;
    goalLabel: string;
    movesLabel: string;
    completionHeading: string;
    completionParagraphs: string[];
    replayLabel: string;
    resetLabel: string;
    continueLabel: string;
  };
}

/**
 * Deterministic, verified-solvable 9x9 maze layout.
 * Shortest valid path from (1,1) to (7,7): 12 moves.
 */
export const MAZE_CONFIG: MazeConfig = {
  id: 'find-your-way-v1',
  rows: 9,
  cols: 9,
  grid: [
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 0, 1, 1, 1, 0],
    [0, 1, 0, 1, 0, 1, 0, 1, 0],
    [0, 1, 0, 1, 1, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 1, 0, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 0, 1, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
  ],
  start: { row: 1, col: 1 },
  goal: { row: 7, col: 7 },
  copy: {
    scriptAccent: 'hehe time for some work darling!',
    introParagraphs: [
      "Well, darling, here's a little reminder that life isn't always going to be a straight and easy path. Just like this maze, there will be twists, turns, unexpected obstacles and probably a few dead ends along the way. There might be days when we're lost, when things get difficult, or when we don't quite know which way to go.",
      "But I hope that no matter how complicated life gets, we never stop trying to find our way through it together. We might take wrong turns, get stuck sometimes, or need a little help figuring things out, but I want us to keep choosing each other through it all.",
      'And at the end of every maze, through every difficult phase, I hope we always find our way back to each other.',
      "Now enough of the emotional talk. Let's see if you can actually find your way to me. Huh!!!!❤️",
    ],
    startButtonLabel: "Let's Start ❤️",
    instructionDesktop: 'Use Arrow keys or WASD to move.',
    instructionMobile: 'Use the directional buttons below to move.',
    startLabel: 'Start',
    goalLabel: 'Goal',
    movesLabel: 'Moves',
    completionHeading: 'You Made It!',
    completionParagraphs: [
      'OHHH, look who finally found his way to me! Took you long enough, darling. 😭❤️',
      "See? No matter how many twists and turns there are, you better keep finding your way back to me. And don't even think about getting lost on purpose. You're stuck with me now!!!!!",
    ],
    replayLabel: 'Replay Maze',
    resetLabel: 'Reset',
    continueLabel: 'Continue to Chapter 8',
  },
};

export const DIRECTION_DELTAS: Record<MazeDirection, MazeCoord> = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
};

export function coordKey(coord: MazeCoord): string {
  return `${coord.row},${coord.col}`;
}

export function isWalkable(config: MazeConfig, coord: MazeCoord): boolean {
  if (
    coord.row < 0 ||
    coord.row >= config.rows ||
    coord.col < 0 ||
    coord.col >= config.cols
  ) {
    return false;
  }
  return config.grid[coord.row][coord.col] === 1;
}

export function isSameCoord(a: MazeCoord, b: MazeCoord): boolean {
  return a.row === b.row && a.col === b.col;
}
