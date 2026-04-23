import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music as MusicIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'NULL_POINTER_DREAMS',
    artist: 'VOID_ENGINE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12',
  },
  {
    id: '2',
    title: 'BUFFER_OVERFLOW',
    artist: 'CYBER_WRAITH',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05',
  },
  {
    id: '3',
    title: 'SYNTH_GHOST_v2.0',
    artist: 'NEON_PROPHET',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:48',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  return (
    <div className="flex flex-col gap-4 p-6 neon-border bg-black/80 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-neon-magenta/20 flex items-center justify-center neon-border relative overflow-hidden group">
           <motion.div 
            animate={{ 
              rotate: isPlaying ? 360 : 0,
              scale: isPlaying ? [1, 1.1, 1] : 1
            }}
            transition={{ 
              rotate: { repeat: Infinity, duration: 4, ease: "linear" },
              scale: { repeat: Infinity, duration: 2 }
            }}
           >
            <MusicIcon className="w-8 h-8 neon-text-magenta" />
           </motion.div>
           <div className="absolute inset-0 bg-neon-magenta/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        
        <div className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={track.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col"
            >
              <h3 className="font-pixel text-[10px] leading-tight neon-text-cyan truncate">
                {track.title}
              </h3>
              <p className="font-terminal text-lg opacity-70 truncate">
                {track.artist}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="h-1 w-full bg-white/10 relative">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-cyan shadow-[0_0_10px_#00ffff]"
            animate={{ width: isPlaying ? '100%' : '0%' }}
            transition={{ duration: 300, ease: "linear" }}
          />
        </div>
        <div className="flex justify-between font-terminal text-xs opacity-50">
          <span>0:00</span>
          <span>{track.duration}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-6">
        <button 
          onClick={handlePrev}
          className="p-2 hover:neon-text-cyan transition-colors"
        >
          <SkipBack className="w-6 h-6" />
        </button>
        <button 
          onClick={togglePlay}
          className="w-12 h-12 flex items-center justify-center bg-neon-cyan/20 border border-neon-cyan rounded-full hover:bg-neon-cyan hover:text-black transition-all shadow-[0_0_15px_rgba(0,255,255,0.3)]"
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </button>
        <button 
          onClick={handleNext}
          className="p-2 hover:neon-text-cyan transition-colors"
        >
          <SkipForward className="w-6 h-6" />
        </button>
      </div>

      <div className="flex items-center gap-2 px-2 opacity-50">
        <Volume2 className="w-4 h-4" />
        <div className="h-1 flex-1 bg-white/10">
          <div className="h-full w-2/3 bg-white/30" />
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={track.url}
        onEnded={handleNext}
      />
    </div>
  );
}
