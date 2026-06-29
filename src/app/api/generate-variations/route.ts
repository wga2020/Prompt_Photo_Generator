import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'No prompt provided' }, { status: 400 });
    }

    const ZAI = await import('z-ai-web-dev-sdk').then((m) => m.default);
    const zai = await ZAI.create();

    const response = await zai.chat.completions.create({
      model: 'glm-5.2',
      messages: [
        {
          role: 'system',
          content: `You are an expert AI photography prompt engineer. Generate 3 creative variations of the given photography prompt. Each variation should use a different camera, lens, and lighting setup while keeping the same subject and general style. Return ONLY a JSON array of 3 strings, each being a complete prompt. No markdown, no explanation, just the JSON array.`,
        },
        {
          role: 'user',
          content: `Original prompt: "${prompt}"\n\nGenerate 3 creative variations as a JSON array of strings.`,
        },
      ],
      thinking: { type: 'disabled' },
    });

    const content = response.choices[0]?.message?.content || '';
    const jsonMatch = content.match(/\[[\s\S]*\]/);

    let variations: string[] = [];
    if (jsonMatch) {
      variations = JSON.parse(jsonMatch[0]);
    } else {
      const lines = content.split('\n').filter((l: string) => l.trim().length > 20);
      variations = lines.slice(0, 3);
    }

    if (variations.length === 0) {
      return NextResponse.json({ error: 'No se pudieron generar variaciones' }, { status: 500 });
    }

    return NextResponse.json({ variations });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error generating variations';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
