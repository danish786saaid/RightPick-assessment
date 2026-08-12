import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors } from '../../theme/colors';

interface WaveformPlaceholderProps {
  /** Animate bars while recording. */
  active?: boolean;
  barCount?: number;
}

/**
 * Decorative waveform bars — placeholder until real metering
 * (`recording.getStatusAsync().metering`) drives bar heights.
 *
 * TODO (audio): map expo-av metering dB values → bar scale.
 */
export function WaveformPlaceholder({
  active = false,
  barCount = 24,
}: WaveformPlaceholderProps) {
  const anims = useMemo(
    () => Array.from({ length: barCount }, () => new Animated.Value(0.25)),
    [barCount]
  );
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    loopRef.current?.stop();

    if (!active) {
      anims.forEach((a) => a.setValue(0.22));
      return;
    }

    const animations = anims.map((anim, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 0.35 + ((i * 17) % 55) / 100,
            duration: 280 + (i % 5) * 70,
            useNativeDriver: false,
          }),
          Animated.timing(anim, {
            toValue: 0.2 + ((i * 11) % 30) / 100,
            duration: 280 + (i % 4) * 60,
            useNativeDriver: false,
          }),
        ])
      )
    );

    loopRef.current = Animated.parallel(animations);
    loopRef.current.start();

    return () => loopRef.current?.stop();
  }, [active, anims]);

  return (
    <View style={styles.row} accessibilityLabel="Audio waveform placeholder">
      {anims.map((anim, index) => (
        <Animated.View
          key={index}
          style={[
            styles.bar,
            {
              backgroundColor: active ? colors.primaryLight : colors.border,
              height: anim.interpolate({
                inputRange: [0, 1],
                outputRange: [8, 56],
              }),
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  bar: {
    width: 5,
    borderRadius: 3,
  },
});
