
import React, { useEffect, useCallback, useState } from 'react';
import GameBoard from './components/GameBoard';
import Header from './components/Header';
import GameOverOverlay from './components/GameOverOverlay';
import GameSetup from './components/GameSetup';
import { useGameLogic } from './hooks/useGameLogic';
import { GameOptions } from './types';

const App: React.FC = () => {
  const [gameOptions, setGameOptions] = useState<GameOptions | null>(null);
  const { grid, score, bestScore, isGameOver, move, resetGame, gameMap } = useGameLogic(gameOptions);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (isGameOver || !gameOptions) return;
    switch (event.key) {
      case 'ArrowUp':
        move('up');
        break;
      case 'ArrowDown':
        move('down');
        break;
      case 'ArrowLeft':
        move('left');
        break;
      case 'ArrowRight':
        move('right');
        break;
    }
  }, [isGameOver, move, gameOptions]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
  
  const handleGoToSettings = () => {
    setGameOptions(null);
  };

  if (!gameOptions || !gameMap) {
    return <GameSetup onStart={setGameOptions} />;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <div className="relative w-full max-w-md mx-auto">
        <Header 
          score={score} 
          bestScore={bestScore} 
          onNewGame={resetGame} 
          onGoToSettings={handleGoToSettings} 
        />
        <main className="mt-4">
          <GameBoard grid={grid} onMove={move} gameMap={gameMap} />
        </main>
        <footer className="text-center mt-4 text-slate-500">
          <p>
            <strong>How to play:</strong> Use your arrow keys (or swipe) to move the tiles.
            When two tiles with the same Kana touch, they merge into one!
          </p>
        </footer>
        {isGameOver && <GameOverOverlay score={score} onRestart={resetGame} />}
      </div>
    </div>
  );
};

export default App;
