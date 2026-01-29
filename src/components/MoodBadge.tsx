import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface MoodBadgeProps {
  mood: string;
}

export default function MoodBadge({ mood }: MoodBadgeProps) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{mood}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999
  },
  text: {
    fontSize: 12,
    fontWeight: '600'
  }
});
