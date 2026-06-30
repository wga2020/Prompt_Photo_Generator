'use client';

import { Camera, RotateCcw } from 'lucide-react';

export function StudioHeader() {
  const scrollToModule = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetApp = () => {
    window.location.reload();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#1a1a1a]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#f5a623] flex items-center justify-center">
            <Camera className="w-4 h-4 text-[#0a0a0a]" />
          </div>
          <h1 className="text-sm font-bold text-white tracking-tight hidden sm:block">
            AI<span className="text-[#f5a623]">·</span>PHOTO STUDIO
          </h1>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {[
            { id: 'prompt-generator', label: 'Generador' },
            { id: 'image-analyzer', label: 'Biblioteca' },
            { id: 'camera-simulator', label: 'Cámara' },
            { id: 'lighting-director', label: 'Luz' },
            { id: 'pose-director', label: 'Pose' },
            { id: 'prompt-optimizer', label: 'Optimizador' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToModule(item.id)}
              className="px-3 py-1.5 text-xs text-white/40 hover:text-[#f5a623] rounded-md transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={resetApp}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1e1e1e] text-white/60 hover:text-[#f5a623] hover:bg-[#2a2a2a] transition-all text-xs font-medium border border-[#2a2a2a]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Nuevo Prompt</span>
          </button>
        </div>
      </div>
    </header>
  );
}
