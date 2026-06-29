'use client';

import { Camera } from 'lucide-react';

export function StudioFooter() {
  return (
    <footer className="mt-12 border-t border-white/5 py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#d4a017] to-[#f0c040] flex items-center justify-center">
            <Camera className="w-4 h-4 text-[#1a1a22]" />
          </div>
          <div>
            <p className="text-xs font-semibold gradient-text leading-tight">PROMPT PHOTO GENERATOR</p>
            <p className="text-[10px] text-white/30 leading-tight">Photography AI Assistant</p>
          </div>
        </div>
        <p className="text-[10px] text-white/30">
          © 2026 · Creative AI / Prompt Engineering / Photography AI
        </p>
      </div>
    </footer>
  );
}
