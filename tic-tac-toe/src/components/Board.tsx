import React from 'react';
import Square from './Square';
import type { Player } from '../utils/judge';

interface BoardProps {
  squares: Player[];
  onClick: (i: number) => void;
  winLine: number[] | null;
}

const Board: React.FC<BoardProps> = ({ squares, onClick, winLine }) => {
  return (
    <div className="grid grid-cols-3 gap-3 p-3 bg-slate-200/50 rounded-2xl shadow-inner">
      {squares.map((square, i) => (
        <Square
          key={i}
          value={square}
          onClick={() => onClick(i)}
          isWinningSquare={winLine?.includes(i) ?? false}
        />
      ))}
    </div>
  );
};

export default Board;
