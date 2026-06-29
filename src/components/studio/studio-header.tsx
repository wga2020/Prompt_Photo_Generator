'use client';

import { Camera, Sparkles, Download, Code2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function StudioHeader() {
  const scrollToModule = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-[#f5a623] transition-colors">
            <Download className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white/30 hover:text-[#f5a623] transition-colors">
            <Code2 className="w-4 h-4" />
          </button>
          <Badge className="bg-[#f5a623]/10 text-[#f5a623] border-[#f5a623]/20 text-[10px] hidden sm:flex">
            <Sparkles className="w-3 h-3 mr-1" />
            MVP
          </Badge>
        </div>
      </div>
    </header>
  );
}
