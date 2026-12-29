import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../theme';
import { AppText } from './AppText';
import { Button } from './Button';
import { Card } from './Card';
import { IconBadge } from './IconBadge';

export function EmptyState({
  icon = 'search-outline',
  iconVariant = 'cream',
  title,
  description,
  actionLabel,
  onActionPress,
  style,
}) {
  return (
    <Card variant="cream" padding="lg" style={[styles.card, style]}>
      <IconBadge name={icon} variant={iconVariant} size="lg" round style={styles.icon} />
      {title ? (
        <AppText variant="h2" align="center" style={styles.title}>
          {title}
        </AppText>
      ) : null}
      {description ? (
        <AppText variant="bodySmall" align="center" style={styles.description}>
          {description}
        </AppText>
      ) : null}
      {actionLabel && onActionPress ? (
        <View style={styles.actionWrap}>
          <Button
            title={actionLabel}
            variant="primary"
            size="sm"
            fullWidth={false}
            onPress={onActionPress}
          />
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
  },
  icon: {
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: spacing.xs,
  },
  description: {
    maxWidth: 280,
  },
  actionWrap: {
    marginTop: spacing.md,
  },
});

export default EmptyState;
