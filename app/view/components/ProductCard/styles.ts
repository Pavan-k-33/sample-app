import { StyleSheet } from 'react-native';

// Theme
import { colors, spacing } from '@theme';

export default StyleSheet.create({
  imageWrapper: {
    backgroundColor: colors.imageBg,
    aspectRatio: 1,
    width: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    paddingTop: spacing.sm,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  price: {
    fontSize: 13,
    color: colors.textLight,
    marginTop: 2,
  },
});
