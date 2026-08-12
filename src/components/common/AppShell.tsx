import React, { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { colors, layout } from '../../theme/colors';

interface AppShellProps {
  children: ReactNode;
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
}

/**
 * Full-bleed dark clinical shell.
 * Content fills the screen width; desktop caps around 800px with no light stripe.
 */
export function AppShell({
  children,
  edges = ['top', 'left', 'right', 'bottom'],
  style,
}: AppShellProps) {
  return (
    <View style={styles.canvas}>
      <SafeAreaView edges={edges} style={[styles.content, style]}>
        {children}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
    width: '100%',
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: layout.maxWidth,
    alignSelf: 'center',
    backgroundColor: colors.background,
  },
});
