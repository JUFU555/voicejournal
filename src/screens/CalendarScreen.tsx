import React, { useCallback, useState } from 'react';
import { Calendar, DateData } from 'react-native-calendars';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getEntries } from '../services/storage';
import { JournalEntry } from '../types';
import EntryCard from '../components/EntryCard';
import StreakCounter from '../components/StreakCounter';

function calculateStreak(entries: JournalEntry[]): number {
  const dates = entries.map((entry) => new Date(entry.date).toDateString());
  const uniqueDates = Array.from(new Set(dates)).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
  let streak = 0;
  let currentDate = new Date();

  for (const dateString of uniqueDates) {
    const compare = new Date(dateString);
    if (compare.toDateString() === currentDate.toDateString()) {
      streak += 1;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

export default function CalendarScreen() {
  const navigation = useNavigation();
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const loadEntries = useCallback(async () => {
    const data = await getEntries();
    setEntries(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadEntries();
    }, [loadEntries])
  );

  const markedDates = entries.reduce((acc, entry) => {
    const dateKey = entry.date.split('T')[0];
    acc[dateKey] = { marked: true, dotColor: '#DC2626' };
    return acc;
  }, {} as Record<string, any>);

  const filtered = selectedDate
    ? entries.filter((entry) => entry.date.startsWith(selectedDate))
    : entries;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 120 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Entries</Text>
        <StreakCounter streak={calculateStreak(entries)} />
      </View>
      <Calendar
        markedDates={markedDates}
        onDayPress={(day: DateData) => setSelectedDate(day.dateString)}
        theme={{
          todayTextColor: '#DC2626',
          arrowColor: '#DC2626',
          textDayFontWeight: '600',
          textMonthFontWeight: '700'
        }}
      />
      <View style={styles.list}>
        {filtered.length === 0 && <Text style={styles.empty}>No entries yet.</Text>}
        {filtered.map((entry) => (
          <EntryCard
            key={entry.id}
            entry={entry}
            onPress={() => navigation.navigate('Entry' as never, { id: entry.id } as never)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC'
  },
  header: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A'
  },
  list: {
    padding: 20
  },
  empty: {
    textAlign: 'center',
    color: '#94A3B8'
  }
});
