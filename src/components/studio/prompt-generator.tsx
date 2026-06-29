'use client';

import { motion } from 'framer-motion';
import { User, Briefcase, Shirt, MapPin, Smile, Palette, Gauge, StickyNote, Camera } from 'lucide-react';
import { photoTypes, ageRanges, professions, environments, expressions, moods, qualities, styles } from '@/lib/studio/data';
import type { StudioConfig } from '@/lib/studio/types';

interface Props {
  config: StudioConfig;
  updateConfig: (partial: Partial<StudioConfig>) => void;
}

function Section({ icon: Icon, title, children, defaultOpen = true }: { icon: React.ElementType; title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="studio-card rounded-xl p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#d4a017]/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-[#d4a017]" />
        </div>
        <h3 className="text-sm font-semibold text-white/90">{title}</h3>
      </div>
      {defaultOpen && <div className="space-y-3">{children}</div>}
    </motion.div>
  );
}

function ChipGrid({ options, value, onChange, cols = 3 }: { options: { id: string; label: string; icon?: string }[]; value: string; onChange: (id: string) => void; cols?: number }) {
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-${cols} gap-2`}>
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={`option-chip glass rounded-lg px-3 py-2 text-xs text-white/60 text-left ${value === opt.id ? 'selected' : ''}`}
        >
          {opt.icon && <span className="mr-1">{opt.icon}</span>}
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export function PromptGenerator({ config, updateConfig }: Props) {
  const filteredStyles = styles.filter((s) => s.gender === (config.gender === 'neutral' ? 'male' : config.gender));

  return (
    <div id="prompt-generator" className="scroll-mt-20">
      <Section icon={Camera} title="Módulo 1 · AI Prompt Generator">
        {/* Tipo de fotografía */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Tipo de fotografía</label>
          <div className="flex flex-wrap gap-2">
            {photoTypes.map((t) => (
              <button
                key={t.id}
                onClick={() => updateConfig({ photoType: t.id })}
                className={`option-chip glass rounded-lg px-3 py-1.5 text-xs text-white/60 ${config.photoType === t.id ? 'selected' : ''}`}
                title={t.description}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Género */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Género</label>
          <div className="flex gap-2">
            {(['male', 'female', 'neutral'] as const).map((g) => (
              <button
                key={g}
                onClick={() => updateConfig({ gender: g })}
                className={`option-chip glass rounded-lg px-4 py-1.5 text-xs text-white/60 ${config.gender === g ? 'selected' : ''}`}
              >
                {g === 'male' ? 'Hombre' : g === 'female' ? 'Mujer' : 'Neutro'}
              </button>
            ))}
          </div>
        </div>

        {/* Edad */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Edad</label>
          <div className="flex flex-wrap gap-2">
            {ageRanges.map((a) => (
              <button
                key={a.id}
                onClick={() => updateConfig({ ageRange: a.id })}
                className={`option-chip glass rounded-lg px-3 py-1.5 text-xs text-white/60 ${config.ageRange === a.id ? 'selected' : ''}`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* Profesión */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Profesión / Identidad</label>
          <div className="flex flex-wrap gap-2">
            {professions.map((p) => (
              <button
                key={p.id}
                onClick={() => updateConfig({ profession: p.id })}
                className={`option-chip glass rounded-lg px-3 py-1.5 text-xs text-white/60 ${config.profession === p.id ? 'selected' : ''}`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Estilo */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">
            Estilo ({filteredStyles.length} disponibles)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
            {filteredStyles.map((s) => (
              <button
                key={s.id}
                onClick={() => updateConfig({ styleId: s.id })}
                className={`option-chip glass rounded-lg px-3 py-2 text-left ${config.styleId === s.id ? 'selected' : ''}`}
              >
                <p className="text-xs font-medium text-white/80">{s.name}</p>
                <p className="text-[10px] text-white/30">{s.category}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Outfit */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Outfit (opcional, en inglés)</label>
          <input
            type="text"
            value={config.outfit}
            onChange={(e) => updateConfig({ outfit: e.target.value })}
            placeholder="ej: navy blue tailored suit, white shirt, no tie"
            className="w-full glass rounded-lg px-3 py-2 text-xs text-white/80 placeholder:text-white/20 border border-white/5 focus:border-[#d4a017]/30 outline-none"
          />
        </div>

        {/* Entorno */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Entorno</label>
          <ChipGrid options={environments} value={config.environment} onChange={(id) => updateConfig({ environment: id })} cols={2} />
        </div>

        {/* Expresión */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Expresión</label>
          <ChipGrid options={expressions} value={config.expression} onChange={(id) => updateConfig({ expression: id })} cols={2} />
        </div>

        {/* Mood */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Mood</label>
          <ChipGrid options={moods} value={config.mood} onChange={(id) => updateConfig({ mood: id })} cols={2} />
        </div>

        {/* Calidad */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Calidad final</label>
          <div className="flex flex-wrap gap-2">
            {qualities.map((q) => (
              <button
                key={q.id}
                onClick={() => updateConfig({ quality: q.id })}
                className={`option-chip glass rounded-lg px-4 py-1.5 text-xs text-white/60 ${config.quality === q.id ? 'selected' : ''}`}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        {/* Notas */}
        <div>
          <label className="text-[10px] text-white/40 uppercase tracking-wider mb-2 block">Notas adicionales (opcional)</label>
          <textarea
            value={config.notes}
            onChange={(e) => updateConfig({ notes: e.target.value })}
            placeholder="Detalles extra no cubiertos por los selectores..."
            className="w-full glass rounded-lg px-3 py-2 text-xs text-white/80 placeholder:text-white/20 border border-white/5 focus:border-[#d4a017]/30 outline-none resize-none min-h-[60px]"
          />
        </div>
      </Section>
    </div>
  );
}
