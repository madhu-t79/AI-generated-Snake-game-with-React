import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Music } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-magenta-glitch/50 overflow-x-hidden relative flex flex-col">
      {/* Background Noise & Scanlines */}
      <div className="fixed inset-0 bg-noise z-0"></div>
      <div className="fixed inset-0 scanlines z-0 pointer-events-none"></div>
      
      {/* Header */}
      <header className="w-full p-6 flex items-center justify-center border-b-4 border-cyan-glitch bg-black/80 z-10 relative">
        <div className="flex items-center gap-4">
          <Gamepad2 className="text-cyan-glitch w-8 h-8" />
          <h1 
            className="text-4xl font-mono tracking-tighter uppercase text-white glitch" 
            data-text="SYS.SNAKE_SYNTH"
          >
            SYS.SNAKE_SYNTH
          </h1>
          <Music className="text-magenta-glitch w-8 h-8" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-6 z-10 max-w-7xl mx-auto w-full relative">
        
        {/* Left/Center: Snake Game */}
        <div className="flex-1 flex justify-center lg:justify-end w-full">
          <SnakeGame />
        </div>

        {/* Right: Music Player */}
        <div className="flex-1 flex justify-center lg:justify-start w-full">
          <MusicPlayer />
        </div>

      </main>
      
      {/* Footer */}
      <footer className="p-4 text-center text-cyan-glitch font-mono text-xs z-10 border-t-4 border-magenta-glitch bg-black/80 relative">
        <p>TERMINAL_ID: {new Date().getFullYear()} // CONNECTION_SECURE // GLITCH_ART_PROTOCOL</p>
      </footer>
    </div>
  );
}
