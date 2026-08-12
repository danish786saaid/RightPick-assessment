/**
 * RightPick design tokens — calm clinical palette for rehab assessment UI.
 * Swap or extend these when aligning with a final brand system.
 */
export const colors = {
  // Brand / primary actions
  primary: '#0F766E',
  primaryDark: '#0D5C56',
  primaryLight: '#14B8A6',
  primaryMuted: '#CCFBF1',

  // Surfaces
  background: '#F0F7F6',
  backgroundAlt: '#E2EEEC',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',

  // Text
  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textOnPrimary: '#FFFFFF',

  // Feedback
  success: '#059669',
  successMuted: '#D1FAE5',
  warning: '#D97706',
  warningMuted: '#FEF3C7',
  danger: '#E11D48',
  dangerMuted: '#FFE4E6',

  // UI chrome
  border: '#CBD5E1',
  overlay: 'rgba(15, 23, 42, 0.55)',
  cameraDim: 'rgba(15, 23, 42, 0.65)',
  recording: '#E11D48',
} as const;

export type ColorToken = keyof typeof colors;
