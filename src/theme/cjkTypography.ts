import { Platform, TextStyle } from 'react-native';
import type { Lang } from '../i18n/translations';

/**
 * CJK-safe weight / smoothing helpers.
 * Heavy weights (800/900) smear Traditional Chinese strokes on many fonts.
 */
const webSmoothing: TextStyle =
  Platform.OS === 'web'
    ? ({
        // React Native Web accepts these CSS font-smoothing props.
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      } as TextStyle)
    : {};

export function titleWeight(lang: Lang): TextStyle {
  return {
    fontWeight: lang === 'zh' ? '600' : '800',
    ...(lang === 'zh' ? webSmoothing : {}),
  };
}

export function headingWeight(lang: Lang): TextStyle {
  return {
    fontWeight: lang === 'zh' ? '600' : '700',
    ...(lang === 'zh' ? webSmoothing : {}),
  };
}

export function bodyWeight(lang: Lang): TextStyle {
  return {
    fontWeight: lang === 'zh' ? '400' : '400',
    ...(lang === 'zh' ? webSmoothing : {}),
  };
}

export function subtitleWeight(lang: Lang): TextStyle {
  return {
    fontWeight: lang === 'zh' ? '400' : '500',
    ...(lang === 'zh' ? webSmoothing : {}),
  };
}

export function labelWeight(lang: Lang): TextStyle {
  return {
    fontWeight: lang === 'zh' ? '600' : '600',
    ...(lang === 'zh' ? webSmoothing : {}),
  };
}
