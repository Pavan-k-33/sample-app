import React from 'react';
import { Pressable, Text, View } from 'react-native';

// Types
import { ProductColor } from '@app-types/product';

// Theme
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
            style={[styles.swatchWrapper, color.id === selectedId && styles.swatchWrapperActive]}
            accessibilityLabel={color.name}
            accessibilityRole="button"
          >
            <View style={[styles.swatch, { backgroundColor: color.hex }]} />
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default ColorPicker;
