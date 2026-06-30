'use client';

import { motion } from 'framer-motion';
import { PersonStanding } from 'lucide-react';
import { poses } from '@/lib/studio/data';
import type { StudioConfig } from '@/lib/studio/types';

interface Props {
  config: StudioConfig;
  updateConfig: (partial: Partial<StudioConfig>) => void;
}

const poseIcons: Record<string, string> = {
  'executive-stance': '🧍‍♂️', 'arms-crossed': '😤', 'sitting-desk': '🪑', 'looking-camera': '👀',
  'confident-pose': '💪', 'elegant-posture': '💃', 'professional-smile': '😊', 'sitting-elegant': '🪞',
  'candid-walking': '🚶', 'leaning-wall': '🧱',
};

export function PoseDirector({ config, updateConfig }: Props) {
  const genderPoses = poses.filter((p) => {
    if (config.gender === 'neutral') return p.gender === 'universal';
    return p.gender === config.gender || p.gender === 'universal';
  });

  const malePoses = genderPoses.filter((p) => p.gender === 'male');
  const femalePoses = genderPoses.filter((p) => p.gender === 'female');
  const universalPoses = genderPoses.filter((p) => p.gender === 'universal');

  const groups = [
    ...(malePoses.length > 0 ? [{ label: 'Hombre', items: malePoses, icon: '👨' }] : []),
    ...(femalePoses.length > 0 ? [{ label: 'Mujer', items: femalePoses, icon: '👩' }] : []),
    { label: 'Universales', items: universalPoses, icon: '🧑' },
  ];

  const selectedPose = poses.find((p) => p.id === config.pose);

  return (
    <motion.div
      id="pose-director"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="module-card rounded-xl p-6 scroll-mt-20 border border-[#1a1a1a]"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-2">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#141414] border border-[#f5a623]/30 text-[#f5a623] font-bold text-xs font-mono shrink-0">
          05
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white leading-tight">Director de Pose</h3>
          <p className="text-xs text-white/30 mt-1 leading-relaxed">
            Cada pose transmite una intención. Elige la que mejor refuerce tu mensaje.
          </p>
        </div>
      </div>

      {groups.map((group) => (
        <div key={group.label} className="mb-4 last:mb-0">
          <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">
            {group.icon} {group.label} ({group.items.length})
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {group.items.map((p) => {
              const isSelected = config.pose === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => updateConfig({ pose: p.id })}
                  className={`option-chip rounded-lg p-3.5 text-left border flex flex-col justify-between h-32 ${isSelected ? 'border-[#f5a623] bg-[#f5a623]/5' : 'border-transparent'}`}
                >
                  <div className="min-w-0 w-full">
                    <div className="flex items-start gap-2 mb-1.5">
                      <span className="text-lg leading-none mt-0.5">{poseIcons[p.id] ?? '🧍'}</span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-white truncate">{p.name}</p>
                        <p className="text-[10px] text-white/35 leading-tight mt-0.5 line-clamp-2">{p.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-black/25 rounded px-2 py-1 text-[8px] font-mono text-white/45 truncate w-full mt-2 border border-white/5">
                    {p.promptEn}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Selected Pose Info Panel */}
      {selectedPose && (
        <div className="bg-[#1e1e1e] rounded-lg p-3.5 mt-5 border border-[#2a2a2a]/40 flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <span className="text-base">{poseIcons[selectedPose.id] ?? '🧍'}</span>
            <span className="text-[10px] text-white/30 uppercase tracking-wider font-semibold">Pose seleccionada</span>
          </div>
          <p className="text-xs font-bold text-white">{selectedPose.name}</p>
          <p className="text-[11px] text-[#f5a623]/80 font-mono italic leading-relaxed mt-0.5">{selectedPose.promptEn}</p>
        </div>
      )}
    </motion.div>
  );
}
