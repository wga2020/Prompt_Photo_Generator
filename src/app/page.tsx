'use client';

import { useState, useCallback, useMemo } from 'react';
import { StudioHeader } from '@/components/studio/studio-header';
import { StudioHero } from '@/components/studio/studio-hero';
import { StudioFooter } from '@/components/studio/studio-footer';
import { PromptGenerator } from '@/components/studio/prompt-generator';
import { ImageAnalyzer } from '@/components/studio/image-analyzer';
import { CameraSimulator } from '@/components/studio/camera-simulator';
import { LightingDirector } from '@/components/studio/lighting-director';
import { PoseDirector } from '@/components/studio/pose-director';
import { PromptOptimizer } from '@/components/studio/prompt-optimizer';
import { PromptPreview } from '@/components/studio/prompt-preview';
import { generatePrompt, generateVariations } from '@/lib/studio/prompt-engine';
import { generateNegativePrompt } from '@/lib/studio/negative-prompt';
import { defaultConfig } from '@/lib/studio/data';
import type { StudioConfig, HistoryEntry, ImageAnalysis } from '@/lib/studio/types';

export default function Home() {
  const [config, setConfig] = useState<StudioConfig>({ ...defaultConfig });
  const [optimizedPrompt, setOptimizedPrompt] = useState<string | null>(null);
  const [aiVariations, setAiVariations] = useState<string[]>([]);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  const updateConfig = useCallback((partial: Partial<StudioConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...partial };
      if (partial.gender) {
        const genderStyles = next.gender === 'female'
          ? ['exec-woman', 'ceo-luxury-w', 'entrepreneur-w', 'linkedin-pro-w', 'doctor-w', 'lawyer-w', 'creative-w', 'professor-w', 'financial-w', 'tech-w', 'bw-w', 'magazine-w', 'outdoor-w', 'cinematic-w', 'minimal-w', 'author-w', 'coach-w', 'luxury-w', 'mature-w', 'futuristic-w']
          : ['exec-corporate', 'ceo-luxury', 'entrepreneur-startup', 'linkedin-pro-m', 'doctor-m', 'lawyer-m', 'creative-director', 'professor-m', 'financial-m', 'tech-founder-m', 'bw-m', 'magazine-m', 'outdoor-m', 'cinematic-m', 'minimal-m', 'author-m', 'speaker-m', 'luxury-entrepreneur-m', 'mature-m', 'futuristic-m'];
        if (!genderStyles.includes(next.styleId)) {
          next.styleId = genderStyles[0];
        }
      }
      return next;
    });
    setOptimizedPrompt(null);
    setAiVariations([]);
  }, []);

  const basePrompt = useMemo(() => generatePrompt(config), [config]);
  const negativePrompt = useMemo(() => generateNegativePrompt(config), [config]);
  const deterministicVariations = useMemo(() => generateVariations(config), [config]);

  const activePrompt = optimizedPrompt || basePrompt;
  const allVariations = [...deterministicVariations, ...aiVariations];
  const hasSelections = !!(config.photoType || config.styleId || config.camera || config.lighting || config.pose);

  const handleSaveToHistory = useCallback(() => {
    const entry: HistoryEntry = {
      id: crypto.randomUUID(),
      prompt: activePrompt,
      negativePrompt,
      config: { ...config },
      timestamp: new Date().toISOString(),
    };
    setHistory((prev) => [entry, ...prev].slice(0, 50));
  }, [activePrompt, negativePrompt, config]);

  const handleLoadFromHistory = useCallback((entry: HistoryEntry) => {
    setConfig(entry.config);
    setOptimizedPrompt(null);
    setAiVariations([]);
  }, []);

  const handleDeleteFromHistory = useCallback((id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const handleAnalysisComplete = useCallback((analysis: ImageAnalysis, preserve: boolean) => {
    updateConfig({
      preserveIdentity: preserve,
      referenceSummary: analysis.summary,
    });
  }, [updateConfig]);

  return (
    <div className="min-h-screen flex flex-col">
      <StudioHeader />
      <main className="flex-1">
        <StudioHero />

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
            <div className="space-y-6">
              <PromptGenerator config={config} updateConfig={updateConfig} />
              <ImageAnalyzer onAnalysisComplete={handleAnalysisComplete} />
              <CameraSimulator config={config} updateConfig={updateConfig} />
              <LightingDirector config={config} updateConfig={updateConfig} />
              <PoseDirector config={config} updateConfig={updateConfig} />
              <PromptOptimizer
                config={config}
                optimizedPrompt={optimizedPrompt}
                setOptimizedPrompt={setOptimizedPrompt}
              />
            </div>

            <div className="lg:sticky lg:top-20 lg:self-start">
              <PromptPreview
                prompt={activePrompt}
                negativePrompt={negativePrompt}
                variations={allVariations}
                history={history}
                hasSelections={hasSelections}
                onSave={handleSaveToHistory}
                onLoadHistory={handleLoadFromHistory}
                onDeleteHistory={handleDeleteFromHistory}
                onClearHistory={handleClearHistory}
                onGenerateAiVariations={setAiVariations}
              />
            </div>
          </div>
        </div>
      </main>
      <StudioFooter />
    </div>
  );
}
