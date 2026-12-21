import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing } from '@theme';

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginHorizontal: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  row: {
    paddingHorizontal: spacing.md,
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    marginBottom: spacing.lg,
  },
  empty: {
    textAlign: 'center',
    color: colors.textLight,
    marginTop: spacing.xl,
  },
});
