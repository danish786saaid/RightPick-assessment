import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors } from '../../theme/colors';

interface WaveformPlaceholderProps {
  active?: boolean;
  barCount?: number;
}

/**
 * Modern teal waveform visualizer for the speech card.
 */
export function WaveformPlaceholder({
  active = false,
  barCount = 28,
}: WaveformPlaceholderProps) {
  const anims = useMemo(
    () => Array.from({ length: barCount }, () => new Animated.Value(0.22)),
    [barCount]
  );
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    loopRef.current?.stop();

    if (!active) {
      anims.forEach((a) => a.setValue(0.18));
      return;
    }

    const animations = anims.map((anim, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 0.4 + ((i * 19) % 55) / 100,
            duration: 260 + (i % 5) * 60,
            useNativeDriver: false,
          }),
          Animated.timing(anim, {
            toValue: 0.18 + ((i * 13) % 28) / 100,
            duration: 260 + (i % 4) * 55,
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
    <View style={styles.frame} accessibilityLabel="Audio waveform visualizer">
      <View style={styles.row}>
        {anims.map((anim, index) => (
          <Animated.View
            key={index}
            style={[
              styles.bar,
              {
                backgroundColor: active
                  ? colors.primaryLight
                  : 'rgba(72, 202, 228, 0.28)',
                height: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [8, 64],
                }),
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    height: 84,
    borderRadius: 16,
    backgroundColor: colors.backgroundAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  row: {
    height: 64,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  bar: {
    width: 4,
    borderRadius: 3,
  },
});
