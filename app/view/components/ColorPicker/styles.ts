import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing } from '@theme';

export default StyleSheet.create({
  label: {
    fontSize: 18,
    fontWeight: '300',
    color: colors.textLight,
    marginBottom: spacing.xs,
  },
  selectedName: {
    fontSize: 14,
    color: colors.text,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  swatchWrapper: {
    padding: 2,
    marginRight: 6,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 3,
  },
  swatchWrapperActive: {
    borderColor: colors.primary,
  },
  swatch: {
    width: 28,
    height: 28,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
