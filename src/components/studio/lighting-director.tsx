'use client';

import { motion } from 'framer-motion';
import { Sun } from 'lucide-react';
import { lightingSetups } from '@/lib/studio/data';
import type { StudioConfig } from '@/lib/studio/types';

interface Props {
  config: StudioConfig;
  updateConfig: (partial: Partial<StudioConfig>) => void;
}

const categories = [
  { id: 'natural' as const, label: 'Natural', icon: '🌅' },
  { id: 'studio' as const, label: 'Estudio', icon: '💡' },
  { id: 'cinematic' as const, label: 'Cinemático', icon: '🎬' },
];

export function LightingDirector({ config, updateConfig }: Props) {
  return (
    <motion.div
      id="lighting-director"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="studio-card rounded-xl p-4 scroll-mt-20"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#d4a017]/10 flex items-center justify-center">
          <Sun className="w-4 h-4 text-[#d4a017]" />
        </div>
        <h3 className="text-sm font-semibold text-white/90">Módulo 4 · Lighting Director AI</h3>
      </div>

      {categories.map((cat) => {
        const setups = lightingSetups.filter((l) => l.category === cat.id);
        return (
          <div key={cat.id} className="mb-3">
            <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">
              {cat.icon} {cat.label}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {setups.map((s) => (
                <button
                  key={s.id}
                  onClick={() => updateConfig({ lighting: s.id })}
                  className={`option-chip glass rounded-lg px-3 py-2 text-left ${config.lighting === s.id ? 'selected' : ''}`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{s.icon}</span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white/80">{s.name}</p>
                      <p className="text-[10px] text-white/30 truncate">{s.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}
