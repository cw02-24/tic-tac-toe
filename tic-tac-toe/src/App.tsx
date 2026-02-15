import { useGame } from './hooks/useGame';
import Board from './components/Board';
import Status from './components/Status';
import Controls from './components/Controls';

function App() {
  const { 
    board, 
    isXNext, 
    winner, 
    winLine, 
    mode, 
    handleClick, 
    resetGame, 
    toggleMode 
  } = useGame();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <header className="mb-8 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Tic Tac Toe
        </h1>
        <p className="mt-2 text-slate-500 font-medium">
          {mode === 'PvE' ? 'Against Computer' : 'Local 2 Players'}
        </p>
      </header>

      <main className="flex flex-col items-center">
        <Status winner={winner} isXNext={isXNext} />
        
        <Board 
          squares={board} 
          onClick={handleClick} 
          winLine={winLine} 
        />

        <Controls 
          onReset={resetGame} 
          onToggleMode={toggleMode} 
          mode={mode} 
        />
      </main>

      <footer className="mt-12 text-slate-400 text-sm">
        Built with React + Tailwind + Minimax AI
      </footer>
    </div>
  );
}

export default App;
