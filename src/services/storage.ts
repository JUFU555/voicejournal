import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntry } from '../types';

const STORAGE_KEY = 'voicejournal.entries';

export async function getEntries(): Promise<JournalEntry[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as JournalEntry[];
  } catch {
    return [];
  }
}

export async function saveEntry(entry: JournalEntry): Promise<void> {
  const existing = await getEntries();
  const next = [entry, ...existing];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export async function getEntryById(id: string): Promise<JournalEntry | undefined> {
  const entries = await getEntries();
  return entries.find((entry) => entry.id === id);
}
