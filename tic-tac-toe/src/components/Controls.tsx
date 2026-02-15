import React from 'react';
import type { GameMode } from '../hooks/useGame';
import { RotateCcw, Users, Cpu } from 'lucide-react';

interface ControlsProps {
  onReset: () => void;
  onToggleMode: () => void;
  mode: GameMode;
}

const Controls: React.FC<ControlsProps> = ({ onReset, onToggleMode, mode }) => {
  return (
    <div className="mt-8 flex flex-col gap-4 items-center">
      <button
        onClick={onReset}
        className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-full font-bold shadow-lg hover:bg-indigo-700 hover:shadow-xl transition-all active:scale-95"
      >
        <RotateCcw size={20} />
        Restart Game
      </button>
      
      <button
        onClick={onToggleMode}
        className="flex items-center gap-2 px-6 py-2 bg-white text-slate-700 border border-slate-200 rounded-full font-semibold shadow-sm hover:bg-slate-50 transition-all"
      >
        {mode === 'PvP' ? (
          <>
            <Users size={18} />
            Switch to vs Computer
          </>
        ) : (
          <>
            <Cpu size={18} />
            Switch to 2 Players
          </>
        )}
      </button>
    </div>
  );
};

export default Controls;
