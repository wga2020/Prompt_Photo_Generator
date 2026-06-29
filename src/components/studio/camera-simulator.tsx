'use client';

import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { cameras, lenses, cameraEffects } from '@/lib/studio/data';
import type { StudioConfig } from '@/lib/studio/types';

interface Props {
  config: StudioConfig;
  updateConfig: (partial: Partial<StudioConfig>) => void;
}

export function CameraSimulator({ config, updateConfig }: Props) {
  return (
    <motion.div
      id="camera-simulator"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="studio-card rounded-xl p-4 scroll-mt-20"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#d4a017]/10 flex items-center justify-center">
          <Camera className="w-4 h-4 text-[#d4a017]" />
        </div>
        <h3 className="text-sm font-semibold text-white/90">Módulo 3 · Camera Simulator</h3>
      </div>

      {/* Cámaras */}
      <div className="mb-3">
        <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Cámara</label>
        <div className="grid grid-cols-1 gap-2">
          {cameras.map((c) => (
            <button
              key={c.id}
              onClick={() => updateConfig({ camera: c.id })}
              className={`option-chip glass rounded-lg px-3 py-2 text-left ${config.camera === c.id ? 'selected' : ''}`}
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-white/80">{c.name}</p>
                <span className="text-[10px] text-white/30">{c.resolution}</span>
              </div>
              <p className="text-[10px] text-white/30 mt-0.5">{c.sensor}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Lentes */}
      <div className="mb-3">
        <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Lente</label>
        <div className="grid grid-cols-2 gap-2">
          {lenses.map((l) => (
            <button
              key={l.id}
              onClick={() => updateConfig({ lens: l.id })}
              className={`option-chip glass rounded-lg px-3 py-2 text-left ${config.lens === l.id ? 'selected' : ''}`}
            >
              <p className="text-xs font-medium text-white/80">{l.focal}mm</p>
              <p className="text-[10px] text-white/30">{l.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Efectos */}
      <div className="mb-3">
        <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Efecto</label>
        <div className="grid grid-cols-2 gap-2">
          {cameraEffects.map((e) => (
            <button
              key={e.id}
              onClick={() => updateConfig({ effect: e.id })}
              className={`option-chip glass rounded-lg px-3 py-2 text-left ${config.effect === e.id ? 'selected' : ''}`}
            >
              <p className="text-xs font-medium text-white/80">{e.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Setup resumen */}
      <div className="glass rounded-lg p-3 mt-3">
        <p className="text-[9px] text-white/30 uppercase tracking-wider mb-1">Setup fotográfico consolidado</p>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#f0c040] font-medium">{cameras.find((c) => c.id === config.camera)?.name}</span>
          <span className="text-white/20">+</span>
          <span className="text-[#f0c040] font-medium">{lenses.find((l) => l.id === config.lens)?.focal}mm</span>
          <span className="text-white/20">+</span>
          <span className="text-[#f0c040] font-medium">{cameraEffects.find((e) => e.id === config.effect)?.name}</span>
        </div>
      </div>
    </motion.div>
  );
}
