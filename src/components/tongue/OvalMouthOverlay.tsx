import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

interface OvalMouthOverlayProps {
  hint?: string;
  visible?: boolean;
}

/**
 * Centered face/mouth guide with subtle glowing dashed oval.
 */
export function OvalMouthOverlay({
  hint = 'Center your mouth inside the oval',
  visible = true,
}: OvalMouthOverlayProps) {
  if (!visible) return null;

  return (
    <View pointerEvents="none" style={styles.root}>
      <View style={styles.dimTop} />
      <View style={styles.midRow}>
        <View style={styles.dimSide} />
        <View style={styles.ovalSlot}>
          {/* Soft glow ring behind the guide */}
          <View style={styles.glowRing} />
          <View style={styles.oval}>
            <View style={styles.ovalDashed} />
          </View>
        </View>
        <View style={styles.dimSide} />
      </View>
      <View style={styles.dimBottom}>
        <View style={styles.hintChip}>
          <Text style={styles.hint}>{hint}</Text>
        </View>
      </View>
    </View>
  );
}

const OVAL_WIDTH = 190;
const OVAL_HEIGHT = 260;

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    zIndex: 5,
  },
  dimTop: {
    flex: 1,
    backgroundColor: colors.cameraDim,
  },
  midRow: {
    height: OVAL_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dimSide: {
    flex: 1,
    height: '100%',
    backgroundColor: colors.cameraDim,
  },
  ovalSlot: {
    width: OVAL_WIDTH,
    height: OVAL_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: OVAL_WIDTH + 18,
    height: OVAL_HEIGHT + 18,
    borderRadius: (OVAL_WIDTH + 18) / 2,
    backgroundColor: colors.primaryGlow,
    opacity: 0.55,
  },
  oval: {
    width: OVAL_WIDTH,
    height: OVAL_HEIGHT,
    borderRadius: OVAL_WIDTH / 2,
    borderWidth: 2,
    borderColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ovalDashed: {
    width: OVAL_WIDTH - 22,
    height: OVAL_HEIGHT - 34,
    borderRadius: (OVAL_WIDTH - 22) / 2,
    borderWidth: 1.5,
    borderColor: 'rgba(72, 202, 228, 0.75)',
    borderStyle: 'dashed',
  },
  dimBottom: {
    flex: 1,
    backgroundColor: colors.cameraDim,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 16,
  },
  hintChip: {
    backgroundColor: 'rgba(11, 19, 43, 0.7)',
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    maxWidth: '88%',
  },
  hint: {
    ...typography.caption,
    color: colors.text,
    textAlign: 'center',
  },
});
