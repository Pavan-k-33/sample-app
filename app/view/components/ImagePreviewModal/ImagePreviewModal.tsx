import React, { memo } from 'react';
import { Modal, Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Theme
import { colors, pressedStyle } from '@theme';
import styles from './styles';

type Props = {
  visible: boolean;
  uri?: string;
  onClose: () => void;
};

const ImagePreviewModal = ({ visible, uri, onClose }: Props) => {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <View style={styles.container}>
        {uri ? <Image source={{ uri }} style={styles.image} contentFit="contain" /> : null}
        <Pressable
          onPress={onClose}
          style={({ pressed }) => [styles.closeButton, { top: insets.top + 4 }, pressed && pressedStyle]}
          accessibilityLabel="Close preview"
        >
          <MaterialIcons name="close" size={28} color={colors.black} />
        </Pressable>
      </View>
    </Modal>
  );
};

export default memo(ImagePreviewModal);
