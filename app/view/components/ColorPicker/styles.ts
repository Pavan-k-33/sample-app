import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing, TOUCH_SIZE } from '@theme';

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
    marginLeft: -5,
  },
  // the button is 44x44, the ring and swatch inside keep the design size
  swatchButton: {
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchRing: {
    padding: 2,
    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 3,
  },
  swatchRingActive: {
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
