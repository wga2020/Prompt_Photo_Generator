'use client';

import { motion } from 'framer-motion';
import { PersonStanding } from 'lucide-react';
import { poses } from '@/lib/studio/data';
import type { StudioConfig } from '@/lib/studio/types';

interface Props {
  config: StudioConfig;
  updateConfig: (partial: Partial<StudioConfig>) => void;
}

export function PoseDirector({ config, updateConfig }: Props) {
  const genderPoses = poses.filter((p) => {
    if (config.gender === 'neutral') return p.gender === 'universal';
    return p.gender === config.gender || p.gender === 'universal';
  });

  const malePoses = genderPoses.filter((p) => p.gender !== 'universal' && p.gender !== 'female');
  const femalePoses = genderPoses.filter((p) => p.gender !== 'universal' && p.gender !== 'male');
  const universalPoses = genderPoses.filter((p) => p.gender === 'universal');

  const groups = [
    ...(malePoses.length > 0 ? [{ label: 'Hombre', items: malePoses }] : []),
    ...(femalePoses.length > 0 ? [{ label: 'Mujer', items: femalePoses }] : []),
    { label: 'Universales', items: universalPoses },
  ];

  return (
    <motion.div
      id="pose-director"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="studio-card rounded-xl p-4 scroll-mt-20"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#d4a017]/10 flex items-center justify-center">
          <PersonStanding className="w-4 h-4 text-[#d4a017]" />
        </div>
        <h3 className="text-sm font-semibold text-white/90">Módulo 5 · Pose Director</h3>
      </div>

      {groups.map((group) => (
        <div key={group.label} className="mb-3">
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">{group.label}</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {group.items.map((p) => (
              <button
                key={p.id}
                onClick={() => updateConfig({ pose: p.id })}
                className={`option-chip glass rounded-lg px-3 py-2 text-left ${config.pose === p.id ? 'selected' : ''}`}
              >
                <p className="text-xs font-medium text-white/80">{p.name}</p>
                <p className="text-[10px] text-white/30">{p.description}</p>
              </button>
            ))}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
