'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Upload, Loader2, CheckCircle2, Scan } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { toast } from 'sonner';
import type { ImageAnalysis } from '@/lib/studio/types';

interface Props {
  onAnalysisComplete: (analysis: ImageAnalysis) => void;
}

export function ImageAnalyzer({ onAnalysisComplete }: Props) {
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ImageAnalysis | null>(null);
  const [preserveIdentity, setPreserveIdentity] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file.size > 8 * 1024 * 1024) {
      toast.error('La imagen es muy grande (máximo 8MB)');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageBase64(e.target?.result as string);
      setAnalysis(null);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!imageBase64) return;
    setAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64 }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        toast.error(data.error || 'Error al analizar la imagen');
        return;
      }
      setAnalysis(data.analysis);
      setPreserveIdentity(true);
      onAnalysisComplete(data.analysis);
      toast.success('Análisis facial completado');
    } catch {
      toast.error('Error de conexión');
    } finally {
      setAnalyzing(false);
    }
  };

  const fields = analysis ? [
    { label: 'Edad', value: analysis.age },
    { label: 'Género', value: analysis.gender },
    { label: 'Rasgos', value: analysis.facialFeatures },
    { label: 'Cabello', value: analysis.hair },
    { label: 'Vestuario', value: analysis.outfit },
    { label: 'Ángulo', value: analysis.angle },
    { label: 'Luz', value: analysis.lighting },
    { label: 'Fondo', value: analysis.background },
    { label: 'Expresión', value: analysis.expression },
  ] : [];

  return (
    <motion.div
      id="image-analyzer"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="module-card rounded-xl p-6 scroll-mt-20 border border-[#1a1a1a]"
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#141414] border border-[#f5a623]/30 text-[#f5a623] font-bold text-xs font-mono shrink-0">
          02
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white leading-tight">Analizador de Imagen de Referencia</h3>
          <p className="text-xs text-white/30 mt-1 leading-relaxed">
            Sube una foto y la IA extraerá edad, rasgos, vestuario, ángulo, luz y fondo para preservar la identidad.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Left Column: Image Upload */}
        <div>
          <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Imagen de referencia</label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="bg-[#1e1e1e] border border-dashed border-[#2a2a2a] rounded-xl p-6 cursor-pointer hover:border-[#f5a623]/30 transition-colors text-center aspect-[4/3] flex flex-col items-center justify-center relative overflow-hidden group"
          >
            {imageBase64 ? (
              <>
                <img src={imageBase64} alt="Referencia" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors flex flex-col items-center justify-center">
                  <Upload className="w-5 h-5 text-white/60 mb-1 group-hover:scale-110 transition-transform" />
                  <p className="text-xs text-white/80 font-medium">Cambiar imagen</p>
                </div>
              </>
            ) : (
              <div className="py-4">
                <div className="w-12 h-12 rounded-xl bg-[#f5a623]/10 flex items-center justify-center mx-auto mb-3 border border-[#f5a623]/10 group-hover:border-[#f5a623]/30 transition-colors">
                  <Upload className="w-5 h-5 text-[#f5a623] group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-xs font-semibold text-white/80">Haz clic para subir una imagen</p>
                <p className="text-[10px] text-white/25 mt-1.5 leading-relaxed">JPG, PNG, WebP · máx 8MB</p>
              </div>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
          />

          {imageBase64 && (
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="w-full mt-3 bg-[#f5a623] text-[#0a0a0a] rounded-lg py-2.5 text-xs font-semibold hover:bg-[#ffb84d] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-40"
            >
              {analyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Analizando...
                </>
              ) : (
                <>
                  <Scan className="w-4 h-4" />
                  Analizar con IA
                </>
              )}
            </button>
          )}
        </div>

        {/* Right Column: Analysis Result */}
        <div>
          <label className="text-[10px] text-white/30 uppercase tracking-wider mb-2.5 block font-semibold">Resultado del análisis</label>
          <div className="bg-[#1e1e1e] border border-[#2a2a2a] rounded-xl p-4 aspect-[4/3] flex flex-col justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              {analysis ? (
                <ScrollArea className="h-full pr-1">
                  <div className="grid grid-cols-3 gap-1.5">
                    {fields.map((f) => (
                      <div key={f.label} className="bg-[#141414] rounded-lg px-2 py-1">
                        <p className="text-[8px] text-white/25 uppercase font-semibold">{f.label}</p>
                        <p className="text-[10px] text-white/70 font-medium truncate mt-0.5">{f.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-[#141414] rounded-lg px-2.5 py-1.5 mt-2">
                    <p className="text-[8px] text-white/25 uppercase font-semibold mb-0.5">Summary</p>
                    <p className="text-[10px] text-[#f5a623]/80 italic font-medium leading-relaxed">{analysis.summary}</p>
                  </div>
                </ScrollArea>
              ) : (
                <div className="text-center py-6">
                  {analyzing ? (
                    <div className="relative w-14 h-14 mx-auto mb-3">
                      <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#f5a623]/30 animate-spin" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Scan className="w-6 h-6 text-[#f5a623]" />
                      </div>
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-full border-2 border-dashed border-white/5 flex items-center justify-center mx-auto mb-3">
                      <Scan className="w-5 h-5 text-white/10" />
                    </div>
                  )}
                  <p className="text-xs text-white/40">
                    {analyzing ? 'Procesando imagen...' : 'El resultado del análisis aparecerá aquí.'}
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {analysis && (
        <div className="mt-4 pt-3 border-t border-[#2a2a2a]/40 flex flex-col gap-1">
          <label className="text-[10px] text-white/30 uppercase tracking-wider mb-1 block font-semibold">Preservar identidad facial</label>
          <div className="flex items-start gap-2.5">
            <Checkbox
              id="preserve-id"
              checked={preserveIdentity}
              onCheckedChange={(c) => {
                setPreserveIdentity(c === true);
                if (c) onAnalysisComplete(analysis);
              }}
              className="mt-0.5"
            />
            <Label htmlFor="preserve-id" className="text-[11px] text-white/50 cursor-pointer leading-normal">
              Mantener rasgos faciales y características naturales en el prompt generado
            </Label>
          </div>
        </div>
      )}
    </motion.div>
  );
}
