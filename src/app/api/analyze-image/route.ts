import { NextRequest, NextResponse } from 'next/server';

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    const imageUrl = imageBase64.startsWith('data:')
      ? imageBase64
      : `data:image/jpeg;base64,${imageBase64}`;

    const ZAI = await import('z-ai-web-dev-sdk').then((m) => m.default);
    const zai = await ZAI.create();

    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await zai.chat.completions.create({
          model: 'glm-5v-turbo',
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: `You are an expert AI face analyzer. Analyze this image and provide a detailed JSON response (pure JSON, no markdown) with these fields:
{
  "age": "estimated age range like 40-50",
  "gender": "man/woman/neutral",
  "facialFeatures": "face shape, jawline, eyes, nose description",
  "hair": "color and style",
  "outfit": "detected clothing",
  "angle": "camera angle",
  "lighting": "type and direction of lighting",
  "background": "background description",
  "expression": "facial expression",
  "summary": "one-line summary for prompt use"
}`,
                },
                {
                  type: 'image_url',
                  image_url: { url: imageUrl },
                },
              ] as any,
            },
          ],
          thinking: { type: 'disabled' },
        });

        const content = response.choices[0]?.message?.content || '';
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const analysis = JSON.parse(jsonMatch[0]);
          return NextResponse.json({ analysis });
        }
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        if (attempt < 3) await new Promise((r) => setTimeout(r, attempt * 2000));
      }
    }

    return NextResponse.json(
      { error: lastError?.message || 'Error analyzing image' },
      { status: 500 }
    );
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error analyzing image';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
