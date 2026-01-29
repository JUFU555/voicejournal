export async function transcribeAudio(audioUri: string, apiKey: string): Promise<string> {
  const formData = new FormData();
  formData.append('model', 'whisper-1');
  formData.append('file', {
    uri: audioUri,
    name: 'voice.m4a',
    type: 'audio/m4a'
  } as any);

  const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`
    },
    body: formData
  });

  const payload = await response.json();
  return payload.text || '';
}
