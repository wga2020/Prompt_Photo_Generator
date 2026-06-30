'use client';

import { motion } from 'framer-motion';
import { User, Briefcase, Shirt, MapPin, Smile, Palette, Gauge, StickyNote, Camera, Sparkles, Check } from 'lucide-react';
import { photoTypes, ageRanges, professions, environments, expressions, moods, qualities, styles } from '@/lib/studio/data';
import type { StudioConfig } from '@/lib/studio/types';

interface Props {
  config: StudioConfig;
  updateConfig: (partial: Partial<StudioConfig>) => void;
}

const typeIcons: Record<string, string> = {
  retrato_profesional: '👔',
  corporativo: '🏢',
  editorial: '📖',
  moda: '👗',
  lifestyle: '☕',
  cinematico: '🎬',
  producto: '📦',
  marca_personal: '⭐',
};

const genderIcons: Record<string, string> = {
  male: '👨 Hombre',
  female: '👩 Mujer',
  neutral: '🧑 Neutro',
};

const professionIcons: Record<string, string> = {
  ceo: '💼',
  doctor: '🩺',
  empresario: '👔',
  artista: '🎨',
  coach: '🗣️',
  autor: '✍️',
  profesional: '👤',
  tecnico: '🛠️',
  abogado: '⚖️',
  creativo: '🎬',
  profesor: '👨‍🏫',
  financiero: '📊',
  tech_founder: '💻',
  speaker: '🎙️',
};

const expressionIcons: Record<string, string> = {
  'calm-confident': '😌 Calmado',
  'warm-smile': '😊 Sonrisa',
  'serious': '😐 Serio',
  'friendly': '🤝 Amigable',
  'powerful': '⚡ Poderoso',
  'serene': '🍃 Sereno',
  'mysterious': '🔮 Misterioso',
  'joyful': '🥳 Alegre',
};

const moodIcons: Record<string, string> = {
  professional: '💼 Profesional',
  warm: '☀️ Cálido',
  dramatic: '🎭 Dramático',
  minimal: '⚪ Minimalista',
  luxury: '💎 Lujoso',
  friendly: '🤝 Cercano',
  powerful: '👑 Poderoso',
  artistic: '🎨 Artístico',
};

function ModuleShell({ num, title, desc, children }: { num: string; title: string; desc?: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="module-card rounded-xl p-6 scroll-mt-20 border border-[#1a1a1a]"
    >
      <div className="flex items-start gap-4 mb-5">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#141414] border border-[#f5a623]/30 text-[#f5a623] font-bold text-xs font-mono shrink-0">
          {num}
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white leading-tight">{title}</h3>
          {desc && <p className="text-xs text-white/30 mt-1 leading-relaxed">{desc}</p>}
        </div>
      </div>
      {children}
    </motion.div>
  );
}

export function PromptGenerator({ config, updateConfig }: Props) {
  const filteredStyles = styles.filter((s) => s.gender === (config.gender === 'neutral' ? 'male' : config.gender));

  return (
    <div id="prompt-generator">
      <ModuleShell
        num="01"
        title="Generador de Prompts Fotográficos"
        desc="Configura el sujeto, el estilo y los detalles profesionales."
      >
        <div className="space-y-5">
          {/* Tipo de fotografía */}
          <div>
            <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Tipo de fotografía</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {photoTypes.map((t) => (
                <button
                  key={t.id}
                  onClick={() => updateConfig({ photoType: t.id })}
                  className={`option-chip rounded-lg px-3 py-2.5 text-xs text-white/60 text-left flex items-center gap-2 ${config.photoType === t.id ? 'selected' : ''}`}
                  title={t.description}
                >
                  <span className="text-base">{typeIcons[t.id]}</span>
                  <span className="truncate">{t.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Género */}
            <div>
              <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Género</label>
              <div className="flex gap-2">
                {(['male', 'female', 'neutral'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => updateConfig({ gender: g })}
                    className={`option-chip rounded-lg px-4 py-2.5 text-xs text-white/60 flex-1 text-center font-medium ${config.gender === g ? 'selected' : ''}`}
                  >
                    {genderIcons[g]}
                  </button>
                ))}
              </div>
            </div>

            {/* Edad */}
            <div>
              <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Edad</label>
              <div className="flex flex-wrap gap-1.5">
                {ageRanges.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => updateConfig({ ageRange: a.id })}
                    className={`option-chip rounded-lg px-3 py-2 text-xs text-white/60 font-mono ${config.ageRange === a.id ? 'selected' : ''}`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Profesión / Identidad */}
          <div>
            <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Profesión / Identidad</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {professions.map((p) => (
                <button
                  key={p.id}
                  onClick={() => updateConfig({ profession: p.id })}
                  className={`option-chip rounded-lg px-3 py-2.5 text-xs text-white/60 text-left flex items-center gap-2 ${config.profession === p.id ? 'selected' : ''}`}
                >
                  <span className="text-sm">{professionIcons[p.id] ?? '👤'}</span>
                  <span className="truncate">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Biblioteca de estilos */}
          <div>
            <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">
              Biblioteca de estilos — {config.gender === 'female' ? 'Mujer' : 'Hombre'} ({filteredStyles.length} estilos)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-64 overflow-y-auto pr-1">
              {filteredStyles.map((s) => {
                const isSelected = config.styleId === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => updateConfig({ styleId: s.id })}
                    className={`option-chip rounded-lg p-3 text-left relative flex flex-col justify-between h-28 border ${isSelected ? 'border-[#f5a623] bg-[#f5a623]/5' : 'border-transparent'}`}
                  >
                    {isSelected && (
                      <span className="absolute top-2 right-2 bg-[#f5a623] text-[#0a0a0a] text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                        Activo
                      </span>
                    )}
                    <div>
                      <p className="text-[9px] text-[#f5a623] font-bold uppercase tracking-wider mb-1">{s.category}</p>
                      <p className="text-xs font-bold text-white tracking-tight">{s.name}</p>
                    </div>
                    <p className="text-[10px] text-white/35 leading-normal mt-1 line-clamp-2">{s.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Outfit */}
            <div>
              <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2 block font-semibold">Outfit (opcional, en inglés)</label>
              <input
                type="text"
                value={config.outfit}
                onChange={(e) => updateConfig({ outfit: e.target.value })}
                placeholder="ej: navy blue tailored suit, white shirt, no tie"
                className="w-full bg-[#1e1e1e] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-xs text-white/80 placeholder:text-white/20 outline-none focus:border-[#f5a623]/40 transition-colors"
              />
            </div>

            {/* Notas adicionales */}
            <div>
              <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2 block font-semibold">Notas adicionales (opcional)</label>
              <input
                type="text"
                value={config.notes}
                onChange={(e) => updateConfig({ notes: e.target.value })}
                placeholder="Cualquier detalle extra..."
                className="w-full bg-[#1e1e1e] border border-[#2a2a2a] rounded-lg px-3 py-2.5 text-xs text-white/80 placeholder:text-white/20 outline-none focus:border-[#f5a623]/40 transition-colors"
              />
            </div>
          </div>

          {/* Entorno */}
          <div>
            <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Entorno</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {environments.map((env) => (
                <button
                  key={env.id}
                  onClick={() => updateConfig({ environment: env.id })}
                  className={`option-chip rounded-lg px-3 py-2.5 text-xs text-white/60 text-left flex items-center gap-2 ${config.environment === env.id ? 'selected' : ''}`}
                >
                  <span>{env.icon}</span>
                  <span className="truncate">{env.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Expresión */}
            <div>
              <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Expresión</label>
              <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto pr-1">
                {expressions.map((e) => (
                  <button
                    key={e.id}
                    onClick={() => updateConfig({ expression: e.id })}
                    className={`option-chip rounded-lg px-2.5 py-1.5 text-xs text-left ${config.expression === e.id ? 'selected' : ''}`}
                  >
                    {expressionIcons[e.id] ?? e.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mood */}
            <div>
              <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Mood</label>
              <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto pr-1">
                {moods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => updateConfig({ mood: m.id })}
                    className={`option-chip rounded-lg px-2.5 py-1.5 text-xs text-left ${config.mood === m.id ? 'selected' : ''}`}
                  >
                    {moodIcons[m.id] ?? m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Calidad final */}
            <div>
              <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Calidad final</label>
              <div className="grid grid-cols-1 gap-1.5">
                {qualities.map((q) => (
                  <button
                    key={q.id}
                    onClick={() => updateConfig({ quality: q.id })}
                    className={`option-chip rounded-lg px-2.5 py-1.5 text-xs text-left ${config.quality === q.id ? 'selected' : ''}`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ModuleShell>
    </div>
  );
}
