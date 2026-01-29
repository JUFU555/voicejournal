const SYSTEM_PROMPT = `You are a journal assistant. Given a raw voice transcript of someone talking about their day, create a structured journal entry with:
- mood (one word + emoji)
- highlights (2-3 bullet points)
- gratitude (1 thing)
- reflection (1-2 sentences, thoughtful)
Keep it warm and personal. Use first person. Return JSON only.`;

export interface StructuredEntry {
  mood: string;
  highlights: string[];
  gratitude: string;
  reflection: string;
}

export async function structureJournal(transcript: string, apiKey: string): Promise<StructuredEntry> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: transcript }
      ],
      temperature: 0.7
    })
  });

  const payload = await response.json();
  const content = payload.choices?.[0]?.message?.content || '{}';

  try {
    const parsed = JSON.parse(content);
    return {
      mood: parsed.mood || 'Calm 🙂',
      highlights: parsed.highlights || ['Took a mindful break'],
      gratitude: parsed.gratitude || 'Good health',
      reflection: parsed.reflection || 'I felt grounded today.'
    };
  } catch {
    return {
      mood: 'Calm 🙂',
      highlights: ['Took a mindful break'],
      gratitude: 'Good health',
      reflection: 'I felt grounded today.'
    };
  }
}
