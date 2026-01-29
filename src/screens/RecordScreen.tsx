import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Audio } from 'expo-av';
import RecordButton from '../components/RecordButton';
import { startRecording, stopRecording } from '../services/audio';
import { transcribeAudio } from '../services/transcribe';
import { structureJournal } from '../services/journalAI';
import { saveEntry } from '../services/storage';
import { JournalEntry } from '../types';

export default function RecordScreen() {
  const navigation = useNavigation();
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [processing, setProcessing] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (recording) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            handleStop();
            return 60;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [recording]);

  const handleStart = async () => {
    try {
      const rec = await startRecording();
      setRecording(rec);
      setSecondsLeft(60);
    } catch {
      Alert.alert('Recording failed', 'Please check microphone permissions.');
    }
  };

  const handleStop = async () => {
    if (!recording) return;
    try {
      setProcessing(true);
      const uri = await stopRecording(recording);
      setRecording(null);

      const apiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY || '';
      if (!apiKey) {
        Alert.alert('Missing API Key', 'Set EXPO_PUBLIC_OPENAI_API_KEY in your environment.');
        setProcessing(false);
        return;
      }

      const transcript = await transcribeAudio(uri, apiKey);
      const structured = await structureJournal(transcript, apiKey);

      const entry: JournalEntry = {
        id: `${Date.now()}`,
        date: new Date().toISOString(),
        audioUri: uri,
        transcript,
        structured
      };

      await saveEntry(entry);
      navigation.navigate('Entry' as never, { id: entry.id } as never);
    } catch (error) {
      Alert.alert('Processing failed', 'Unable to process recording.');
    } finally {
      setProcessing(false);
      setSecondsLeft(60);
    }
  };

  const handlePress = () => {
    if (recording) {
      handleStop();
    } else {
      handleStart();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VoiceJournal</Text>
      <Text style={styles.subtitle}>Talk through your day. We'll craft the journal for you.</Text>
      <View style={styles.timer}>
        <Text style={styles.timerText}>{secondsLeft}s</Text>
      </View>
      <RecordButton recording={!!recording} onPress={handlePress} />
      {processing && (
        <View style={styles.processing}>
          <ActivityIndicator color="#0F172A" />
          <Text style={styles.processingText}>Transcribing & structuring...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F8FAFC'
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A'
  },
  subtitle: {
    marginTop: 8,
    textAlign: 'center',
    color: '#64748B',
    marginBottom: 24
  },
  timer: {
    marginBottom: 16,
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 999
  },
  timerText: {
    fontWeight: '700',
    color: '#0F172A'
  },
  processing: {
    marginTop: 20,
    alignItems: 'center'
  },
  processingText: {
    marginTop: 8,
    color: '#64748B'
  }
});
