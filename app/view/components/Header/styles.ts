import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing } from '@theme';

export default StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
  },
  logo: {
    fontSize: 56,
    fontWeight: '900',
    color: colors.black,
    textAlign: 'center',
    letterSpacing: 1,
  },
  menu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  menuItem: {
    fontSize: 14,
    color: colors.text,
  },
  menuItemActive: {
    color: colors.black,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
    paddingHorizontal: spacing.sm,
    height: 32,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    paddingVertical: 0,
    color: colors.text,
  },
});
