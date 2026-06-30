'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, Loader2, Copy, Check, RotateCcw, Sparkles } from 'lucide-react';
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
      toast.success('Copiado');
    }
  };

  return (
    <motion.div
      id="prompt-optimizer"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="module-card rounded-xl p-6 scroll-mt-20 border border-[#1a1a1a]"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#141414] border border-[#f5a623]/30 text-[#f5a623] font-bold text-xs font-mono shrink-0">
          06
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white leading-tight">Optimizador de Prompts IA</h3>
          <p className="text-xs text-white/30 mt-1 leading-relaxed">
            Convierte una idea simple en un prompt profesional ultra-detallado.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Column: Input and options */}
        <div className="flex flex-col h-full justify-between gap-3">
          <div>
            <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2 block font-semibold">Prompt básico</label>
            <Textarea
              value={basicPrompt}
              onChange={(e) => setBasicPrompt(e.target.value)}
              placeholder="Ej: hombre profesional oficina; mujer CEO con traje elegante; retrato editorial en blanco y negro..."
              className="bg-[#1e1e1e] border-[#2a2a2a] text-white/80 placeholder:text-white/20 min-h-[100px] resize-none text-xs rounded-lg focus:border-[#f5a623]/40"
            />
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              {examples.map((ex) => (
                <button
                  key={ex}
                  onClick={() => setBasicPrompt(ex)}
                  className="bg-[#1e1e1e] border border-transparent hover:border-[#2a2a2a] rounded-full px-2.5 py-1 text-[10px] text-white/40 hover:text-[#f5a623] transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleOptimize}
            disabled={!basicPrompt.trim() || loading}
            className="w-full bg-[#f5a623] text-[#0a0a0a] font-semibold py-2.5 rounded-lg hover:bg-[#ffb84d] disabled:opacity-40 shadow-md"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Optimizando...
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4 mr-2" />
                Optimizar con IA
              </>
            )}
          </Button>
        </div>

        {/* Right Column: Output result */}
        <div>
          <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2 block font-semibold">Prompt optimizado</label>
          <div className="bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl p-4 min-h-[180px] h-full flex flex-col justify-center relative overflow-hidden">
            <AnimatePresence mode="wait">
              {optimizedPrompt ? (
                <div className="h-full flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] text-[#f5a623] font-bold uppercase tracking-wider">Listo</span>
                    <div className="flex gap-1.5">
                      <button
                        onClick={handleCopy}
                        className="w-7 h-7 rounded-md bg-[#0a0a0a] border border-[#2a2a2a] hover:border-[#f5a623]/30 flex items-center justify-center text-white/40 hover:text-[#f5a623] transition-colors"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-[#f5a623]" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        onClick={() => setOptimizedPrompt(null)}
                        className="w-7 h-7 rounded-md bg-[#0a0a0a] border border-[#2a2a2a] hover:border-red-400/30 flex items-center justify-center text-white/40 hover:text-red-400 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#f5a623]/80 font-mono leading-relaxed">{optimizedPrompt}</p>
                </div>
              ) : (
                <div className="text-center py-8">
                  {loading ? (
                    <div className="relative w-12 h-12 mx-auto mb-3">
                      <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#f5a623]/30 animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Wand2 className="w-5 h-5 text-[#f5a623]" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full border border-dashed border-white/5 flex items-center justify-center mx-auto mb-3">
                      <Sparkles className="w-5 h-5 text-white/10" />
                    </div>
                  )}
                  <p className="text-xs text-white/40">
                    {loading ? 'Mejorando tu prompt...' : 'El prompt optimizado aparecerá aquí.'}
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
