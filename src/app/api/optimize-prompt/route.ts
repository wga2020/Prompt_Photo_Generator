import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { basicPrompt, gender, age, profession } = await req.json();

    if (!basicPrompt) {
      return NextResponse.json({ error: 'No prompt provided' }, { status: 400 });
    }

    const ZAI = await import('z-ai-web-dev-sdk').then((m) => m.default);
    const zai = await ZAI.create();

    const contextParts: string[] = [];
    if (gender) contextParts.push(`gender: ${gender}`);
    if (age) contextParts.push(`age: ${age}`);
    if (profession) contextParts.push(`profession: ${profession}`);
    const context = contextParts.length > 0 ? `\n\nContext from user selections: ${contextParts.join(', ')}.` : '';

    const response = await zai.chat.completions.create({
      model: 'glm-5.2',
      messages: [
        {
          role: 'system',
          content: `You are an expert AI photography prompt engineer. Transform the user's basic prompt into a highly detailed professional photography prompt. Include: subject (age, gender, profession), wardrobe, pose, expression, environment, lighting, real camera model, lens, photography style, and quality modifiers. Return ONLY the prompt text, nothing else. The prompt must be in English.`,
        },
        {
          role: 'user',
          content: `Basic prompt: "${basicPrompt}"${context}\n\nCreate a professional photography prompt.`,
        },
      ],
      thinking: { type: 'disabled' },
    });

    const optimizedPrompt = response.choices[0]?.message?.content?.trim() || '';

    if (!optimizedPrompt) {
      return NextResponse.json({ error: 'No se pudo optimizar el prompt' }, { status: 500 });
    }

    return NextResponse.json({ prompt: optimizedPrompt });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error optimizing prompt';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
