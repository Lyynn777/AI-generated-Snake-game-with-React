import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "SynthWave AI",
    duration: "2:45",
    color: "#ff00ff",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "Cyber City",
    artist: "Digital Dreams",
    duration: "3:12",
    color: "#00ffff",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "Midnight Drive",
    artist: "Retro Future",
    duration: "2:58",
    color: "#bc13fe",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play();
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(p || 0);
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleNext);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleNext);
    };
  }, [currentTrackIndex]);

  const handleTogglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-md p-6 bg-black/40 backdrop-blur-md rounded-2xl neon-border-pink">
      <audio ref={audioRef} src={currentTrack.url} />
      
      <div className="flex items-center gap-6 mb-6">
        <motion.div 
          animate={isPlaying ? { rotate: 360 } : {}}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="w-24 h-24 rounded-full flex items-center justify-center bg-gradient-to-br from-neon-pink to-neon-purple p-1 shadow-[0_0_20px_rgba(255,0,255,0.4)]"
        >
          <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
            <Music className="w-10 h-10 text-neon-pink" />
          </div>
        </motion.div>

        <div className="flex-1">
          <h3 className="text-xl font-bold neon-text-pink truncate">{currentTrack.title}</h3>
          <p className="text-gray-400 text-sm">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-neon-pink shadow-[0_0_10px_#ff00ff]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-[10px] text-gray-500 font-mono">
          <span>0:00</span>
          <span>{currentTrack.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button className="text-gray-400 hover:text-neon-pink transition-colors">
          <Volume2 className="w-5 h-5 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]" />
        </button>

        <div className="flex items-center gap-6">
          <button onClick={handlePrev} className="text-white hover:text-neon-pink transition-all group">
            <SkipBack className="w-6 h-6 drop-shadow-[0_0_8px_#ff00ff] group-hover:scale-110 transition-transform" />
          </button>
          
          <button 
            onClick={handleTogglePlay}
            className="w-14 h-14 flex items-center justify-center rounded-full bg-neon-pink text-white shadow-[0_0_20px_#ff00ff] hover:shadow-[0_0_30px_#ff00ff] hover:scale-110 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]" />
            ) : (
              <Play className="w-6 h-6 ml-1 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]" />
            )}
          </button>

          <button onClick={handleNext} className="text-white hover:text-neon-pink transition-all group">
            <SkipForward className="w-6 h-6 drop-shadow-[0_0_8px_#ff00ff] group-hover:scale-110 transition-transform" />
          </button>
        </div>

        <div className="w-5" /> {/* Spacer */}
      </div>

      {/* Visualizer Dummy */}
      <div className="flex items-end justify-center gap-1 h-8 mt-6">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={isPlaying ? { height: [4, Math.random() * 24 + 4, 4] } : { height: 4 }}
            transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
            className="w-1 bg-neon-pink/40 rounded-full"
          />
        ))}
      </div>
    </div>
  );
}
