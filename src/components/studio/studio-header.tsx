'use client';

import { Camera, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function StudioHeader() {
  const scrollToModule = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="glass-strong border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#d4a017] to-[#f0c040] flex items-center justify-center shadow-lg shadow-amber-500/20 relative">
              <Camera className="w-5 h-5 text-[#1a1a22]" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#d4a017] border-2 border-[#1a1a22] flex items-center justify-center">
                <span className="text-[6px] font-bold text-[#1a1a22]">AI</span>
              </span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold gradient-text leading-tight tracking-tight">PROMPT PHOTO GENERATOR</h1>
              <p className="text-[10px] text-white/40 leading-tight">Photography AI Assistant</p>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: 'prompt-generator', label: 'Generador' },
              { id: 'image-analyzer', label: 'Referencia' },
              { id: 'camera-simulator', label: 'Cámara' },
              { id: 'lighting-director', label: 'Luz' },
              { id: 'pose-director', label: 'Pose' },
              { id: 'prompt-optimizer', label: 'Optimizer' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToModule(item.id)}
                className="px-3 py-1.5 text-xs text-white/50 hover:text-[#f0c040] hover:bg-white/5 rounded-lg transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <Badge variant="outline" className="border-[#d4a017]/30 text-[#f0c040] bg-[#d4a017]/10 text-[10px]">
            <Sparkles className="w-3 h-3 mr-1" />
            MVP · 40 estilos
          </Badge>
        </div>
      </div>
    </header>
  );
}
