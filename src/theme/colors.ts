/**
 * Dark clinical healthcare theme — deep navy surfaces with teal accents.
 */
export const colors = {
  // Accent teal
  primary: '#00B4D8',
  primaryDark: '#0096C7',
  primaryLight: '#48CAE4',
  primaryMuted: 'rgba(0, 180, 216, 0.16)',
  primaryGlow: 'rgba(72, 202, 228, 0.35)',

  // Surfaces (dark medical)
  canvas: '#0B132B',
  background: '#0B132B',
  backgroundAlt: '#141C33',
  surface: '#1C2541',
  surfaceElevated: '#243056',

  // Text
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  textOnPrimary: '#0B132B',

  // Feedback
  success: '#34D399',
  successMuted: 'rgba(52, 211, 153, 0.16)',
  warning: '#FBBF24',
  warningMuted: 'rgba(251, 191, 36, 0.16)',
  danger: '#FB7185',
  dangerMuted: 'rgba(251, 113, 133, 0.16)',

  // UI chrome
  border: 'rgba(148, 163, 184, 0.18)',
  borderStrong: 'rgba(148, 163, 184, 0.28)',
  overlay: 'rgba(11, 19, 43, 0.72)',
  cameraDim: 'rgba(11, 19, 43, 0.68)',
  recording: '#FB7185',
  recordingGlow: 'rgba(251, 113, 133, 0.4)',
  shadow: 'rgba(0, 0, 0, 0.35)',
} as const;

/** Full-bleed responsive layout; capped on very wide desktops. */
export const layout = {
  maxWidth: 800,
  radius: 20,
  radiusLg: 28,
  screenPadding: 24,
  cameraHeight: 420,
} as const;

export type ColorToken = keyof typeof colors;
