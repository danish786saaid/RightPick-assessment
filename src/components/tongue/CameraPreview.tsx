import React, { forwardRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType } from 'expo-camera';
import { Ionicons } from '@expo/vector-icons';
import { colors, layout } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { useI18n } from '../../i18n/LanguageContext';
import { PrimaryButton } from '../common/PrimaryButton';

interface CameraPreviewProps {
  facing?: CameraType;
  active?: boolean;
  onPermissionChange?: (granted: boolean) => void;
}

/**
 * Live camera preview with floating permission card over dimmed backdrop.
 */
export const CameraPreview = forwardRef<CameraView, CameraPreviewProps>(
  function CameraPreview(
    { facing = 'front', active = true, onPermissionChange },
    ref
  ) {
    const [permission, requestPermission] = useCameraPermissions();
    const { t } = useI18n();

    React.useEffect(() => {
      if (permission) {
        onPermissionChange?.(permission.granted);
      }
    }, [permission, onPermissionChange]);

    const checking = !permission;
    const denied = permission && !permission.granted;

    return (
      <View style={styles.container}>
        {permission?.granted && active ? (
          <CameraView
            ref={ref}
            style={StyleSheet.absoluteFill}
            facing={facing}
            mirror={facing === 'front'}
            mode="picture"
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, styles.placeholder]}>
            <Ionicons
              name="camera-outline"
              size={52}
              color="rgba(72, 202, 228, 0.35)"
            />
          </View>
        )}

        {(checking || denied) && (
          <View style={styles.permissionLayer}>
            <View style={styles.blurBackdrop} />
            <View style={styles.permissionCard}>
              <View style={styles.permissionIcon}>
                <Ionicons
                  name="videocam-outline"
                  size={28}
                  color={colors.primaryLight}
                />
              </View>
              <Text style={styles.permissionTitle}>
                {checking ? t('cameraChecking') : t('cameraModalTitle')}
              </Text>
              <Text style={styles.permissionBody}>
                {checking ? t('cameraCheckingDesc') : t('cameraModalDesc')}
              </Text>
              {denied ? (
                <PrimaryButton
                  label={t('grantCameraAccess')}
                  onPress={requestPermission}
                  accessibilityHint={t('grantCameraAccess')}
                  style={styles.permissionCta}
                />
              ) : null}
            </View>
          </View>
        )}

        {permission?.granted && !active ? (
          <View style={[StyleSheet.absoluteFill, styles.paused]}>
            <Text style={styles.pausedText}>{t('cameraPaused')}</Text>
          </View>
        ) : null}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070D1C',
    overflow: 'hidden',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#070D1C',
  },
  permissionLayer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    zIndex: 20,
  },
  blurBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.overlay,
  },
  permissionCard: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: colors.surface,
    borderRadius: layout.radius,
    padding: 22,
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  permissionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(72, 202, 228, 0.35)',
  },
  permissionTitle: {
    ...typography.subtitle,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  permissionBody: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  permissionCta: {
    alignSelf: 'stretch',
    marginTop: 8,
  },
  paused: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.overlay,
  },
  pausedText: {
    ...typography.subtitle,
    color: colors.text,
  },
});
