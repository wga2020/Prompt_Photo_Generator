'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Download, Loader2, Sparkles, Trash2, Clock, FileText, Ban, Layers, Share2 } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { exportPlatforms } from '@/lib/studio/data';
import { formatForPlatform } from '@/lib/studio/export-formats';
import { toast } from 'sonner';
import type { HistoryEntry } from '@/lib/studio/types';

interface Props {
  prompt: string;
  negativePrompt: string;
  variations: string[];
  history: HistoryEntry[];
  onSave: () => void;
  onLoadHistory: (entry: HistoryEntry) => void;
  onDeleteHistory: (id: string) => void;
  onClearHistory: () => void;
  onGenerateAiVariations: (variations: string[]) => void;
}

export function PromptPreview({
  prompt, negativePrompt, variations, history,
  onSave, onLoadHistory, onDeleteHistory, onClearHistory, onGenerateAiVariations,
}: Props) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedNegative, setCopiedNegative] = useState(false);
  const [copiedVariation, setCopiedVariation] = useState<number | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState('midjourney');
  const [copiedExport, setCopiedExport] = useState(false);
  const [generatingAi, setGeneratingAi] = useState(false);

  const copy = (text: string, setter: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 2000);
    toast.success('Copiado al portapapeles');
  };

  const handleDownload = () => {
    const content = `PROMPT PHOTO GENERATOR\n${'='.repeat(50)}\n\nTIMESTAMP: ${new Date().toISOString()}\n\nPROMPT:\n${prompt}\n\nNEGATIVE PROMPT:\n${negativePrompt}\n\nVARIATIONS:\n${variations.map((v, i) => `${i + 1}. ${v}`).join('\n\n')}\n`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prompt-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Prompt descargado');
  };

  const handleGenerateAi = async () => {
    setGeneratingAi(true);
    try {
      const res = await fetch('/api/generate-variations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        toast.error(data.error || 'Error al generar variaciones');
        return;
      }
      onGenerateAiVariations(data.variations);
      toast.success('Variaciones IA generadas');
    } catch {
      toast.error('Error de conexión');
    } finally {
      setGeneratingAi(false);
    }
  };

  const exportText = formatForPlatform(prompt, negativePrompt, selectedPlatform);

  return (
    <div className="studio-card rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-[#d4a017]" />
        <h3 className="text-sm font-semibold text-white/90">Prompt Preview</h3>
      </div>

      <Tabs defaultValue="prompt" className="w-full">
        <TabsList className="w-full justify-start rounded-none border-b border-white/5 bg-transparent p-0 h-auto">
          <TabsTrigger value="prompt" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#d4a017] data-[state=active]:bg-transparent px-3 py-2 text-[11px] text-white/50 data-[state=active]:text-[#f0c040]">
            <FileText className="w-3 h-3 mr-1" /> Prompt
          </TabsTrigger>
          <TabsTrigger value="negative" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#d4a017] data-[state=active]:bg-transparent px-3 py-2 text-[11px] text-white/50 data-[state=active]:text-[#f0c040]">
            <Ban className="w-3 h-3 mr-1" /> Negativo
          </TabsTrigger>
          <TabsTrigger value="variations" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#d4a017] data-[state=active]:bg-transparent px-3 py-2 text-[11px] text-white/50 data-[state=active]:text-[#f0c040]">
            <Layers className="w-3 h-3 mr-1" /> Variaciones
          </TabsTrigger>
          <TabsTrigger value="export" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#d4a017] data-[state=active]:bg-transparent px-3 py-2 text-[11px] text-white/50 data-[state=active]:text-[#f0c040]">
            <Share2 className="w-3 h-3 mr-1" /> Exportar
          </TabsTrigger>
          <TabsTrigger value="history" className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#d4a017] data-[state=active]:bg-transparent px-3 py-2 text-[11px] text-white/50 data-[state=active]:text-[#f0c040]">
            <Clock className="w-3 h-3 mr-1" /> Historial
          </TabsTrigger>
        </TabsList>

        {/* Tab: Prompt */}
        <TabsContent value="prompt" className="p-4 m-0">
          <ScrollArea className="h-[300px]">
            <p className="text-[11px] text-[#f0c040]/80 font-mono leading-relaxed pr-3">{prompt}</p>
          </ScrollArea>
          <div className="flex gap-2 mt-3">
            <button onClick={() => copy(prompt, setCopiedPrompt)} className="flex-1 glass rounded-lg py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-1.5">
              {copiedPrompt ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              Copiar
            </button>
            <button onClick={onSave} className="flex-1 glass rounded-lg py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-1.5">
              <Clock className="w-3.5 h-3.5" /> Guardar
            </button>
            <button onClick={handleDownload} className="flex-1 glass rounded-lg py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-1.5">
              <Download className="w-3.5 h-3.5" /> .txt
            </button>
          </div>
        </TabsContent>

        {/* Tab: Negativo */}
        <TabsContent value="negative" className="p-4 m-0">
          <ScrollArea className="h-[300px]">
            <p className="text-[11px] text-red-400/70 font-mono leading-relaxed pr-3">{negativePrompt}</p>
          </ScrollArea>
          <button onClick={() => copy(negativePrompt, setCopiedNegative)} className="w-full mt-3 glass rounded-lg py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-1.5">
            {copiedNegative ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
            Copiar prompt negativo
          </button>
        </TabsContent>

        {/* Tab: Variaciones */}
        <TabsContent value="variations" className="p-4 m-0">
          <ScrollArea className="h-[260px]">
            <div className="space-y-2 pr-3">
              {variations.map((v, i) => (
                <div key={i} className="glass rounded-lg p-2.5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] text-white/30 uppercase tracking-wider">
                      {i < 5 ? `Variación ${i + 1}` : `IA ${i - 4}`}
                    </span>
                    <button onClick={() => copy(v, () => setCopiedVariation(i))} className="text-white/30 hover:text-[#f0c040]">
                      {copiedVariation === i ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <p className="text-[10px] text-white/50 font-mono leading-relaxed">{v.substring(0, 150)}...</p>
                </div>
              ))}
            </div>
          </ScrollArea>
          <button
            onClick={handleGenerateAi}
            disabled={generatingAi}
            className="w-full mt-3 glass rounded-lg py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-1.5 disabled:opacity-40"
          >
            {generatingAi ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Generando...</> : <><Sparkles className="w-3.5 h-3.5" /> Generar 3 variaciones IA</>}
          </button>
        </TabsContent>

        {/* Tab: Exportar */}
        <TabsContent value="export" className="p-4 m-0">
          <div className="flex flex-wrap gap-1.5 mb-3">
            {exportPlatforms.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPlatform(p.id)}
                className={`glass rounded-lg px-2.5 py-1.5 text-[10px] text-white/50 ${selectedPlatform === p.id ? 'selected' : ''}`}
              >
                {p.icon} {p.name}
              </button>
            ))}
          </div>
          <ScrollArea className="h-[200px]">
            <p className="text-[11px] text-[#f0c040]/80 font-mono leading-relaxed pr-3 whitespace-pre-wrap">{exportText}</p>
          </ScrollArea>
          <div className="flex gap-2 mt-3">
            <button onClick={() => copy(exportText, setCopiedExport)} className="flex-1 glass rounded-lg py-2 text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors inline-flex items-center justify-center gap-1.5">
              {copiedExport ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              Copiar formato
            </button>
          </div>
        </TabsContent>

        {/* Tab: Historial */}
        <TabsContent value="history" className="p-4 m-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] text-white/30 uppercase tracking-wider">{history.length} guardados</span>
            {history.length > 0 && (
              <button onClick={onClearHistory} className="text-[10px] text-red-400/50 hover:text-red-400 inline-flex items-center gap-1">
                <Trash2 className="w-3 h-3" /> Limpiar
              </button>
            )}
          </div>
          <ScrollArea className="h-[260px]">
            {history.length === 0 ? (
              <div className="text-center py-8">
                <Clock className="w-8 h-8 text-white/10 mx-auto mb-2" />
                <p className="text-xs text-white/30">No hay prompts guardados</p>
              </div>
            ) : (
              <div className="space-y-2 pr-3">
                {history.map((entry) => (
                  <div key={entry.id} className="glass rounded-lg p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] text-white/30">{new Date(entry.timestamp).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })}</span>
                      <div className="flex gap-1">
                        <button onClick={() => onLoadHistory(entry)} className="text-white/30 hover:text-[#f0c040]">
                          <FileText className="w-3 h-3" />
                        </button>
                        <button onClick={() => onDeleteHistory(entry.id)} className="text-white/30 hover:text-red-400">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-[10px] text-white/50 font-mono">{entry.prompt.substring(0, 120)}...</p>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}
