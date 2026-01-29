import React, { useEffect, useState } from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { getEntryById } from '../services/storage';
import { JournalEntry } from '../types';
import MoodBadge from '../components/MoodBadge';

interface EntryRouteParams {
  id: string;
}

export default function EntryScreen() {
  const route = useRoute<RouteProp<Record<string, EntryRouteParams>, string>>();
  const [entry, setEntry] = useState<JournalEntry | null>(null);

  useEffect(() => {
    const load = async () => {
      const loaded = await getEntryById(route.params?.id);
      if (loaded) setEntry(loaded);
    };
    load();
  }, [route.params?.id]);

  if (!entry) {
    return (
      <View style={styles.center}>
        <Text style={styles.empty}>Entry not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.date}>{new Date(entry.date).toLocaleDateString()}</Text>
      <MoodBadge mood={entry.structured.mood} />
      <Text style={styles.sectionTitle}>Highlights</Text>
      {entry.structured.highlights.map((item, index) => (
        <Text key={index} style={styles.bullet}>• {item}</Text>
      ))}
      <Text style={styles.sectionTitle}>Gratitude</Text>
      <Text style={styles.body}>{entry.structured.gratitude}</Text>
      <Text style={styles.sectionTitle}>Reflection</Text>
      <Text style={styles.body}>{entry.structured.reflection}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#F8FAFC'
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  empty: {
    color: '#94A3B8'
  },
  date: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8
  },
  sectionTitle: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A'
  },
  bullet: {
    marginTop: 6,
    color: '#1E293B'
  },
  body: {
    marginTop: 8,
    color: '#1E293B'
  }
});
