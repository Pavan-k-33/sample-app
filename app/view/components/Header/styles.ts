import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing, TOUCH_SIZE } from '@theme';

export default StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    backgroundColor: colors.white,
  },
  topRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  // 44x44 button, moved out by 10 so the icon stays where it was
  bagButton: {
    position: 'absolute',
    right: -10,
    top: -10,
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 2,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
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
    marginTop: spacing.sm,
  },
  menuButton: {
    minWidth: TOUCH_SIZE,
    minHeight: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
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
    marginTop: spacing.xs,
    paddingLeft: spacing.sm,
    height: TOUCH_SIZE,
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
  searchButton: {
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
