'use client';

import { useState } from 'react';
import { Copy, Check, Download, Loader2, Sparkles, Trash2, Clock, FileText, Ban, Layers, Share2, Play } from 'lucide-react';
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
  hasSelections: boolean;
  onSave: () => void;
  onLoadHistory: (entry: HistoryEntry) => void;
  onDeleteHistory: (id: string) => void;
  onClearHistory: () => void;
  onGenerateAiVariations: (variations: string[]) => void;
}

const tabs = [
  { id: 'prompt', label: 'Prompt', icon: FileText },
  { id: 'negative', label: 'Negativo', icon: Ban },
  { id: 'variations', label: 'Variaciones', icon: Layers },
  { id: 'export', label: 'Exportar', icon: Share2 },
  { id: 'history', label: 'Historial', icon: Clock },
];

export function PromptPreview({
  prompt, negativePrompt, variations, history, hasSelections,
  onSave, onLoadHistory, onDeleteHistory, onClearHistory, onGenerateAiVariations,
}: Props) {
  const [activeTab, setActiveTab] = useState('prompt');
  const [copied, setCopied] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState('midjourney');
  const [generatingAi, setGeneratingAi] = useState(false);

  const copy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
    toast.success('Copiado');
  };

  const handleDownload = () => {
    const content = `PROMPT PHOTO GENERATOR\n${'='.repeat(50)}\n\nTIMESTAMP: ${new Date().toISOString()}\n\nPROMPT:\n${prompt}\n\nNEGATIVE PROMPT:\n${negativePrompt}\n\nVARIATIONS:\n${variations.map((v, i) => `${i + 1}. ${v}`).join('\n\n')}\n`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `prompt-${Date.now()}.txt`; a.click();
    URL.revokeObjectURL(url); toast.success('Descargado');
  };

  const handleGenerateAi = async () => {
    setGeneratingAi(true);
    try {
      const res = await fetch('/api/generate-variations', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      if (!res.ok || data.error) { toast.error(data.error || 'Error'); return; }
      onGenerateAiVariations(data.variations); toast.success('Variaciones IA generadas');
    } catch { toast.error('Error de conexión'); } finally { setGeneratingAi(false); }
  };

  const exportText = formatForPlatform(prompt, negativePrompt, selectedPlatform);
  const promptWords = prompt.split(/\s+/).length;

  return (
    <div className="bg-[#141414] rounded-xl overflow-hidden border border-[#1a1a1a] sticky top-20">
      <div className="px-4 py-3 border-b border-[#1a1a1a] flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-[#f5a623]" />
        <h3 className="text-sm font-semibold text-white">Prompt Final</h3>
      </div>

      {/* Tabs pill */}
      <div className="flex gap-1 px-3 py-2 overflow-x-auto border-b border-[#1a1a1a]">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            data-active={activeTab === tab.id}
            className="pill-tab rounded-full px-3 py-1.5 text-[10px] font-medium text-white/40 whitespace-nowrap shrink-0">
            <tab.icon className="w-3 h-3 inline mr-1" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="p-4">
        {activeTab === 'prompt' && (
          <div>
            <ScrollArea className="h-[280px]">
              <p className={`text-[11px] font-mono leading-relaxed pr-2 ${hasSelections ? 'text-white/80' : 'text-white/30 italic'}`}>{prompt}</p>
            </ScrollArea>
            <div className="flex items-center gap-4 mt-3 mb-3 text-[9px] text-white/25 uppercase tracking-wider">
              <span>PASOS: <span className="text-[#f5a623]">{hasSelections ? promptWords : '—'}</span></span>
              <span>CFG: <span className="text-[#f5a623]">{hasSelections ? '7.5' : '—'}</span></span>
            </div>
            <div className="flex gap-2">
              <button onClick={() => hasSelections && copy(prompt, 'prompt')} disabled={!hasSelections} className="flex-1 bg-[#1e1e1e] rounded-lg py-2 text-xs text-white/50 hover:text-white hover:bg-[#2a2a2a] transition-colors inline-flex items-center justify-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed">
                {copied === 'prompt' ? <Check className="w-3.5 h-3.5 text-[#f5a623]" /> : <Copy className="w-3.5 h-3.5" />}
                Copiar
              </button>
              <button onClick={() => hasSelections && onSave()} disabled={!hasSelections} className="flex-1 bg-[#1e1e1e] rounded-lg py-2 text-xs text-white/50 hover:text-white hover:bg-[#2a2a2a] transition-colors inline-flex items-center justify-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed">
                <Clock className="w-3.5 h-3.5" /> Guardar
              </button>
              <button onClick={() => hasSelections && handleDownload()} disabled={!hasSelections} className="flex-1 bg-[#1e1e1e] rounded-lg py-2 text-xs text-white/50 hover:text-white hover:bg-[#2a2a2a] transition-colors inline-flex items-center justify-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed">
                <Download className="w-3.5 h-3.5" /> .txt
              </button>
            </div>
            <button disabled={!hasSelections} className="w-full mt-2 bg-[#f5a623] text-[#0a0a0a] font-semibold rounded-lg py-2.5 text-xs hover:bg-[#ffb84d] transition-colors inline-flex items-center justify-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-[#f5a623]">
              <Play className="w-3.5 h-3.5" />
              Generar
            </button>
          </div>
        )}

        {activeTab === 'negative' && (
          <div>
            <ScrollArea className="h-[320px]">
              <p className="text-[11px] text-red-400/60 font-mono leading-relaxed pr-2">{negativePrompt}</p>
            </ScrollArea>
            <button onClick={() => copy(negativePrompt, 'negative')} className="w-full mt-3 bg-[#1e1e1e] rounded-lg py-2 text-xs text-white/50 hover:text-white hover:bg-[#2a2a2a] transition-colors inline-flex items-center justify-center gap-1.5">
              {copied === 'negative' ? <Check className="w-3.5 h-3.5 text-[#f5a623]" /> : <Copy className="w-3.5 h-3.5" />}
              Copiar prompt negativo
            </button>
          </div>
        )}

        {activeTab === 'variations' && (
          <div>
            <ScrollArea className="h-[280px]">
              <div className="space-y-2 pr-2">
                {variations.map((v, i) => (
                  <div key={i} className="bg-[#1e1e1e] rounded-lg p-2.5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[9px] text-white/25 uppercase">{i < 5 ? `Variación ${i + 1}` : `IA ${i - 4}`}</span>
                      <button onClick={() => copy(v, `var-${i}`)} className="text-white/20 hover:text-[#f5a623]">
                        {copied === `var-${i}` ? <Check className="w-3 h-3 text-[#f5a623]" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <p className="text-[10px] text-white/40 font-mono leading-relaxed">{v.substring(0, 150)}...</p>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <button onClick={handleGenerateAi} disabled={generatingAi}
              className="w-full mt-3 bg-[#1e1e1e] rounded-lg py-2 text-xs text-white/50 hover:text-[#f5a623] hover:bg-[#f5a623]/5 transition-colors inline-flex items-center justify-center gap-1.5 disabled:opacity-40">
              {generatingAi ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Generando...</> : <><Sparkles className="w-3.5 h-3.5" /> Generar 3 variaciones IA</>}
            </button>
          </div>
        )}

        {activeTab === 'export' && (
          <div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {exportPlatforms.map((p) => (
                <button key={p.id} onClick={() => setSelectedPlatform(p.id)}
                  className={`option-chip rounded-lg px-2.5 py-1.5 text-[10px] text-white/40 ${selectedPlatform === p.id ? 'selected' : ''}`}>
                  {p.icon} {p.name}
                </button>
              ))}
            </div>
            <ScrollArea className="h-[220px]">
              <p className="text-[11px] text-white/80 font-mono leading-relaxed pr-2 whitespace-pre-wrap">{exportText}</p>
            </ScrollArea>
            <button onClick={() => copy(exportText, 'export')} className="w-full mt-3 bg-[#1e1e1e] rounded-lg py-2 text-xs text-white/50 hover:text-white hover:bg-[#2a2a2a] transition-colors inline-flex items-center justify-center gap-1.5">
              {copied === 'export' ? <Check className="w-3.5 h-3.5 text-[#f5a623]" /> : <Copy className="w-3.5 h-3.5" />}
              Copiar formato
            </button>
          </div>
        )}

        {activeTab === 'history' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] text-white/25 uppercase tracking-wider">{history.length} guardados</span>
              {history.length > 0 && (
                <button onClick={onClearHistory} className="text-[10px] text-red-400/40 hover:text-red-400 inline-flex items-center gap-1">
                  <Trash2 className="w-3 h-3" /> Limpiar
                </button>
              )}
            </div>
            <ScrollArea className="h-[280px]">
              {history.length === 0 ? (
                <div className="text-center py-8">
                  <Clock className="w-8 h-8 text-white/10 mx-auto mb-2" />
                  <p className="text-xs text-white/25">Sin prompts guardados</p>
                </div>
              ) : (
                <div className="space-y-2 pr-2">
                  {history.map((entry) => (
                    <div key={entry.id} className="bg-[#1e1e1e] rounded-lg p-2.5">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[9px] text-white/25">{new Date(entry.timestamp).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })}</span>
                        <div className="flex gap-1">
                          <button onClick={() => onLoadHistory(entry)} className="text-white/20 hover:text-[#f5a623]"><FileText className="w-3 h-3" /></button>
                          <button onClick={() => onDeleteHistory(entry.id)} className="text-white/20 hover:text-red-400"><Trash2 className="w-3 h-3" /></button>
                        </div>
                      </div>
                      <p className="text-[10px] text-white/40 font-mono">{entry.prompt.substring(0, 120)}...</p>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </div>
        )}
      </div>
    </div>
  );
}
