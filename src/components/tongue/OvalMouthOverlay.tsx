import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

interface OvalMouthOverlayProps {
  /** Optional coaching text under the oval. */
  hint?: string;
}

/**
 * Semi-transparent mask with an oval cutout to guide mouth/tongue centering.
 *
 * Implementation note: we use a bordered oval on a dim overlay rather than
 * true SVG masking so this stays dependency-light. Swap for `react-native-svg`
 * Mask if you need a hard cutout later.
 */
export function OvalMouthOverlay({
  hint = 'Center your mouth inside the oval',
}: OvalMouthOverlayProps) {
  return (
    <View pointerEvents="none" style={styles.root}>
      <View style={styles.dimTop} />
      <View style={styles.midRow}>
        <View style={styles.dimSide} />
        <View style={styles.oval}>
          <View style={styles.ovalInnerGuide} />
        </View>
        <View style={styles.dimSide} />
      </View>
      <View style={styles.dimBottom}>
        <Text style={styles.hint}>{hint}</Text>
      </View>
    </View>
  );
}

const OVAL_WIDTH = 220;
const OVAL_HEIGHT = 300;

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
  },
  dimTop: {
    flex: 1,
    backgroundColor: colors.cameraDim,
  },
  midRow: {
    height: OVAL_HEIGHT,
    flexDirection: 'row',
  },
  dimSide: {
    flex: 1,
    backgroundColor: colors.cameraDim,
  },
  oval: {
    width: OVAL_WIDTH,
    height: OVAL_HEIGHT,
    borderRadius: OVAL_WIDTH / 2,
    borderWidth: 3,
    borderColor: colors.primaryLight,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ovalInnerGuide: {
    width: OVAL_WIDTH - 28,
    height: OVAL_HEIGHT - 40,
    borderRadius: (OVAL_WIDTH - 28) / 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    borderStyle: 'dashed',
  },
  dimBottom: {
    flex: 1.15,
    backgroundColor: colors.cameraDim,
    alignItems: 'center',
    paddingTop: 16,
  },
  hint: {
    ...typography.caption,
    color: colors.textOnPrimary,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});
