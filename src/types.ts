export interface JournalEntry {
  id: string;
  date: string;
  audioUri: string;
  transcript: string;
  structured: {
    mood: string;
    highlights: string[];
    gratitude: string;
    reflection: string;
  };
}
