import type { ExportPlatform } from './types';
import { exportPlatforms } from './data';

export function formatForPlatform(prompt: string, negativePrompt: string, platformId: string): string {
  switch (platformId) {
    case 'midjourney':
      return `${prompt} --ar 4:5 --style raw --v 6 --no ${negativePrompt}`;

    case 'dalle':
      return prompt.replace(/\.$/, '');

    case 'flux':
      return prompt;

    case 'stable-diffusion':
      return `PROMPT:\n${prompt}\n\nNEGATIVE:\n${negativePrompt}`;

    case 'leonardo':
      return `${prompt}\n\nNegative: ${negativePrompt}`;

    case 'generic':
    default:
      return prompt;
  }
}

export { exportPlatforms };
