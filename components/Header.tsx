
import React from 'react';

interface HeaderProps {
  score: number;
  bestScore: number;
  onNewGame: () => void;
  onGoToSettings: () => void;
}

const ScorePill: React.FC<{ title: string; score: number }> = ({ title, score }) => (
  <div className="bg-slate-300 rounded-lg p-2 sm:p-3 text-center w-24 sm:w-28">
    <div className="text-xs sm:text-sm font-semibold text-slate-600 uppercase tracking-wider">{title}</div>
    <div className="text-xl sm:text-2xl font-bold text-slate-900">{score}</div>
  </div>
);

const Header: React.FC<HeaderProps> = ({ score, bestScore, onNewGame, onGoToSettings }) => {
  return (
    <header className="flex items-center justify-between">
      <div className="flex flex-col">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-800">Kana</h1>
        <h2 className="text-4xl sm:text-5xl font-bold text-sky-500 -mt-2">2048</h2>
      </div>
      <div className="flex flex-col items-end gap-2">
        <div className="flex gap-2">
          <ScorePill title="Score" score={score} />
          <ScorePill title="Best" score={bestScore} />
        </div>
        <div className="flex gap-2">
           <button
            onClick={onGoToSettings}
            className="bg-slate-400 text-white font-bold py-2 px-4 rounded-lg hover:bg-slate-500 transition-colors"
          >
            Settings
          </button>
          <button
            onClick={onNewGame}
            className="bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors"
          >
            New Game
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
