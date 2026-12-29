import React, { useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import {
  AppText,
  Badge,
  Button,
  Card,
  IconBadge,
  LanguageToggle,
} from '../components';
import { useTranslation } from '../translations';
import { colors, radius, shadows, spacing, typography } from '../theme';

function DiscoveryIllustration({ t }) {
  const items = [
    {
      icon: 'cash-outline',
      title: t('onboarding.slides.discovery.previewOneTitle'),
      tag: t('onboarding.slides.discovery.previewOneTag'),
      variant: 'wheat',
    },
    {
      icon: 'shield-checkmark-outline',
      title: t('onboarding.slides.discovery.previewTwoTitle'),
      tag: t('onboarding.slides.discovery.previewTwoTag'),
      variant: 'soft',
    },
    {
      icon: 'water-outline',
      title: t('onboarding.slides.discovery.previewThreeTitle'),
      tag: t('onboarding.slides.discovery.previewThreeTag'),
      variant: 'cream',
    },
  ];

  return (
    <View style={styles.illustrationCanvas}>
      <View style={styles.heroBubble}>
        <IconBadge name="compass" variant="primary" size="lg" round />
      </View>
      <View style={styles.previewStack}>
        {items.map((item) => (
          <Card key={item.icon} variant="elevated" padding="sm" style={styles.previewRow}>
            <IconBadge name={item.icon} variant="cream" size="sm" />
            <AppText variant="h3" style={styles.previewTitle} numberOfLines={1}>
              {item.title}
            </AppText>
            <Badge label={item.tag} variant={item.variant} />
          </Card>
        ))}
      </View>
    </View>
  );
}

function EligibilityIllustration({ t }) {
  const checks = [
    t('onboarding.slides.eligibility.checkOne'),
    t('onboarding.slides.eligibility.checkTwo'),
    t('onboarding.slides.eligibility.checkThree'),
  ];

  return (
    <View style={styles.illustrationCanvas}>
      <Card variant="elevated" padding="lg" style={styles.eligibilityCard}>
        <View style={styles.eligibilityHeader}>
          <IconBadge name="checkmark-done" variant="wheat" size="md" round />
          <Badge
            label={t('onboarding.slides.eligibility.matchBadge')}
            variant="terracotta"
            icon="sparkles"
          />
        </View>
        <View style={styles.checksList}>
          {checks.map((label) => (
            <View key={label} style={styles.checkItem}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <AppText variant="bodySmall" color={colors.soilBrown} style={styles.checkText}>
                {label}
              </AppText>
            </View>
          ))}
        </View>
      </Card>
    </View>
  );
}

function ComparisonIllustration({ t }) {
  return (
    <View style={styles.illustrationCanvas}>
      <View style={styles.compareRow}>
        <Card variant="accent" padding="md" style={styles.compareCard}>
          <IconBadge name="star" variant="wheat" size="sm" round style={styles.compareIcon} />
          <AppText variant="h3" color={colors.white}>
            {t('onboarding.slides.comparison.leftTitle')}
          </AppText>
          <View style={styles.compareMetric}>
            <AppText variant="h2" color={colors.goldenWheat}>
              {t('onboarding.slides.comparison.leftBenefit')}
            </AppText>
          </View>
          <Badge label={t('onboarding.slides.comparison.leftDocs')} variant="wheat" />
        </Card>

        <Card variant="elevated" padding="md" style={styles.compareCard}>
          <IconBadge
            name="document-text"
            variant="cream"
            size="sm"
            round
            style={styles.compareIcon}
          />
          <AppText variant="h3" color={colors.soilBrown}>
            {t('onboarding.slides.comparison.rightTitle')}
          </AppText>
          <View style={styles.compareMetric}>
            <AppText variant="h2" color={colors.primary}>
              {t('onboarding.slides.comparison.rightBenefit')}
            </AppText>
          </View>
          <Badge label={t('onboarding.slides.comparison.rightDocs')} variant="cream" />
        </Card>
      </View>
    </View>
  );
}

export function OnboardingScreen({ onComplete }) {
  const { width } = useWindowDimensions();
  const { t } = useTranslation();
  const listRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = useMemo(
    () => [
      {
        key: 'discovery',
        badge: t('onboarding.slides.discovery.badge'),
        title: t('onboarding.slides.discovery.title'),
        description: t('onboarding.slides.discovery.description'),
        renderVisual: () => <DiscoveryIllustration t={t} />,
      },
      {
        key: 'eligibility',
        badge: t('onboarding.slides.eligibility.badge'),
        title: t('onboarding.slides.eligibility.title'),
        description: t('onboarding.slides.eligibility.description'),
        renderVisual: () => <EligibilityIllustration t={t} />,
      },
      {
        key: 'comparison',
        badge: t('onboarding.slides.comparison.badge'),
        title: t('onboarding.slides.comparison.title'),
        description: t('onboarding.slides.comparison.description'),
        renderVisual: () => <ComparisonIllustration t={t} />,
      },
    ],
    [t]
  );

  const isLastSlide = activeIndex === slides.length - 1;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems?.length > 0 && typeof viewableItems[0].index === 'number') {
      setActiveIndex(viewableItems[0].index);
    }
  }).current;

  const handleNext = () => {
    if (isLastSlide) {
      if (onComplete) {
        onComplete();
      }
      return;
    }
    const nextIndex = activeIndex + 1;
    listRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    setActiveIndex(nextIndex);
  };

  const handleSkip = () => {
    if (onComplete) {
      onComplete();
    }
  };

  const renderSlide = ({ item }) => (
    <View style={[styles.slide, { width }]}>
      <View style={styles.visualArea}>{item.renderVisual()}</View>
      <View style={styles.copyArea}>
        <Badge label={item.badge} variant="wheat" style={styles.stepBadge} />
        <AppText variant="display" align="center" style={styles.slideTitle}>
          {item.title}
        </AppText>
        <AppText
          variant="body"
          color={colors.textSecondary}
          align="center"
          style={styles.slideDescription}
        >
          {item.description}
        </AppText>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.topBar}>
        <LanguageToggle compact />
        {!isLastSlide ? (
          <Pressable
            onPress={handleSkip}
            hitSlop={10}
            style={styles.skipButton}
            accessibilityRole="button"
            accessibilityLabel={t('onboarding.skip')}
          >
            <AppText variant="h3" color={colors.primary}>
              {t('onboarding.skip')}
            </AppText>
          </Pressable>
        ) : (
          <View style={styles.skipPlaceholder} />
        )}
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={(item) => item.key}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        style={styles.list}
      />

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {slides.map((slide, index) => {
            const active = index === activeIndex;
            return (
              <Pressable
                key={slide.key}
                onPress={() => {
                  listRef.current?.scrollToIndex({ index, animated: true });
                  setActiveIndex(index);
                }}
                hitSlop={8}
                style={[styles.dot, active ? styles.activeDot : styles.inactiveDot]}
                accessibilityRole="tab"
                accessibilityLabel={t('onboarding.slidePosition', {
                  number: index + 1,
                  total: slides.length,
                })}
                accessibilityState={{ selected: active }}
              />
            );
          })}
        </View>

        <Button
          title={isLastSlide ? t('onboarding.getStarted') : t('onboarding.next')}
          variant="primary"
          size="lg"
          rightIcon={isLastSlide ? 'checkmark-circle' : 'arrow-forward'}
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
  },
  skipButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  skipPlaceholder: {
    width: 48,
  },
  list: {
    flex: 1,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  visualArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 260,
  },
  illustrationCanvas: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBubble: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.secondarySoft,
    borderWidth: 2,
    borderColor: colors.goldenWheat,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  previewStack: {
    width: '100%',
    gap: spacing.sm,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  previewTitle: {
    flex: 1,
  },
  eligibilityCard: {
    width: '100%',
  },
  eligibilityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  checksList: {
    gap: spacing.sm + 4,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  checkText: {
    flex: 1,
    fontWeight: typography.weights.semibold,
  },
  compareRow: {
    flexDirection: 'row',
    width: '100%',
    gap: spacing.sm + 2,
  },
  compareCard: {
    flex: 1,
    minHeight: 190,
    justifyContent: 'space-between',
  },
  compareIcon: {
    marginBottom: spacing.sm,
  },
  compareMetric: {
    marginVertical: spacing.sm,
  },
  copyArea: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
    maxWidth: 340,
    alignSelf: 'center',
  },
  stepBadge: {
    marginBottom: spacing.md,
  },
  slideTitle: {
    marginBottom: spacing.sm,
  },
  slideDescription: {
    lineHeight: 24,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.lg,
    gap: spacing.lg,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    height: 8,
    borderRadius: radius.pill,
  },
  activeDot: {
    width: 28,
    backgroundColor: colors.primary,
  },
  inactiveDot: {
    width: 8,
    backgroundColor: colors.border,
  },
});

export default OnboardingScreen;
