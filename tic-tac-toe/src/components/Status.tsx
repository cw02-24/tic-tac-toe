import React from 'react';
import type { Player } from '../utils/judge';
import { motion, AnimatePresence } from 'framer-motion';

interface StatusProps {
  winner: Player | 'Draw';
  isXNext: boolean;
}

const Status: React.FC<StatusProps> = ({ winner, isXNext }) => {
  return (
    <div className="h-16 flex items-center justify-center mb-4">
      <AnimatePresence mode="wait">
        {winner ? (
          <motion.div
            key="winner"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`text-2xl font-bold ${
              winner === 'Draw' 
                ? 'text-slate-600' 
                : winner === 'X' ? 'text-indigo-600' : 'text-rose-500'
            }`}
          >
            {winner === 'Draw' ? "It's a Draw!" : `Player ${winner} Wins!`}
          </motion.div>
        ) : (
          <motion.div
            key="turn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-medium text-slate-700"
          >
            <span className={isXNext ? 'text-indigo-600' : 'text-rose-500'}>
              Player {isXNext ? 'X' : 'O'}
            </span>
            's Turn
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Status;
