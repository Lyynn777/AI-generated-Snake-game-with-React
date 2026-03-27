import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [trail, setTrail] = useState<{ x: number, y: number }[]>([]);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if food eaten
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        const removedTail = newSnake.pop();
        if (removedTail) {
          setTrail(prevTrail => [removedTail, ...prevTrail].slice(0, 5));
        }
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, 80);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setTrail([]);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-black/40 backdrop-blur-md rounded-2xl neon-border-blue">
      <div className="flex justify-between items-center w-full px-4">
        <div 
          className="text-4xl font-black neon-text-blue font-digital glitch" 
          data-text={`SCORE: ${score}`}
          id="score-display"
        >
          SCORE: {score}
        </div>
        <div className="text-xl font-medium text-neon-pink">
          {gameOver ? 'GAME OVER' : isPaused ? 'PAUSED' : 'PLAYING'}
        </div>
      </div>

      <div 
        className="relative bg-black/60 border border-neon-blue/30 rounded-lg overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Lingering Trail */}
        {trail.map((segment, i) => (
          <div
            key={`trail-${i}`}
            className="bg-neon-blue/20 blur-[2px] rounded-full"
            style={{
              gridColumnStart: segment.x + 1,
              gridRowStart: segment.y + 1,
              opacity: 0.5 - (i / trail.length) * 0.5,
              scale: 0.8 - (i / trail.length) * 0.4
            }}
          />
        ))}

        {/* Snake segments */}
        {snake.map((segment, i) => {
          const isHead = i === 0;
          const opacity = Math.max(0.2, 1 - (i / snake.length));
          const glowSize = isHead ? 15 : Math.max(2, 10 - (i / snake.length) * 10);
          
          return (
            <div
              key={i}
              className={`rounded-sm ${isHead ? 'bg-neon-blue' : 'bg-neon-blue/80'}`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
                opacity: opacity,
                boxShadow: `0 0 ${glowSize}px #00ffff`,
                zIndex: snake.length - i
              }}
            />
          );
        })}

        {/* Food */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1 }}
          className="bg-neon-pink rounded-full"
          style={{
            gridColumnStart: food.x + 1,
            gridRowStart: food.y + 1,
            boxShadow: '0 0 15px #ff00ff'
          }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(gameOver || isPaused) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-10"
            >
              {gameOver ? (
                <>
                  <h2 className="text-4xl font-black text-neon-pink mb-4 neon-text-pink">GAME OVER</h2>
                  <button
                    onClick={resetGame}
                    className="px-8 py-3 bg-neon-blue text-black font-bold rounded-full hover:scale-105 transition-transform neon-border-blue"
                  >
                    RETRY
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-4xl font-black text-neon-blue mb-4 neon-text-blue">PAUSED</h2>
                  <button
                    onClick={() => setIsPaused(false)}
                    className="px-8 py-3 bg-neon-pink text-white font-bold rounded-full hover:scale-105 transition-transform neon-border-pink"
                  >
                    RESUME
                  </button>
                  <p className="mt-4 text-xs text-gray-400 uppercase tracking-widest">Press Space to toggle</p>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-xs text-gray-500 uppercase tracking-widest">
        Use Arrow Keys to Move • Space to Pause
      </div>
    </div>
  );
}
