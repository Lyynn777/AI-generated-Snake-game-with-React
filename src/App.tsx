import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-[#050505] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 flex flex-col items-center gap-8 w-full max-w-6xl"
      >
        <header className="text-center">
          <h1 className="text-6xl font-black tracking-tighter italic neon-text-blue mb-2">
            NEON RHYTHM
          </h1>
          <p className="text-xs uppercase tracking-[0.5em] text-gray-500 font-bold">
            Snake & Synthwave Experience
          </p>
        </header>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full">
          {/* Left Side: Music Player */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full lg:w-auto"
          >
            <MusicPlayer />
          </motion.div>

          {/* Center: Snake Game */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <SnakeGame />
          </motion.div>

          {/* Right Side: Stats/Info (Optional but adds balance) */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="hidden xl:flex flex-col gap-4 w-64"
          >
            <div className="p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-white/5">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">High Scores</h4>
              <div className="space-y-3">
                {[
                  { name: 'CYBER_PUNK', score: 1250 },
                  { name: 'NEON_RUNNER', score: 980 },
                  { name: 'SYNTH_LORD', score: 840 },
                ].map((entry, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-sm font-mono text-gray-400">{entry.name}</span>
                    <span className="text-sm font-bold text-neon-blue">{entry.score}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-white/5">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Controls</h4>
              <ul className="text-[10px] text-gray-500 space-y-1 uppercase">
                <li>• ARROWS: MOVE SNAKE</li>
                <li>• SPACE: PAUSE GAME</li>
                <li>• MOUSE: MUSIC CONTROLS</li>
              </ul>
            </div>
          </motion.div>
        </div>

        <footer className="mt-8 text-[10px] text-gray-600 uppercase tracking-widest">
          &copy; 2026 NEON RHYTHM STUDIOS • POWERED BY AI
        </footer>
      </motion.div>
    </div>
  );
}
