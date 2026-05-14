import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing, borderRadius } from '../styles/theme';

export default function CalendarScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Calendário</Text>
      <Text style={styles.subtitle}>Acompanhe seu ciclo menstrual</Text>

      <View style={styles.card}>
        {/* Calendario sera implementado aqui */}
        <Text style={styles.placeholder}>Calendário em desenvolvimento</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoDot} />
        <View>
          <Text style={styles.infoTitle}>Período menstrual</Text>
          <Text style={styles.infoText}>Dias 8-14 deste mês</Text>
        </View>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipText}>
          <Text style={styles.tipBold}>Dica: </Text>
          Registre seus sintomas diariamente para ter um melhor acompanhamento do seu ciclo.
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
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    minHeight: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    color: colors.textLight,
    fontSize: 14,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  infoDot: {
    width: 12,
    height: 12,
    borderRadius: borderRadius.full,
    backgroundColor: colors.error,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  infoText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  tipCard: {
    backgroundColor: '#E8F4FD',
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  tipText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  tipBold: {
    fontWeight: 'bold',
    color: colors.secondary,
  },
});
