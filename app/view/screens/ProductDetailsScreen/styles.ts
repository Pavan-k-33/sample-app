import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing, TOUCH_SIZE } from '@theme';

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  body: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg + 6,
  },
  notFound: {
    textAlign: 'center',
    marginTop: spacing.xl,
    color: colors.textLight,
  },
  imageWrapper: {
    backgroundColor: colors.imageBg,
    aspectRatio: 0.94,
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  expandIcon: {
    position: 'absolute',
    right: 8,
    bottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: spacing.md,
  },
  price: {
    fontSize: 18,
    fontWeight: '300',
    color: colors.text,
    marginTop: 2,
  },
  section: {
    marginTop: spacing.lg,
  },
  addButton: {
    height: TOUCH_SIZE,
    marginTop: spacing.lg,
    borderRadius: 3,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonDisabled: {
    backgroundColor: colors.disabled,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
  addButtonTextDisabled: {
    color: colors.textLight,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '300',
    color: colors.text,
  },
  highlights: {
    marginTop: spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginTop: spacing.lg,
  },
  // wraps to the next line instead of running off small screens
  relatedRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  relatedItem: {
    width: 70,
  },
});
