import React, { memo } from 'react';
import { Pressable, Text, View } from 'react-native';

// Types
import { ProductColor } from '@app-types/product';

// Theme
import { pressedStyle } from '@theme';
import styles from './styles';

type Props = {
  options: ProductColor[];
  selectedId?: string;
  onSelect: (color: ProductColor) => void;
};

const ColorPicker = ({ options, selectedId, onSelect }: Props) => {
  const selected = options.find((c) => c.id === selectedId);

  return (
    <View>
      <Text style={styles.label}>
        Colors:{selected ? <Text style={styles.selectedName}> {selected.name}</Text> : null}
      </Text>
      <View style={styles.row}>
        {options.map((color) => (
          <Pressable
            key={color.id}
            onPress={() => onSelect(color)}
            style={({ pressed }) => [styles.swatchButton, pressed && pressedStyle]}
            accessibilityLabel={color.name}
            accessibilityRole="button"
            accessibilityState={{ selected: color.id === selectedId }}
          >
            <View style={[styles.swatchRing, color.id === selectedId && styles.swatchRingActive]}>
              <View style={[styles.swatch, { backgroundColor: color.hex }]} />
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default memo(ColorPicker);
