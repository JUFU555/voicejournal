import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface RecordButtonProps {
  recording: boolean;
  onPress: () => void;
}

export default function RecordButton({ recording, onPress }: RecordButtonProps) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (recording) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1.15, duration: 700, useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: true })
        ])
      ).start();
    } else {
      pulse.stopAnimation();
      pulse.setValue(1);
    }
  }, [recording, pulse]);

  return (
    <View style={styles.wrapper}>
      <Animated.View style={[styles.pulse, { transform: [{ scale: pulse }] }]} />
      <TouchableOpacity style={[styles.button, recording && styles.buttonActive]} onPress={onPress}>
        <Text style={styles.text}>{recording ? 'Stop' : 'Record'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  pulse: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 999,
    backgroundColor: '#FCA5A5'
  },
  button: {
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonActive: {
    backgroundColor: '#991B1B'
  },
  text: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16
  }
});
