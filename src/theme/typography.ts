import { TextStyle } from 'react-native';

/**
 * Type scale — keep sizes consistent across assessment screens.
 */
export const typography = {
  hero: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.4,
    lineHeight: 34,
  } satisfies TextStyle,
  title: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 28,
  } satisfies TextStyle,
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
  } satisfies TextStyle,
  body: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 22,
  } satisfies TextStyle,
  caption: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  } satisfies TextStyle,
  label: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  } satisfies TextStyle,
} as const;
