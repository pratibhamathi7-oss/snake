import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Direction, Point } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood!.x && segment.y === newFood!.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(generateFood(INITIAL_SNAKE));
    setDirection(INITIAL_DIRECTION);
    setIsGameOver(false);
    setScore(0);
    setIsPaused(true);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 100);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] font-pixel text-[10px] neon-text-cyan px-2">
        <span>SCORE: {score.toString().padStart(6, '0')}</span>
        <span className={isGameOver ? 'animate-pulse' : ''}>
          {isGameOver ? 'SYSTEM FAILURE' : 'SYSTEM STATUS: OK'}
        </span>
      </div>

      <div 
        className="relative neon-border bg-black/40 overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          backgroundSize: '20px 20px',
          backgroundImage: 'linear-gradient(to right, rgba(0, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 255, 255, 0.05) 1px, transparent 1px)'
        }}
      >
        {/* Snake Rendering */}
        {snake.map((segment, i) => (
          <motion.div
            key={`${i}-${segment.x}-${segment.y}`}
            className={`absolute w-[18px] h-[18px] ${i === 0 ? 'bg-neon-cyan shadow-[0_0_10px_#00ffff]' : 'bg-neon-cyan/60'}`}
            initial={false}
            animate={{ 
              left: segment.x * 20 + 1, 
              top: segment.y * 20 + 1,
              scale: i === 0 ? [1, 1.1, 1] : 1
            }}
            transition={{ duration: 0.1 }}
          />
        ))}

        {/* Food Rendering */}
        <motion.div
          className="absolute w-[14px] h-[14px] bg-neon-magenta rounded-full shadow-[0_0_15px_#ff00ff]"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.7, 1, 0.7],
            left: food.x * 20 + 3,
            top: food.y * 20 + 3
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
        />

        {/* Overlays */}
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center gap-6 z-10"
            >
              {isGameOver ? (
                <>
                  <h2 className="font-pixel text-xl neon-text-magenta glitch-hover">GAME OVER</h2>
                  <p className="font-terminal text-lg opacity-70">DATA CORRUPTED</p>
                  <button 
                    onClick={resetGame}
                    className="font-pixel text-[10px] px-6 py-3 border border-neon-cyan neon-text-cyan hover:bg-neon-cyan hover:text-black transition-all"
                  >
                    REBOOT SYSTEM
                  </button>
                </>
              ) : (
                <>
                  <h2 className="font-pixel text-lg neon-text-cyan">READY?</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="font-pixel text-[10px] px-6 py-3 border border-neon-magenta neon-text-magenta hover:bg-neon-magenta hover:text-black transition-all"
                  >
                    INITIALIZE
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="font-terminal text-sm opacity-50 text-center max-w-[300px]">
        USE ARROW KEYS TO NAVIGATE THE VOID. COLLECT ENERGY NODES TO INCREASE SYSTEM BUFFER.
      </div>
    </div>
  );
}
