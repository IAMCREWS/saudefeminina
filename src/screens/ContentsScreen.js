import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing, borderRadius } from '../styles/theme';

const contents = [
  {
    id: '1',
    title: 'Queixas Ginecológicas',
    description: 'Informações sobre sintomas comuns',
    tags: ['Video', 'Audio'],
  },
  {
    id: '2',
    title: 'Ciclo Menstrual',
    description: 'Entenda as fases do seu ciclo',
    tags: ['Video'],
  },
  {
    id: '3',
    title: 'Prevenção',
    description: 'Exames e cuidados preventivos',
    tags: ['Audio'],
  },
  {
    id: '4',
    title: 'Saúde Integral',
    description: 'Bem-estar físico e mental',
    tags: ['Video', 'Audio'],
  },
  {
    id: '5',
    title: 'Apoio',
    description: 'Recursos e suporte emocional',
    tags: ['Audio'],
  },
];

export default function ContentsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Conteúdos</Text>
      <Text style={styles.subtitle}>Informações confiáveis sobre saúde feminina</Text>

      {contents.map((item) => (
        <TouchableOpacity key={item.id} style={styles.card}>
          <View style={styles.iconBox} />
          <View style={styles.info}>
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemDescription}>{item.description}</Text>
            <View style={styles.tags}>
              {item.tags.map((tag) => (
                <View key={tag} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
          <Text style={styles.arrow}>{'>'}</Text>
        </TouchableOpacity>
      ))}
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  itemDescription: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  tags: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.xs,
  },
  tag: {
    backgroundColor: '#F0E6FF',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  tagText: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '500',
  },
  arrow: {
    color: colors.textLight,
    fontSize: 16,
  },
});
