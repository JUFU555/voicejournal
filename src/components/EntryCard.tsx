import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { JournalEntry } from '../types';
import MoodBadge from './MoodBadge';

interface EntryCardProps {
  entry: JournalEntry;
  onPress: () => void;
}

export default function EntryCard({ entry, onPress }: EntryCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.date}>{new Date(entry.date).toLocaleDateString()}</Text>
        <MoodBadge mood={entry.structured.mood} />
      </View>
      <Text style={styles.reflection} numberOfLines={2}>
        {entry.structured.reflection}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  date: {
    color: '#64748B',
    fontWeight: '600'
  },
  reflection: {
    marginTop: 8,
    color: '#0F172A',
    fontSize: 16
  }
});
