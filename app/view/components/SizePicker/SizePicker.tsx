import React, { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

// Theme
import { pressedStyle } from '@theme';
import styles from './styles';

type Props = {
  sizes: string[];
  selected: string | null;
  onSelect: (size: string) => void;
};

const SizePicker = ({ sizes, selected, onSelect }: Props) => (
  <View style={styles.row}>
    <Text style={styles.label}>Available Sizes:</Text>
    {sizes.map((size) => {
      const isSelected = size === selected;
      return (
        <Pressable
          key={size}
          onPress={() => onSelect(size)}
          style={({ pressed }) => [styles.size, isSelected && styles.sizeSelected, pressed && pressedStyle]}
          accessibilityRole="button"
          accessibilityState={{ selected: isSelected }}
        >
          <Text style={[styles.sizeText, isSelected && styles.sizeTextSelected]}>{size}</Text>
        </Pressable>
      );
    })}
  </View>
);

export default memo(SizePicker);
