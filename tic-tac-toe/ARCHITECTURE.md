# Technical Architecture Plan (ARCHITECTURE.md)

## 1. Technology Stack
- **Framework**: React 18+ (Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context / Hooks (Simple enough for Tic-Tac-Toe)
- **Deployment**: Netlify

## 2. File Structure
```text
tic-tac-toe/
├── public/
├── src/
│   ├── components/       # UI Components
│   │   ├── Board.tsx     # 3x3 Grid
│   │   ├── Square.tsx    # Individual cell
│   │   ├── Status.tsx    # Turn/Winner info
│   │   └── Controls.tsx  # Reset / Mode toggle buttons
│   ├── hooks/            # Custom logic hooks
│   │   └── useGame.ts    # Main game logic & state
│   ├── utils/            # Helper functions
│   │   ├── minimax.ts    # AI Algorithm
│   │   └── judge.ts      # Winner check logic
│   ├── App.tsx           # Entry layout
│   ├── main.tsx          # React entry point
│   └── index.css         # Tailwind directives
├── index.html
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 3. Key Libraries
- `lucide-react`: For modern icons (X and O symbols).
- `framer-motion` (Optional): If complex animations are needed beyond Tailwind.

## 4. Implementation Details
- **State Structure**:
  ```typescript
  type Player = 'X' | 'O' | null;
  interface GameState {
    board: Player[];
    isXNext: boolean;
    winner: Player | 'Draw';
    winLine: number[] | null;
    mode: 'PvP' | 'PvE';
  }
  ```
- **AI Logic**: 
  - The `minimax` function will be pure and testable.
  - PvE mode will trigger AI move in a `useEffect` when it's AI's turn.
