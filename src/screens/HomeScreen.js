import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PrimaryButton, ScreenContainer } from '../components';
import { appInfo, projectFolders } from '../data';
import { useTranslation } from '../translations';
import { colors, radius, spacing, typography } from '../theme';

export function HomeScreen({ navigation }) {
  const { t } = useTranslation();

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.iconBadge}>
            <Ionicons name="leaf" size={28} color={colors.white} />
          </View>
          <Text style={styles.title}>{t('home.welcome')}</Text>
          <Text style={styles.subtitle}>{t('home.subtitle')}</Text>
          <Text style={styles.meta}>
            {appInfo.name} v{appInfo.version}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>{t('home.structureTitle')}</Text>

        <View style={styles.folderList}>
          {projectFolders.map((folder) => (
            <View key={folder.key} style={styles.folderItem}>
              <Ionicons name="folder-outline" size={20} color={colors.primary} />
              <View style={styles.folderText}>
                <Text style={styles.folderLabel}>{folder.label}/</Text>
                <Text style={styles.folderDescription}>{folder.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <PrimaryButton
          title={t('home.openSettings')}
          onPress={() => navigation.navigate('Settings')}
          style={styles.button}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.lg,
  },
  iconBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: typography.sizes.md,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  meta: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
    color: colors.primary,
  },
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  folderList: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  folderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 4,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm + 4,
  },
  folderText: {
    flex: 1,
  },
  folderLabel: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  folderDescription: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  button: {
    marginTop: spacing.xs,
  },
});

export default HomeScreen;
