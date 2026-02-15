import React from 'react';
import type { Player } from '../utils/judge';
import { motion } from 'framer-motion';
import { X, Circle } from 'lucide-react';

interface SquareProps {
  value: Player;
  onClick: () => void;
  isWinningSquare: boolean;
}

const Square: React.FC<SquareProps> = ({ value, onClick, isWinningSquare }) => {
  return (
    <button
      className={`w-24 h-24 sm:w-28 sm:h-28 bg-white rounded-xl shadow-sm flex items-center justify-center text-5xl font-bold transition-all duration-200 
        ${!value && !isWinningSquare ? 'hover:bg-slate-50 active:scale-95' : ''} 
        ${isWinningSquare ? 'bg-indigo-50 ring-2 ring-indigo-200' : ''}`}
      onClick={onClick}
    >
      {value === 'X' && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-indigo-600"
        >
          <X size={48} strokeWidth={3} />
        </motion.div>
      )}
      {value === 'O' && (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-rose-500"
        >
          <Circle size={44} strokeWidth={3} />
        </motion.div>
      )}
    </button>
  );
};

export default Square;
