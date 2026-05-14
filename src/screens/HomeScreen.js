import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing, borderRadius } from '../styles/theme';

const quickAccessItems = [
  { label: 'Calendário', screen: 'Calendário' },
  { label: 'Sintomas', screen: 'Sintomas' },
  { label: 'Conteúdos', screen: 'Conteúdos' },
  { label: 'Lembretes', screen: 'Lembretes' },
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>Olá,</Text>
      <Text style={styles.username}>Usuária!</Text>

      <Text style={styles.sectionTitle}>Acesso rápido</Text>

      <View style={styles.grid}>
        {quickAccessItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.gridItem}
            onPress={() => navigation.navigate(item.screen)}
          >
            <View style={styles.gridIcon} />
            <Text style={styles.gridLabel}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>Dica do dia</Text>
        <Text style={styles.tipText}>
          Beba pelo menos 2 litros de água por dia. A hidratação adequada é fundamental para o
          equilíbrio hormonal e bem-estar geral.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  greeting: {
    fontSize: 16,
    color: colors.textSecondary,
  },
  username: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  gridItem: {
    width: '45%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.sm,
  },
  gridIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
  },
  gridLabel: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  tipCard: {
    backgroundColor: '#F5F0FF',
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  tipText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
