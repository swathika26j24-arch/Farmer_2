import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '../components';
import { appInfo } from '../data';
import { usePreferences } from '../services';
import { useTranslation } from '../translations';
import { colors, radius, shadows, spacing, typography } from '../theme';

export function SplashScreen({ onFinish }) {
  const { t } = useTranslation();
  const { settings } = usePreferences();
  const reduceMotion = Boolean(settings?.reduceMotion);

  const logoScale = useRef(new Animated.Value(0.65)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textTranslate = useRef(new Animated.Value(18)).current;
  const ringScale = useRef(new Animated.Value(0.85)).current;
  const progress = useRef(new Animated.Value(0)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (reduceMotion) {
      logoScale.setValue(1);
      logoOpacity.setValue(1);
      textOpacity.setValue(1);
      textTranslate.setValue(0);
      ringScale.setValue(1);
      progress.setValue(1);
      containerOpacity.setValue(1);

      const quickTimer = setTimeout(() => {
        if (onFinish) {
          onFinish();
        }
      }, 600);
      return () => clearTimeout(quickTimer);
    }

    Animated.sequence([
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 6,
          tension: 60,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(ringScale, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(textTranslate, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    Animated.timing(progress, {
      toValue: 1,
      duration: 1800,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 280,
        useNativeDriver: true,
      }).start(() => {
        if (onFinish) {
          onFinish();
        }
      });
    }, 1850);

    return () => clearTimeout(timer);
  }, [
    containerOpacity,
    logoOpacity,
    logoScale,
    onFinish,
    progress,
    reduceMotion,
    ringScale,
    textOpacity,
    textTranslate,
  ]);

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      <View style={styles.topAccentCircle} />
      <View style={styles.bottomAccentCircle} />

      <View style={styles.centerContent}>
        <Animated.View
          style={[
            styles.outerRing,
            {
              opacity: logoOpacity,
              transform: [{ scale: ringScale }],
            },
          ]}
        >
          <View style={styles.innerRing}>
            <Animated.View
              style={[
                styles.emblem,
                {
                  opacity: logoOpacity,
                  transform: [{ scale: logoScale }],
                },
              ]}
            >
              <Ionicons name="leaf" size={50} color={colors.primary} />
            </Animated.View>
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.textBlock,
            {
              opacity: textOpacity,
              transform: [{ translateY: textTranslate }],
            },
          ]}
        >
          <AppText variant="display" color={colors.white} align="center" style={styles.wordmark}>
            {appInfo.name}
          </AppText>
          <View style={styles.pillTag}>
            <AppText variant="caption" color={colors.soilBrown} style={styles.pillTagText}>
              {t('splash.subtitle')}
            </AppText>
          </View>
          <AppText
            variant="bodySmall"
            color={colors.harvestCream}
            align="center"
            style={styles.tagline}
          >
            {t('app.tagline')}
          </AppText>
        </Animated.View>
      </View>

      <View style={styles.footer}>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
        <AppText variant="caption" color={colors.harvestCream} style={styles.loadingText}>
          {t('splash.loading')}
        </AppText>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.xl,
    overflow: 'hidden',
  },
  topAccentCircle: {
    position: 'absolute',
    top: -110,
    right: -90,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.goldenWheat,
    opacity: 0.16,
  },
  bottomAccentCircle: {
    position: 'absolute',
    bottom: -140,
    left: -100,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: colors.harvestCream,
    opacity: 0.14,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  outerRing: {
    width: 176,
    height: 176,
    borderRadius: 88,
    backgroundColor: 'rgba(246, 232, 209, 0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  innerRing: {
    width: 138,
    height: 138,
    borderRadius: 69,
    backgroundColor: 'rgba(229, 182, 83, 0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblem: {
    width: 102,
    height: 102,
    borderRadius: 51,
    backgroundColor: colors.harvestCream,
    borderWidth: 3,
    borderColor: colors.goldenWheat,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.md,
  },
  textBlock: {
    alignItems: 'center',
    maxWidth: 300,
  },
  wordmark: {
    fontSize: 40,
    lineHeight: 46,
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
  },
  pillTag: {
    backgroundColor: colors.goldenWheat,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    marginBottom: spacing.md,
  },
  pillTagText: {
    fontWeight: typography.weights.bold,
    letterSpacing: 0.3,
  },
  tagline: {
    opacity: 0.92,
  },
  footer: {
    width: '100%',
    maxWidth: 220,
    alignItems: 'center',
    gap: spacing.sm,
  },
  progressTrack: {
    width: '100%',
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(246, 232, 209, 0.28)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.goldenWheat,
  },
  loadingText: {
    opacity: 0.85,
  },
});

export default SplashScreen;
