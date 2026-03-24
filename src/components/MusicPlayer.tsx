import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Nights (AI Generated)",
    artist: "Synth AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon1/200/200?blur=2"
  },
  {
    id: 2,
    title: "Cyber City Beats",
    artist: "Neural Net",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/neon2/200/200?blur=2"
  },
  {
    id: 3,
    title: "Digital Horizon",
    artist: "Algorithm X",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/neon3/200/200?blur=2"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  return (
    <div className="bg-black border-4 border-magenta-glitch p-6 w-full max-w-sm mx-auto flex flex-col items-center relative overflow-hidden">
      {/* Glitch overlay for container */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMwMDAiLz48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMzMzIi8+PC9zdmc+')] opacity-30 pointer-events-none"></div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="relative w-48 h-48 mb-6 overflow-hidden border-4 border-cyan-glitch" style={{ filter: isPlaying ? 'contrast(150%) saturate(200%) hue-rotate(90deg)' : 'grayscale(100%)' }}>
        <img 
          src={currentTrack.cover} 
          alt="Album Art" 
          className="w-full h-full object-cover mix-blend-difference"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-magenta-glitch/20 mix-blend-overlay"></div>
        {isPlaying && <div className="absolute inset-0 scanlines pointer-events-none"></div>}
      </div>

      <div className="text-center mb-6 w-full relative z-10">
        <h3 className="text-xl font-mono text-white tracking-tighter truncate uppercase glitch" data-text={currentTrack.title}>{currentTrack.title}</h3>
        <p className="text-cyan-glitch font-mono text-xs tracking-widest uppercase mt-2">[{currentTrack.artist}]</p>
      </div>

      <div className="w-full h-4 bg-black border-2 border-cyan-glitch mb-6 relative z-10">
        <div 
          className="h-full bg-magenta-glitch transition-all duration-100 ease-linear"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex items-center justify-between w-full px-4 relative z-10">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-cyan-glitch hover:text-magenta-glitch transition-colors"
        >
          {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
        </button>

        <div className="flex items-center gap-6">
          <button 
            onClick={handlePrev}
            className="text-cyan-glitch hover:text-white transition-colors"
          >
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-16 h-16 flex items-center justify-center bg-black border-4 border-magenta-glitch text-magenta-glitch hover:bg-magenta-glitch hover:text-black transition-all"
          >
            {isPlaying ? <Pause size={32} className="fill-current" /> : <Play size={32} className="fill-current ml-1" />}
          </button>
          
          <button 
            onClick={handleNext}
            className="text-cyan-glitch hover:text-white transition-colors"
          >
            <SkipForward size={28} />
          </button>
        </div>
        
        <div className="w-6"></div> {/* Spacer for balance */}
      </div>
    </div>
  );
}
