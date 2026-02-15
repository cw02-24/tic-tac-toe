import { calculateWinner } from './judge';
import type { Player } from './judge';

export const minimax = (
  board: Player[],
  depth: number,
  isMaximizing: boolean,
  aiPlayer: 'X' | 'O'
): number => {
  const result = calculateWinner(board);
  const humanPlayer = aiPlayer === 'X' ? 'O' : 'X';

  if (result.winner === aiPlayer) return 10 - depth;
  if (result.winner === humanPlayer) return depth - 10;
  if (result.winner === 'Draw') return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = aiPlayer;
        const score = minimax(board, depth + 1, false, aiPlayer);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (board[i] === null) {
        board[i] = humanPlayer;
        const score = minimax(board, depth + 1, true, aiPlayer);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
};

export const getBestMove = (board: Player[], aiPlayer: 'X' | 'O'): number => {
  let bestScore = -Infinity;
  let move = -1;
  
  // Optimization: If board is empty, take middle or corner
  if (board.every(s => s === null)) {
      return 4; 
  }

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = aiPlayer;
      const score = minimax(board, 0, false, aiPlayer);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
};
