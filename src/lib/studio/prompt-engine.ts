import { ageRanges, styles, environments, expressions, moods, qualities, cameras, lenses, cameraEffects, lightingSetups, poses, professions } from './data';
import type { StudioConfig } from './types';

export function generatePrompt(config: StudioConfig): string {
  const hasSelections = config.photoType || config.styleId || config.camera || config.lighting || config.pose;

  if (!hasSelections) {
    return 'Selecciona opciones en los módulos para generar tu prompt profesional.';
  }

  const style = styles.find((s) => s.id === config.styleId);
  const ageRange = ageRanges.find((a) => a.id === config.ageRange);
  const env = environments.find((e) => e.id === config.environment);
  const expr = expressions.find((e) => e.id === config.expression);
  const mood = moods.find((m) => m.id === config.mood);
  const quality = qualities.find((q) => q.id === config.quality);
  const camera = cameras.find((c) => c.id === config.camera);
  const lens = lenses.find((l) => l.id === config.lens);
  const effect = cameraEffects.find((e) => e.id === config.effect);
  const lighting = lightingSetups.find((l) => l.id === config.lighting);
  const pose = poses.find((p) => p.id === config.pose);
  const profession = professions.find((p) => p.id === config.profession);

  const age = ageRange?.value ?? 40;
  const genderWord = config.gender === 'female' ? 'woman' : config.gender === 'male' ? 'man' : 'person';
  const professionWord = profession?.labelEn ?? 'professional';

  let prompt = style?.promptTemplate ?? `Professional portrait of a ${age}-year-old ${genderWord}`;

  prompt = prompt.replace(/\{age\}/g, String(age));

  prompt = prompt.replace(/shot on [^,]+ with [^,]+ lens/g, '');
  prompt = prompt.replace(/shot on [^,]+/g, '');
  prompt = prompt.replace(/, ,/g, ',');

  if (camera || lens) {
    if (camera && lens) {
      prompt = `${prompt.trim().replace(/,+$/, '')}, shot on ${camera.name} with ${lens.focal} lens`;
    } else if (camera) {
      prompt = `${prompt.trim().replace(/,+$/, '')}, shot on ${camera.name}`;
    } else if (lens) {
      prompt = `${prompt.trim().replace(/,+$/, '')}, ${lens.focal} lens`;
    }
  }

  prompt = prompt.replace(/(natural window light|softbox studio lighting|Rembrandt lighting|golden hour lighting|soft diffused daylight|butterfly lighting|split lighting|moody low-key lighting|neon lighting|low key lighting|cinematic lighting|ambient blue lighting|warm natural window light|soft natural window light|warm cinematic lighting|stage spotlight|dramatic cinematic)[^,)]*/gi, '');
  if (lighting) {
    prompt = `${prompt.trim().replace(/,+$/, '').replace(/\s+,/g, ',')}, ${lighting.promptEn}`;
  }

  if (pose) {
    prompt = `${prompt.trim().replace(/,+$/, '')}, ${pose.promptEn}`;
  }

  if (expr) {
    prompt = `${prompt.trim().replace(/,+$/, '')}, ${expr.promptEn}`;
  }

  prompt = prompt.replace(/in a [^,]+(?:with[^,]*)?/gi, '');
  prompt = prompt.replace(/in an [^,]+(?:with[^,]*)?/gi, '');
  if (env) {
    prompt = `${prompt.trim().replace(/,+$/, '').replace(/\s+,/g, ',')}, in ${env.promptEn}`;
  }

  if (mood) {
    prompt = `${prompt.trim().replace(/,+$/, '')}, ${mood.promptEn}`;
  }

  if (effect) {
    prompt = `${prompt.trim().replace(/,+$/, '')}, ${effect.promptEn}`;
  }

  if (config.outfit.trim()) {
    prompt = prompt.replace(/wearing [^,]+/i, `wearing ${config.outfit.trim()}`);
  }

  if (config.preserveIdentity && config.referenceSummary) {
    prompt = `Based on reference image (${config.referenceSummary}), preserving facial identity and natural features. ${prompt}`;
  }

  if (profession && profession.id !== 'profesional') {
    prompt = `${prompt.trim().replace(/,+$/, '')}, ${professionWord} context`;
  }

  if (quality) {
    prompt = `${prompt.trim().replace(/,+$/, '')}, ${quality.modifiersEn}`;
  }

  if (config.notes.trim()) {
    prompt = `${prompt.trim().replace(/,+$/, '')}, ${config.notes.trim()}`;
  }

  prompt = prompt.replace(/\s+,/g, ',');
  prompt = prompt.replace(/,\s*,/g, ',');
  prompt = prompt.replace(/,\s*,/g, ',');
  prompt = prompt.replace(/\s+/g, ' ');
  prompt = prompt.replace(/^\s*,\s*/, '');
  prompt = prompt.replace(/\s*,\s*$/, '');
  prompt = prompt.trim();

  return prompt;
}

export function generateVariations(config: StudioConfig): string[] {
  const basePrompt = generatePrompt(config);
  const variations: string[] = [];

  const v1 = basePrompt
    .replace(/with \d+mm lens/g, 'with 50mm lens')
    .replace(/shot on [^,]+ with/g, 'shot on Canon 5D Mark IV with');
  variations.push(v1 + ', wider environmental framing showing more context and surroundings');

  const v2 = basePrompt
    .replace(/with \d+mm lens/g, 'with 85mm lens')
    .replace(/shot on [^,]+ with/g, 'shot on Canon EOS R5 with');
  variations.push(v2 + ', tight headshot centered on face and shoulders, shallow depth of field');

  const altLighting = lightingSetups.find((l) => l.id !== config.lighting);
  const v3 = basePrompt.replace(
    /(natural window light[^,]*|softbox studio lighting[^,]*|Rembrandt lighting[^,]*|golden hour lighting[^,]*|soft diffused daylight[^,]*|butterfly lighting[^,]*|split lighting[^,]*|moody low-key lighting[^,]*|neon lighting[^,]*|low key lighting[^,]*)/i,
    altLighting?.promptEn ?? 'softbox studio lighting'
  );
  variations.push(v3);

  const v4 = basePrompt.replace(/, (high resolution[^,]*|4K[^,]*|8K[^,]*|editorial quality[^,]*)/, '');
  variations.push('Black and white fine art version of the previous portrait, high contrast, dramatic shadows, classic film photography aesthetic, shot on Leica Q3, fine art photography');

  variations.push(basePrompt + ', cinematic teal and orange color grading, anamorphic look, film grain, blockbuster movie aesthetic');

  return variations;
}
