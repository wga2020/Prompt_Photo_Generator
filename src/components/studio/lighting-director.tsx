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
  const selectedLighting = lightingSetups.find((l) => l.id === config.lighting);

  return (
    <motion.div
      id="lighting-director"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="module-card rounded-xl p-6 scroll-mt-20 border border-[#1a1a1a]"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#141414] border border-[#f5a623]/30 text-[#f5a623] font-bold text-xs font-mono shrink-0">
          04
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white leading-tight">Director de Iluminación IA</h3>
          <p className="text-xs text-white/30 mt-1 leading-relaxed">
            Elige el setup de luz que mejor cuente tu historia visual.
          </p>
        </div>
      </div>

      {categories.map((cat) => {
        const setups = lightingSetups.filter((l) => l.category === cat.id);
        return (
          <div key={cat.id} className="mb-5 last:mb-0">
            <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">
              {cat.icon} {cat.label} ({setups.length})
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {setups.map((s) => {
                const isSelected = config.lighting === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => updateConfig({ lighting: s.id })}
                    className={`option-chip rounded-lg p-3.5 text-left border flex flex-col justify-between h-32 ${isSelected ? 'border-[#f5a623] bg-[#f5a623]/5' : 'border-transparent'}`}
                  >
                    <div className="min-w-0 w-full">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-base shrink-0">{s.icon}</span>
                        <p className="text-xs font-bold text-white truncate">{s.name}</p>
                      </div>
                      <p className="text-[10px] text-white/35 leading-normal line-clamp-2">{s.description}</p>
                    </div>

                    <div className="bg-black/25 rounded px-2 py-1 text-[8px] font-mono text-white/45 truncate w-full mt-2 border border-white/5">
                      {s.promptEn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Selected Lighting Info Panel */}
      {selectedLighting && (
        <div className="bg-[#1e1e1e] rounded-lg p-3.5 mt-5 border border-[#2a2a2a]/40 flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="text-base">{selectedLighting.icon}</span>
            <span className="text-[10px] text-white/30 uppercase tracking-wider font-semibold">Preview de iluminación activa</span>
          </div>
          <p className="text-xs font-bold text-white">{selectedLighting.name}</p>
          <p className="text-[11px] text-[#f5a623]/80 font-mono italic leading-relaxed mt-0.5">{selectedLighting.promptEn}</p>
        </div>
      )}
    </motion.div>
  );
}
