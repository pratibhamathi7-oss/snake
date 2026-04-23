import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Zap, Activity, Info } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [booting, setBooting] = useState(true);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const sequence = [
      'INITIALIZING NEON_VOID...',
      'LOADING GRAPHICS_DRIVER [VULKAN_v4.2]...',
      'CONNECTING TO SYNTH_PULSE_NETWORK...',
      'CALIBRATING ARCADE_ENGINE...',
      'SYSTEM READY.'
    ];
    
    let i = 0;
    const interval = setInterval(() => {
      if (i < sequence.length) {
        setLogs(prev => [...prev, sequence[i]]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setBooting(false), 800);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  if (booting) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center p-8 font-terminal text-xl">
        <div className="w-full max-w-md">
          <div className="flex gap-2 mb-4 scroll-m-0">
             <Cpu className="w-6 h-6 animate-pulse neon-text-cyan" />
             <span className="neon-text-cyan">NEON_VOID // BOOT_SEQUENCE</span>
          </div>
          <div className="space-y-1 h-40 overflow-hidden opacity-80">
            {logs.map((log, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-2"
              >
                <span className="opacity-40">{'>'}</span> {log}
              </motion.div>
            ))}
          </div>
          <motion.div 
            className="h-1 bg-neon-cyan mt-6"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2.2 }}
          />
        </div>
        <div className="scanline" />
        <div className="noise-overlay" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white p-4 md:p-8 flex flex-col items-center justify-start relative overflow-hidden selection:bg-neon-magenta selection:text-white">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-neon-cyan/20" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-neon-magenta/20" />
      
      {/* HUD Header */}
      <header className="w-full max-w-6xl flex justify-between items-end mb-12 border-b border-white/10 pb-4">
        <div className="flex flex-col gap-1">
          <motion.h1 
            className="font-pixel text-2xl md:text-3xl neon-text-cyan tracking-tighter"
            animate={{ x: [0, -1, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.1, repeatDelay: 3 }}
          >
            NEON_VOID
          </motion.h1>
          <div className="flex gap-4 font-terminal text-xs md:text-sm tracking-widest opacity-60">
            <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> LATENCY: 0.4ms</span>
            <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> POWER: 99%</span>
          </div>
        </div>
        
        <div className="hidden md:flex gap-8 font-pixel text-[8px] opacity-40">
          <div className="flex flex-col items-end">
            <span>MODEL_v4.2.0</span>
            <span>ASIA_SE1-NOD_04</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Rail: Info & Decorations */}
        <div className="hidden lg:flex lg:col-span-2 flex-col gap-8 h-full">
          <div className="neon-border p-4 bg-black/20">
             <div className="flex items-center gap-2 mb-4 font-terminal text-xs neon-text-magenta">
               <Info className="w-3 h-3" /> SYSTEM_INFO
             </div>
             <p className="font-terminal text-[11px] leading-relaxed opacity-60">
               ARCADE INTERFACE v.0.1 ALPHA. RUNNING ON CRITICAL HARDWARE. DO NOT DISCONNECT POWER DURING OPERATION.
             </p>
          </div>
          
          <div className="flex-1 flex items-center justify-center opacity-10">
            <div className="writing-vertical-rl font-pixel text-6xl select-none">
              VOID_SYNTH
            </div>
          </div>
        </div>

        {/* Center: Game Engine */}
        <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-magenta to-neon-yellow blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative">
              <SnakeGame />
            </div>
          </div>
        </div>

        {/* Right Rail: Music Controls */}
        <div className="order-2 lg:order-3 lg:col-span-3 flex flex-col gap-6 w-full max-w-[400px] mx-auto lg:mx-0">
          <div className="flex items-center gap-2 font-pixel text-[10px] neon-text-magenta mb-2">
            <Terminal className="w-4 h-4" /> AUDIO_DRIVE
          </div>
          <MusicPlayer />
          
          <div className="neon-border p-4 bg-white/5 font-terminal text-sm space-y-2">
            <div className="flex justify-between items-center opacity-40">
               <span>BITRATE</span>
               <span>320KBPS</span>
            </div>
            <div className="flex justify-between items-center opacity-40">
               <span>SAMPLE_RATE</span>
               <span>48KHZ</span>
            </div>
            <div className="pt-2 border-t border-white/10 flex justify-center">
               <motion.div 
                 animate={{ opacity: [0.4, 1, 0.4] }}
                 transition={{ repeat: Infinity, duration: 1.5 }}
                 className="flex gap-1"
               >
                 {[...Array(8)].map((_, i) => (
                   <div key={i} className="w-1 h-3 bg-neon-cyan" style={{ height: Math.random() * 20 + 5 }} />
                 ))}
               </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* Overlays */}
      <div className="scanline" />
      <div className="noise-overlay" />
      
      {/* Grid Pattern BG */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0" 
        style={{ 
          backgroundImage: `radial-gradient(var(--color-neon-cyan) 1px, transparent 1px)`,
          backgroundSize: '40px 40px' 
        }} 
      />
    </div>
  );
}
