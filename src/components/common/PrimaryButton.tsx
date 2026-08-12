import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: ButtonVariant;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
}

/**
 * Shared CTA used across assessment screens.
 * `loading` shows an inline spinner and disables press.
 */
export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  style,
  accessibilityHint,
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;
  const palette = VARIANT_STYLES[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: palette.bg, borderColor: palette.border },
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.text} />
      ) : (
        <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const VARIANT_STYLES: Record<
  ButtonVariant,
  { bg: string; text: string; border: string }
> = {
  primary: {
    bg: colors.primary,
    text: colors.textOnPrimary,
    border: colors.primary,
  },
  secondary: {
    bg: colors.primaryMuted,
    text: colors.primaryDark,
    border: colors.primaryMuted,
  },
  danger: {
    bg: colors.recording,
    text: colors.textOnPrimary,
    border: colors.recording,
  },
  ghost: {
    bg: 'transparent',
    text: colors.primary,
    border: colors.border,
  },
};

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.subtitle,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
});
