'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Image as ImageIcon, Upload, Loader2, CheckCircle2 } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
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
      const result = e.target?.result as string;
      setImageBase64(result);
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

  const analysisFields = analysis ? [
    { label: 'Edad', value: analysis.age },
    { label: 'Género', value: analysis.gender },
    { label: 'Rasgos', value: analysis.facialFeatures },
    { label: 'Cabello', value: analysis.hair },
    { label: 'Vestuario', value: analysis.outfit },
    { label: 'Ángulo', value: analysis.angle },
    { label: 'Iluminación', value: analysis.lighting },
    { label: 'Fondo', value: analysis.background },
    { label: 'Expresión', value: analysis.expression },
  ] : [];

  return (
    <motion.div
      id="image-analyzer"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="studio-card rounded-xl p-4 scroll-mt-20"
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#d4a017]/10 flex items-center justify-center">
          <ImageIcon className="w-4 h-4 text-[#d4a017]" />
        </div>
        <h3 className="text-sm font-semibold text-white/90">Módulo 2 · Image Reference Analyzer</h3>
      </div>

      <div
        onClick={() => fileInputRef.current?.click()}
        className="glass rounded-lg p-4 border-dashed border-white/10 cursor-pointer hover:border-[#d4a017]/30 transition-colors text-center"
      >
        {imageBase64 ? (
          <div className="flex items-center gap-3">
            <img src={imageBase64} alt="Referencia" className="w-16 h-16 rounded-lg object-cover" />
            <div className="text-left flex-1">
              <p className="text-xs text-white/70">Imagen cargada</p>
              <p className="text-[10px] text-white/30">Clic para cambiar</p>
            </div>
          </div>
        ) : (
          <div className="py-4">
            <Upload className="w-6 h-6 text-white/20 mx-auto mb-2" />
            <p className="text-xs text-white/40">Arrastra o selecciona una imagen</p>
            <p className="text-[10px] text-white/25 mt-1">JPG, PNG, WebP (máx. 8MB)</p>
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
          className="w-full mt-2 glass rounded-lg px-4 py-2 text-xs text-white/70 hover:text-white hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-40"
        >
          {analyzing ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Analizando...</> : <><ImageIcon className="w-3.5 h-3.5" /> Analizar con IA</>}
        </button>
      )}

      {analysis && (
        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
            <p className="text-xs text-green-400 font-medium">Análisis completado</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {analysisFields.map((f) => (
              <div key={f.label} className="glass rounded-lg px-2.5 py-1.5">
                <p className="text-[9px] text-white/30 uppercase tracking-wider">{f.label}</p>
                <p className="text-[11px] text-white/70">{f.value}</p>
              </div>
            ))}
          </div>
          <div className="glass rounded-lg px-2.5 py-2 mt-2">
            <p className="text-[9px] text-white/30 uppercase tracking-wider mb-1">Summary</p>
            <p className="text-[11px] text-[#f0c040]/80 italic">{analysis.summary}</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Checkbox
              id="preserve-identity"
              checked={preserveIdentity}
              onCheckedChange={(checked) => {
                setPreserveIdentity(checked === true);
                if (checked) onAnalysisComplete(analysis);
              }}
            />
            <Label htmlFor="preserve-identity" className="text-xs text-white/60 cursor-pointer">
              Preservar identidad facial
            </Label>
          </div>
        </div>
      )}
    </motion.div>
  );
}
