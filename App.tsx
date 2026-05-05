import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  RotateCcw,
  Play,
  Brain,
  Sparkles,
  Timer,
  CheckCircle2,
  Gamepad2,
  HelpCircle
} from 'lucide-react';
import { MEMORY_DATA, MEMORY_LEVELS, MemoryPair } from './constants';

type GameStatus = 'intro' | 'playing' | 'results' | 'game-over';

interface Card {
  id: string;
  pairId: number;
  content: string;
  type: 'spanish' | 'translation';
  isFlipped: boolean;
  isMatched: boolean;
}

const GAME_DURATION = 300; // 5 minutes total for all levels

export default function App() {
  const [status, setStatus] = useState<GameStatus>('intro');
  const [levelIdx, setLevelIdx] = useState(0);
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<Card[]>([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timer, setTimer] = useState(GAME_DURATION);
  const [isProcessing, setIsProcessing] = useState(false);

  const level = MEMORY_LEVELS[levelIdx];

  // Initialize Level
  useEffect(() => {
    if (status === 'playing') {
      const selectedPairs = [...MEMORY_DATA]
        .sort(() => Math.random() - 0.5)
        .slice(0, level.pairsCount);

      const gameCards: Card[] = [];
      selectedPairs.forEach(pair => {
        gameCards.push({
          id: `s-${pair.id}-${levelIdx}`,
          pairId: pair.id,
          content: pair.spanish,
          type: 'spanish',
          isFlipped: false,
          isMatched: false
        });
        gameCards.push({
          id: `t-${pair.id}-${levelIdx}`,
          pairId: pair.id,
          content: pair.translation,
          type: 'translation',
          isFlipped: false,
          isMatched: false
        });
      });

      setCards(gameCards.sort(() => Math.random() - 0.5));
      setFlippedCards([]);
      setIsProcessing(false);

      if (levelIdx === 0 && moves === 0) {
        setTimer(GAME_DURATION);
        setScore(0);
      }
    }
  }, [status, levelIdx]);

  // Global Timer
  useEffect(() => {
    let interval: number;
    if (status === 'playing' && timer > 0) {
      interval = window.setInterval(() => {
        setTimer(t => {
          if (t <= 1) {
            setStatus('game-over');
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [status, timer]);

  const handleCardClick = (card: Card) => {
    if (isProcessing || card.isFlipped || card.isMatched || flippedCards.length === 2) return;

    const newCards = cards.map(c =>
      c.id === card.id ? { ...c, isFlipped: true } : c
    );
    setCards(newCards);

    const newFlipped = [...flippedCards, card];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setIsProcessing(true);
      setMoves(m => m + 1);

      const [first, second] = newFlipped;

      if (first.pairId === second.pairId) {
        // MATCH
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.pairId === first.pairId ? { ...c, isMatched: true } : c
          ));
          setScore(s => s + 100);
          setFlippedCards([]);
          setIsProcessing(false);

          // Check if level complete
          const matchedCount = cards.filter(c => c.isMatched).length + 2;
          if (matchedCount === cards.length) {
            handleLevelComplete();
          }
        }, 600);
      } else {
        // NO MATCH
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            (c.id === first.id || c.id === second.id) ? { ...c, isFlipped: false } : c
          ));
          setFlippedCards([]);
          setIsProcessing(false);
        }, 1000);
      }
    }
  };

  const handleLevelComplete = () => {
    setTimeout(() => {
      if (levelIdx < MEMORY_LEVELS.length - 1) {
        setLevelIdx(v => v + 1);
      } else {
        setStatus('results');
      }
    }, 1000);
  };

  const resetGame = () => {
    setStatus('intro');
    setLevelIdx(0);
    setScore(0);
    setMoves(0);
    setTimer(GAME_DURATION);
    setFlippedCards([]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#0277bd] bg-gradient-to-br from-[#01579b] to-[#0277bd] text-white font-sans selection:bg-cyan-200/30 overflow-x-hidden flex flex-col items-center">
      {/* Decorative Floating Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/20 blur-[100px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 blur-[100px] rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        {status === 'intro' ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-10 z-10 w-full"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: [0, 3, -3, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <h1 className="text-6xl md:text-8xl font-black tracking-tight text-white drop-shadow-[0_8px_0_#01579b] uppercase italic text-center">
                  Պեդրոյի<br /><span className="text-cyan-200">հանելուկը</span>
                </h1>
              </motion.div>
              <div className="absolute -top-10 -right-10">
                <Sparkles className="text-cyan-300 w-16 h-16 animate-pulse" />
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[3rem] border border-white/20 shadow-2xl max-w-sm w-full space-y-6">
              <div className="aspect-square bg-gradient-to-br from-cyan-400 to-blue-600 rounded-[2.5rem] flex items-center justify-center border-b-8 border-blue-900 shadow-xl">
                <Brain size={80} className="text-white drop-shadow-md" />
              </div>
              <div className="space-y-2">
                <p className="text-xl font-bold text-cyan-50">Գտիր բայերի խոնարհումը</p>
                <p className="text-xs font-medium text-cyan-200/60 uppercase tracking-widest">Մակարդակ A1</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStatus('playing')}
              className="group relative px-16 py-6 bg-cyan-400 rounded-full border-b-[10px] border-cyan-700 shadow-2xl overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="text-4xl font-black text-[#01579b] uppercase italic flex items-center gap-4">
                ՍԿՍԵԼ <Play fill="#01579b" />
              </span>
            </motion.button>
          </motion.div>
        ) : status === 'playing' ? (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-4xl flex-1 flex flex-col p-4 md:p-8 z-10"
          >
            {/* HUD */}
            <div className="flex justify-between items-center mb-8 gap-4">
              <div className={`flex-1 backdrop-blur-md px-6 py-3 rounded-2xl border flex items-center gap-3 transition-colors ${timer < 30 ? 'bg-red-500/30 border-red-500 animate-pulse' : 'bg-white/10 border-white/20'}`}>
                <Timer className={timer < 30 ? 'text-red-400' : 'text-cyan-400'} size={20} />
                <span className={`font-mono text-2xl font-bold ${timer < 30 ? 'text-red-400' : 'text-white'}`}>{formatTime(timer)}</span>
              </div>

              <div className="flex-1 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 flex flex-col items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-cyan-200">ՄԱԿԱՐԴԱԿ</span>
                <span className="text-2xl font-black text-cyan-100">{levelIdx + 1}</span>
              </div>

              <div className="flex-1 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 flex items-center justify-end gap-3">
                <span className="text-cyan-100 font-bold uppercase text-xs">Քայլեր:</span>
                <span className="text-2xl font-bold">{moves}</span>
              </div>
            </div>

            {/* Grid Area */}
            <div className="flex-1 flex items-center justify-center py-4">
              <div className={`grid gap-3 md:gap-4 w-full`} style={{
                gridTemplateColumns: `repeat(${level.pairsCount > 10 ? 5 : (level.pairsCount > 6 ? 4 : 3)}, 1fr)`
              }}>
                {cards.map((card) => (
                  <MemoryCard
                    key={card.id}
                    card={card}
                    onClick={() => handleCardClick(card)}
                  />
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-8 flex justify-center gap-6">
              <button
                onClick={resetGame}
                className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl border border-white/20 transition-all active:scale-95"
              >
                <RotateCcw size={24} className="text-white" />
              </button>
              <div className="bg-cyan-400 px-8 py-4 rounded-2xl border-b-4 border-cyan-700 flex items-center gap-3 shadow-lg">
                <Trophy size={20} className="text-[#01579b]" />
                <span className="font-black text-[#01579b] text-xl">{score}</span>
              </div>
            </div>
          </motion.div>
        ) : status === 'game-over' ? (
          <motion.div
            key="game-over"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10 w-full space-y-8"
          >
            <div className="bg-red-500 p-10 rounded-full border-8 border-red-800 shadow-2xl">
              <HelpCircle size={80} className="text-white" />
            </div>
            <h2 className="text-6xl font-black italic text-white drop-shadow-lg uppercase">ԺԱՄԱՆԱԿԸ ԼՐԱՑԱՎ</h2>
            <p className="text-2xl text-cyan-100 font-bold">Ձեր միավորները: <span className="text-white text-3xl">{score}</span></p>
            <button onClick={resetGame} className="px-16 py-6 bg-cyan-400 rounded-full text-3xl font-black text-[#01579b] uppercase italic border-b-[8px] border-cyan-700 shadow-xl">ՓՈՐՁԵԼ ՆՈՐԻՑ</button>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10 w-full space-y-8"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              className="relative"
            >
              <Trophy className="text-yellow-400 w-48 h-48 drop-shadow-[0_15px_30px_rgba(234,179,8,0.4)]" />
              <Sparkles className="absolute -top-4 -right-4 text-cyan-200 w-12 h-12" />
            </motion.div>

            <h2 className="text-7xl font-black italic tracking-tighter uppercase text-white drop-shadow-[0_10px_0_#01579b]">ԳԵՐԱԶԱՆՑ</h2>

            <div className="grid grid-cols-2 gap-6 w-full max-w-md">
              <div className="p-6 bg-white/10 rounded-[2.5rem] border border-white/20">
                <p className="text-xs font-black text-cyan-200 uppercase tracking-widest mb-1">ՄԻԱՎՈՐ</p>
                <p className="text-4xl font-black text-white">{score}</p>
              </div>
              <div className="p-6 bg-white/10 rounded-[2.5rem] border border-white/20">
                <p className="text-xs font-black text-cyan-200 uppercase tracking-widest mb-1">ԺԱՄԱՆԱԿ</p>
                <p className="text-4xl font-black text-white">{formatTime(GAME_DURATION - timer)}</p>
              </div>
            </div>

            <button onClick={resetGame} className="px-20 py-6 bg-cyan-400 rounded-full text-4xl font-black text-[#01579b] italic border-b-[10px] border-cyan-700 shadow-2xl">ՆՈՐԻՑ</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MemoryCard({ card, onClick }: { card: Card, onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: card.isMatched ? 1 : 1.05 }}
      whileTap={{ scale: card.isMatched ? 1 : 0.95 }}
      onClick={onClick}
      className={`aspect-[4/5] relative cursor-pointer perspective-[1000px] ${card.isMatched ? 'opacity-40 grayscale-[0.5]' : ''}`}
    >
      <motion.div
        initial={false}
        animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        className="w-full h-full relative preserve-3d"
      >
        {/* Front (Face Down) */}
        <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl md:rounded-3xl border-2 border-white/30 shadow-xl flex items-center justify-center p-2">
          <Gamepad2 size={32} className="text-white/40 md:w-12 md:h-12" />
        </div>

        {/* Back (Face Up) */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-2xl md:rounded-3xl border-b-6 border-slate-200 flex items-center justify-center p-4 text-center rotate-y-180 overflow-hidden shadow-inner">
          <span className={`font-black text-sm md:text-lg leading-tight uppercase ${card.type === 'spanish' ? 'text-blue-700' : 'text-cyan-700'
            }`}>
            {card.content}
          </span>

          {card.isMatched && (
            <div className="absolute top-2 right-2">
              <CheckCircle2 size={16} className="text-green-500" />
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
