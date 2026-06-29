'use client';

import { Camera } from 'lucide-react';

export function StudioFooter() {
  return (
    <footer className="border-t border-[#1a1a1a] py-5 px-4 mt-8">
      <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#f5a623] flex items-center justify-center">
            <Camera className="w-3.5 h-3.5 text-[#0a0a0a]" />
          </div>
          <p className="text-xs text-white/30">AI<span className="text-[#f5a623]">·</span>PHOTO STUDIO</p>
        </div>
        <p className="text-[10px] text-white/20">© 2026 · Photography AI Assistant · Prompt Engineering</p>
      </div>
    </footer>
  );
}
