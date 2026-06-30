export interface PhotoType {
  id: string;
  label: string;
  description: string;
}

export interface AgeRange {
  id: string;
  label: string;
  value: number;
}

export interface Profession {
  id: string;
  label: string;
  labelEn: string;
}

export interface Environment {
  id: string;
  label: string;
  promptEn: string;
  icon: string;
}

export interface Expression {
  id: string;
  label: string;
  promptEn: string;
}

export interface Mood {
  id: string;
  label: string;
  promptEn: string;
}

export interface Quality {
  id: string;
  label: string;
  modifiersEn: string;
}

export interface StudioStyle {
  id: string;
  name: string;
  category: string;
  gender: 'male' | 'female';
  description: string;
  promptTemplate: string;
  camera: string;
  lens: string;
  lighting: string;
}

export interface Camera {
  id: string;
  name: string;
  sensor: string;
  resolution: string;
  features: string;
  useCases: string;
}

export interface Lens {
  id: string;
  focal: string;
  name: string;
  description: string;
  idealFor: string;
}

export interface CameraEffect {
  id: string;
  name: string;
  description: string;
  promptEn: string;
}

export interface LightingSetup {
  id: string;
  name: string;
  category: 'natural' | 'studio' | 'cinematic';
  description: string;
  promptEn: string;
  icon: string;
}

export interface Pose {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'universal';
  description: string;
  promptEn: string;
}

export interface ExportPlatform {
  id: string;
  name: string;
  format: string;
  hint: string;
  icon: string;
}

export interface ImageAnalysis {
  age: string;
  gender: string;
  facialFeatures: string;
  hair: string;
  outfit: string;
  angle: string;
  lighting: string;
  background: string;
  expression: string;
  summary: string;
}

export interface StudioConfig {
  photoType: string;
  gender: '' | 'male' | 'female' | 'neutral';
  ageRange: string;
  profession: string;
  outfit: string;
  environment: string;
  expression: string;
  mood: string;
  quality: string;
  notes: string;
  styleId: string;
  camera: string;
  lens: string;
  effect: string;
  lighting: string;
  pose: string;
  preserveIdentity: boolean;
  referenceSummary: string | null;
}

export interface HistoryEntry {
  id: string;
  prompt: string;
  negativePrompt: string;
  config: StudioConfig;
  timestamp: string;
}
