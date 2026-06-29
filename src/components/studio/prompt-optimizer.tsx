'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Loader2, Copy, Check, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import type { StudioConfig } from '@/lib/studio/types';

interface Props {
  config: StudioConfig;
  optimizedPrompt: string | null;
  setOptimizedPrompt: (prompt: string | null) => void;
}

const examples = [
  'hombre profesional oficina',
  'mujer CEO elegante',
  'retrato editorial blanco y negro',
  'doctor sonriendo clínica',
  'tech founder moderno',
];

export function PromptOptimizer({ config, optimizedPrompt, setOptimizedPrompt }: Props) {
  const [basicPrompt, setBasicPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleOptimize = async () => {
    if (!basicPrompt.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/optimize-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          basicPrompt: basicPrompt.trim(),
          gender: config.gender,
          age: config.ageRange,
          profession: config.profession,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        toast.error(data.error || 'Error al optimizar');
        return;
      }
      setOptimizedPrompt(data.prompt);
      toast.success('Prompt optimizado por IA');
    } catch {
      toast.error('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (optimizedPrompt) {
      navigator.clipboard.writeText(optimizedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Prompt copiado al portapapeles');
    }
  };

  return (
    <motion.div
      id="prompt-optimizer"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="studio-card rounded-xl p-4 scroll-mt-20"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#d4a017]/10 flex items-center justify-center">
          <Wand2 className="w-4 h-4 text-[#d4a017]" />
        </div>
        <h3 className="text-sm font-semibold text-white/90">Módulo 6 · Prompt Optimizer</h3>
      </div>

      <Textarea
        value={basicPrompt}
        onChange={(e) => setBasicPrompt(e.target.value)}
        placeholder="Escribe un prompt básico, ej: hombre profesional oficina..."
        className="glass bg-black/10 border-white/10 text-white/90 placeholder:text-white/25 min-h-[80px] resize-none text-sm rounded-xl focus:border-[#d4a017]/30"
      />

      <div className="flex flex-wrap gap-1.5 mt-2">
        {examples.map((ex) => (
          <button
            key={ex}
            onClick={() => setBasicPrompt(ex)}
            className="glass rounded-full px-2.5 py-1 text-[10px] text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors"
          >
            {ex}
          </button>
        ))}
      </div>

      <Button
        onClick={handleOptimize}
        disabled={!basicPrompt.trim() || loading}
        className="w-full mt-3 bg-gradient-to-r from-[#d4a017] to-[#f0c040] text-[#1a1a22] font-medium py-2 rounded-xl hover:opacity-90 disabled:opacity-40"
      >
        {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Optimizando...</> : <><Wand2 className="w-4 h-4 mr-2" /> Optimizar con IA</>}
      </Button>

      {optimizedPrompt && (
        <div className="mt-3 glass rounded-xl p-3 border border-[#d4a017]/20">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] text-white/40 uppercase tracking-wider">Prompt optimizado</p>
            <div className="flex gap-1">
              <button
                onClick={handleCopy}
                className="w-6 h-6 rounded-md glass flex items-center justify-center text-white/40 hover:text-[#f0c040]"
              >
                {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
              </button>
              <button
                onClick={() => setOptimizedPrompt(null)}
                className="w-6 h-6 rounded-md glass flex items-center justify-center text-white/40 hover:text-red-400"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          </div>
          <p className="text-[11px] text-[#f0c040]/80 font-mono leading-relaxed">{optimizedPrompt}</p>
        </div>
      )}
    </motion.div>
  );
}
