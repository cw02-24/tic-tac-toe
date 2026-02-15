import { useState, useCallback, useEffect } from 'react';
import { calculateWinner } from '../utils/judge';
import type { Player } from '../utils/judge';
import { getBestMove } from '../utils/minimax';

export type GameMode = 'PvP' | 'PvE';

export const useGame = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState<boolean>(true);
  const [mode, setMode] = useState<GameMode>('PvE');
  const [aiPlayer] = useState<'X' | 'O'>('O');

  const { winner, line: winLine } = calculateWinner(board);

  const handleClick = useCallback((i: number) => {
    if (winner || board[i]) return;

    const newBoard = [...board];
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  }, [board, isXNext, winner]);

  // AI Move
  useEffect(() => {
    if (mode === 'PvE' && !isXNext && !winner) {
      const timer = setTimeout(() => {
        const move = getBestMove(board, aiPlayer);
        if (move !== -1) {
          handleClick(move);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isXNext, mode, board, winner, aiPlayer, handleClick]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  const toggleMode = () => {
    setMode(prev => prev === 'PvP' ? 'PvE' : 'PvP');
    resetGame();
  };

  return {
    board,
    isXNext,
    winner,
    winLine,
    mode,
    handleClick,
    resetGame,
    toggleMode
  };
};
