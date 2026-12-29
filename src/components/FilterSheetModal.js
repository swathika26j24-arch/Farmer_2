import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadows, spacing } from '../theme';
import { AppText } from './AppText';
import { Button } from './Button';
import { Divider } from './Divider';
import { FilterChip } from './FilterChip';

function FilterSection({ title, options, selectedValue, onSelect, allLabel }) {
  return (
    <View style={styles.section}>
      <AppText variant="label" color={colors.soilBrown} style={styles.sectionTitle}>
        {title}
      </AppText>
      <View style={styles.chipWrap}>
        <FilterChip
          label={allLabel}
          active={selectedValue === null}
          onPress={() => onSelect(null)}
        />
        {options.map((option) => {
          const active = selectedValue === option.id;
          return (
            <FilterChip
              key={option.id}
              label={option.label}
              icon={option.icon}
              active={active}
              onPress={() => onSelect(active ? null : option.id)}
            />
          );
        })}
      </View>
    </View>
  );
}

export function FilterSheetModal({
  visible,
  onClose,
  title,
  closeLabel,
  allLabel,
  clearAllLabel,
  applyLabel,
  categoryTitle,
  stateTitle,
  benefitTypeTitle,
  governmentLevelTitle,
  categoryOptions,
  stateOptions,
  benefitTypeOptions,
  governmentLevelOptions,
  selectedCategory,
  selectedState,
  selectedBenefitType,
  selectedGovernmentLevel,
  onSelectCategory,
  onSelectState,
  onSelectBenefitType,
  onSelectGovernmentLevel,
  onClearAll,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable accessible={false} style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <AppText variant="h2">{title}</AppText>
            <Pressable
              onPress={onClose}
              hitSlop={10}
              style={styles.closeBtn}
              accessibilityRole="button"
              accessibilityLabel={closeLabel}
            >
              <Ionicons name="close" size={22} color={colors.soilBrown} />
            </Pressable>
          </View>
          <Divider />

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <FilterSection
              title={categoryTitle}
              options={categoryOptions}
              selectedValue={selectedCategory}
              onSelect={onSelectCategory}
              allLabel={allLabel}
            />
            <Divider />
            <FilterSection
              title={stateTitle}
              options={stateOptions}
              selectedValue={selectedState}
              onSelect={onSelectState}
              allLabel={allLabel}
            />
            <Divider />
            <FilterSection
              title={benefitTypeTitle}
              options={benefitTypeOptions}
              selectedValue={selectedBenefitType}
              onSelect={onSelectBenefitType}
              allLabel={allLabel}
            />
            <Divider />
            <FilterSection
              title={governmentLevelTitle}
              options={governmentLevelOptions}
              selectedValue={selectedGovernmentLevel}
              onSelect={onSelectGovernmentLevel}
              allLabel={allLabel}
            />
          </ScrollView>

          <Divider />
          <View style={styles.footer}>
            <Button
              title={clearAllLabel}
              variant="outline"
              size="md"
              onPress={onClearAll}
              fullWidth={false}
              style={styles.clearBtn}
            />
            <Button
              title={applyLabel}
              variant="primary"
              size="md"
              onPress={onClose}
              fullWidth={false}
              style={styles.applyBtn}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(73, 49, 43, 0.45)',
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    maxHeight: '82%',
    paddingBottom: spacing.lg,
    ...shadows.md,
  },
  handle: {
    width: 42,
    height: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
  },
  closeBtn: {
    padding: spacing.xs,
  },
  scrollContent: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  section: {
    paddingVertical: spacing.md,
  },
  sectionTitle: {
    marginBottom: spacing.sm,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  clearBtn: {
    flex: 1,
  },
  applyBtn: {
    flex: 2,
  },
});

export default FilterSheetModal;
