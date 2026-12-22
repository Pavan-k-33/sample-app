import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing, TOUCH_SIZE } from '@theme';

export default StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  label: {
    fontSize: 18,
    fontWeight: '300',
    color: colors.textLight,
    marginRight: spacing.xs,
  },
  size: {
    minWidth: TOUCH_SIZE,
    minHeight: TOUCH_SIZE,
    paddingHorizontal: 6,
    marginRight: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  sizeSelected: {
    borderBottomColor: colors.primary,
  },
  sizeText: {
    fontSize: 18,
    fontWeight: '300',
    color: colors.textLight,
  },
  sizeTextSelected: {
    color: colors.primary,
    fontWeight: '500',
  },
});
