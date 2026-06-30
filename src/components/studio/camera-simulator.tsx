'use client';

import { motion } from 'framer-motion';
import { Camera, Layers, Aperture } from 'lucide-react';
import { cameras, lenses, cameraEffects } from '@/lib/studio/data';
import type { StudioConfig } from '@/lib/studio/types';

interface Props {
  config: StudioConfig;
  updateConfig: (partial: Partial<StudioConfig>) => void;
}

const lensTypeTags: Record<string, string> = {
  '35mm': 'Gran angular clásico',
  '50mm': 'Normal / Natural',
  '85mm': 'Retrato clásico',
  '135mm': 'Tele retrato',
};

export function CameraSimulator({ config, updateConfig }: Props) {
  return (
    <motion.div
      id="camera-simulator"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="module-card rounded-xl p-6 scroll-mt-20 border border-[#1a1a1a]"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#141414] border border-[#f5a623]/30 text-[#f5a623] font-bold text-xs font-mono shrink-0">
          03
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white leading-tight">Simulador de Cámara</h3>
          <p className="text-xs text-white/30 mt-1 leading-relaxed">
            Selecciona cámaras, lentes y efectos reales para un look profesional.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Cámaras */}
        <div>
          <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Cámara</label>
          <div className="space-y-2">
            {cameras.map((c) => {
              const isSelected = config.camera === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => updateConfig({ camera: c.id })}
                  className={`option-chip rounded-lg p-3 text-left w-full relative flex flex-col justify-between h-24 border ${isSelected ? 'border-[#f5a623] bg-[#f5a623]/5' : 'border-transparent'}`}
                >
                  <span className="absolute top-3 right-3 text-[9px] bg-[#f5a623]/10 text-[#f5a623] px-1.5 py-0.5 rounded font-mono font-bold">
                    {c.resolution}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-white pr-14 leading-tight">{c.name}</p>
                    <p className="text-[9px] text-white/20 mt-0.5">{c.sensor}</p>
                  </div>
                  <p className="text-[10px] text-white/35 leading-tight mt-1 line-clamp-2">{c.useCases}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Lentes */}
        <div>
          <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Lente</label>
          <div className="space-y-2">
            {lenses.map((l) => {
              const isSelected = config.lens === l.id;
              return (
                <button
                  key={l.id}
                  onClick={() => updateConfig({ lens: l.id })}
                  className={`option-chip rounded-lg p-3 text-left w-full h-24 flex flex-col justify-between border ${isSelected ? 'border-[#f5a623] bg-[#f5a623]/5' : 'border-transparent'}`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-white">{l.focal}mm</p>
                      <span className="text-[9px] text-[#f5a623] font-semibold">{lensTypeTags[l.id] || l.name}</span>
                    </div>
                    <p className="text-[9px] text-white/25 mt-0.5">{l.idealFor}</p>
                  </div>
                  <p className="text-[10px] text-white/35 leading-tight mt-1 line-clamp-2">{l.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Efectos */}
        <div>
          <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Efecto</label>
          <div className="space-y-2">
            {cameraEffects.map((e) => {
              const isSelected = config.effect === e.id;
              return (
                <button
                  key={e.id}
                  onClick={() => updateConfig({ effect: e.id })}
                  className={`option-chip rounded-lg p-3 text-left w-full h-24 flex flex-col justify-between border ${isSelected ? 'border-[#f5a623] bg-[#f5a623]/5' : 'border-transparent'}`}
                >
                  <p className="text-xs font-bold text-white">{e.name}</p>
                  <p className="text-[10px] text-white/35 leading-normal mt-1 line-clamp-3">{e.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Setup resumen */}
      <div className="bg-[#1e1e1e] rounded-lg p-3 mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-[#2a2a2a]/40">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-[#f5a623]" />
          <span className="text-[10px] text-white/30 uppercase tracking-wider font-semibold">Setup fotográfico seleccionado</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap text-xs font-medium">
          <span className="text-white/40 font-semibold uppercase text-[9px] bg-white/5 px-2 py-0.5 rounded">Cámara</span>
          <span className="text-white">{cameras.find((c) => c.id === config.camera)?.name}</span>
          <span className="text-white/20">/</span>
          <span className="text-white/40 font-semibold uppercase text-[9px] bg-white/5 px-2 py-0.5 rounded">Lente</span>
          <span className="text-[#f5a623]">{lenses.find((l) => l.id === config.lens)?.focal}mm</span>
          <span className="text-white/20">/</span>
          <span className="text-white/40 font-semibold uppercase text-[9px] bg-white/5 px-2 py-0.5 rounded">Efecto</span>
          <span className="text-white/80">{cameraEffects.find((e) => e.id === config.effect)?.name}</span>
        </div>
      </div>
    </motion.div>
  );
}
