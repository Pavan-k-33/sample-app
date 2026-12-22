import { StyleSheet } from 'react-native';

// Theme
import { colors, TOUCH_SIZE } from '@theme';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.imageBg,
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '80%',
  },
  closeButton: {
    position: 'absolute',
    right: 8,
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
