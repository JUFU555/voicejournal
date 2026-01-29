# VoiceJournal

VoiceJournal turns short voice notes into structured journal entries with mood, highlights, gratitude, and reflection.

## Features
- 60s voice recording with animated button
- Whisper transcription
- GPT structured journal output
- Calendar view with streak counter
- Local-first storage

## Tech Stack
- React Native (Expo SDK 52)
- TypeScript
- Expo AV
- OpenAI APIs (Whisper + GPT-4o-mini)

## Quick Start
```bash
npm install
npm run start
```

### Environment
Set your OpenAI key in Expo:
```
EXPO_PUBLIC_OPENAI_API_KEY=your_openai_key
```

## How It Works
1. Tap record and speak about your day
2. Audio transcribes with Whisper
3. GPT structures the entry into mood, highlights, gratitude, reflection
4. Entries show in calendar + streak tracker

## Notes
- Uses local storage for entries.
- Requires internet access for OpenAI API calls.
