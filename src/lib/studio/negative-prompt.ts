import type { StudioConfig } from './types';

const baseBlocks = [
  'low quality',
  'blurry',
  'distorted face',
  'bad anatomy',
  'extra fingers',
  'unnatural skin',
  'fake expression',
  'cartoon',
  'oversaturated colors',
  'washed out',
  'noise',
  'jpeg artifacts',
  'watermark',
  'signature',
  'text overlay',
  'cropped face',
  'deformed hands',
  'multiple people',
  'cluttered background',
  'harsh shadows on face',
];

export function generateNegativePrompt(config: StudioConfig): string {
  const blocks = [...baseBlocks];

  if (config.gender === 'female') {
    blocks.push('masculine features', 'facial hair');
  } else if (config.gender === 'male') {
    blocks.push('overly feminine features');
  }

  const style = config.styleId;
  if (style.includes('bw') || style.includes('black')) {
    const idx = blocks.indexOf('oversaturated colors');
    if (idx > -1) blocks.splice(idx, 1);
  }

  if (style.includes('cinematic') || style.includes('moody') || style.includes('low-key') || config.lighting === 'moody' || config.lighting === 'low-key') {
    blocks.push('flat lighting');
  }

  if (config.photoType === 'producto') {
    blocks.push('human in frame');
  }

  return blocks.join(', ');
}
