import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useI18n } from '../../i18n/LanguageContext';

interface RecordButtonProps {
  isRecording: boolean;
  disabled?: boolean;
  onPress: () => void;
}

/**
 * Modern record control with smooth animated outer rings.
 */
export function RecordButton({ isRecording, disabled, onPress }: RecordButtonProps) {
  const pulse = useRef(new Animated.Value(1)).current;
  const ring = useRef(new Animated.Value(0)).current;
  const { t } = useI18n();

  useEffect(() => {
    if (!isRecording) {
      pulse.setValue(1);
      ring.setValue(0);
      return;
    }

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.08,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );

    const ringLoop = Animated.loop(
      Animated.timing(ring, {
        toValue: 1,
        duration: 1600,
        useNativeDriver: true,
      })
    );

    pulseLoop.start();
    ringLoop.start();
    return () => {
      pulseLoop.stop();
      ringLoop.stop();
    };
  }, [isRecording, pulse, ring]);

  const expandingScale = ring.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.55],
  });
  const expandingOpacity = ring.interpolate({
    inputRange: [0, 1],
    outputRange: [0.55, 0],
  });

  return (
    <View style={styles.wrap}>
      <View style={styles.stage}>
        {isRecording ? (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.expandRing,
              {
                opacity: expandingOpacity,
                transform: [{ scale: expandingScale }],
              },
            ]}
          />
        ) : null}

        <Animated.View
          style={[
            styles.outerRing,
            isRecording && styles.outerRingActive,
            { transform: [{ scale: pulse }] },
          ]}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              isRecording ? t('recordingTapStop') : t('tapToRecord')
            }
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
      </View>

      <Text style={[styles.caption, isRecording && styles.captionActive]}>
        {isRecording ? t('recordingTapStop') : t('tapToRecord')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: 14,
  },
  stage: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expandRing: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: colors.recording,
  },
  outerRing: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.backgroundAlt,
  },
  outerRingActive: {
    borderColor: colors.recording,
  },
  button: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIdle: {
    backgroundColor: colors.recording,
  },
  buttonRecording: {
    backgroundColor: colors.surfaceElevated,
    borderWidth: 2,
    borderColor: colors.recording,
  },
  inner: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.text,
  },
  innerStop: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: colors.recording,
  },
  caption: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  captionActive: {
    color: colors.recording,
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.45,
  },
});
