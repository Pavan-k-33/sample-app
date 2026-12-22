import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing, TOUCH_SIZE } from '@theme';

export default StyleSheet.create({
  container: {
    paddingVertical: spacing.xl * 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    color: colors.textLight,
    fontSize: 14,
    textAlign: 'center',
    marginHorizontal: spacing.lg,
  },
  button: {
    marginTop: spacing.md,
    minHeight: TOUCH_SIZE,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 3,
  },
  buttonText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 12,
    letterSpacing: 1,
  },
});
