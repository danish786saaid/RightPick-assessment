import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

interface RecordButtonProps {
  isRecording: boolean;
  disabled?: boolean;
  onPress: () => void;
}

/**
 * Large record control with an active (pulsing) recording state.
 */
export function RecordButton({ isRecording, disabled, onPress }: RecordButtonProps) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!isRecording) {
      pulse.setValue(1);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.12,
          duration: 650,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 650,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isRecording, pulse]);

  return (
    <View style={styles.wrap}>
      <Animated.View
        style={[
          styles.halo,
          isRecording && { borderColor: colors.recording },
          { transform: [{ scale: pulse }] },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isRecording ? 'Stop recording' : 'Start recording'}
          accessibilityState={{ disabled, checked: isRecording }}
          disabled={disabled}
          onPress={onPress}
          style={({ pressed }) => [
            styles.button,
            isRecording ? styles.buttonRecording : styles.buttonIdle,
            pressed && !disabled && styles.pressed,
            disabled && styles.disabled,
          ]}
        >
          <View style={[styles.inner, isRecording && styles.innerStop]} />
        </Pressable>
      </Animated.View>
      <Text style={styles.caption}>
        {isRecording ? 'Recording… tap to stop' : 'Tap to record'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 12,
  },
  halo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIdle: {
    backgroundColor: colors.recording,
  },
  buttonRecording: {
    backgroundColor: colors.primaryDark,
  },
  inner: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.textOnPrimary,
  },
  innerStop: {
    width: 22,
    height: 22,
    borderRadius: 4,
  },
  caption: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.45,
  },
});
