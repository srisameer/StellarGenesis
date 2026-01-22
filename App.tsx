
import React, { useState } from 'react';
import GameView from './components/GameView';
import { GameState } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const startGame = () => {
    setScore(0);
    setGameState(GameState.PLAYING);
  };

  const endGame = (finalScore: number) => {
    setScore(finalScore);
    if (finalScore > highScore) setHighScore(finalScore);
    setGameState(GameState.GAMEOVER);
  };

  return (
    <div className="relative w-full h-screen bg-[#020617] overflow-hidden select-none font-sans">
      {gameState === GameState.START && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-black/40 backdrop-blur-sm">
          <div className="relative mb-6">
             <div className="absolute -inset-10 bg-orange-500/20 blur-[100px] animate-pulse rounded-full"></div>
             <h1 className="relative text-7xl font-black tracking-tight text-white italic">
               STELLAR<span className="text-orange-500">GENESIS</span>
             </h1>
          </div>
          
          <p className="text-slate-400 text-center max-w-sm mb-10 px-6 leading-relaxed font-light tracking-wide">
            You are a newborn star in the deep expanse. 
            Absorb <span className="text-blue-400 font-bold uppercase">Hydrogen</span> to increase your mass. 
            Avoid <span className="text-fuchsia-500 font-bold uppercase">Event Horizons</span>.
          </p>

          <button 
            onClick={startGame}
            className="group relative px-12 py-5 bg-orange-500 text-white font-black rounded-none skew-x-[-12deg] transition-all hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(249,115,22,0.4)]"
          >
            <span className="relative z-10 uppercase tracking-[0.3em] italic">Ignite Core</span>
          </button>
        </div>
      )}

      {gameState === GameState.GAMEOVER && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-black/95 backdrop-blur-xl">
          <h2 className="text-2xl font-light text-slate-500 mb-2 uppercase tracking-[0.5em]">System Collapse</h2>
          <div className="flex flex-col items-center gap-2 my-10">
               <p className="text-xs text-orange-500 uppercase font-black tracking-widest">Solar Lifetime</p>
               <p className="text-7xl font-black text-white italic">{score}</p>
          </div>
          
          <button 
            onClick={startGame}
            className="px-12 py-4 border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-all uppercase tracking-widest"
          >
            Restart Cycle
          </button>
        </div>
      )}

      <GameView onGameOver={endGame} isActive={gameState === GameState.PLAYING} />

      {gameState === GameState.PLAYING && (
        <div className="absolute top-10 left-10 pointer-events-none">
           <div className="flex flex-col">
             <div className="flex items-baseline gap-2">
                <span className="text-xs text-orange-500 uppercase font-black tracking-widest">System Active</span>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
