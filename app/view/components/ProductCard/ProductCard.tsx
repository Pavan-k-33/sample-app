import React, { memo } from 'react';
import { Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';
import { Image } from 'expo-image';

// Utils
import { formatPrice } from '@utils/format';

// Types
import { ProductSummary } from '@app-types/product';

// Theme
import { pressedStyle } from '@theme';
import styles from './styles';

type Props = {
  product: ProductSummary;
  onPress: (product: ProductSummary) => void;
  showInfo?: boolean;
  style?: StyleProp<ViewStyle>;
};

const ProductCard = ({ product, onPress, showInfo = false, style }: Props) => (
  <Pressable
    onPress={() => onPress(product)}
    style={({ pressed }) => [style, pressed && pressedStyle]}
    accessibilityLabel={product.title}
  >
    <View style={styles.imageWrapper}>
      <Image source={{ uri: product.thumbnail }} style={styles.image} transition={150} />
    </View>
    {showInfo && (
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>
        <Text style={styles.price}>{formatPrice(product.price, product.currency)}</Text>
      </View>
    )}
  </Pressable>
);

export default memo(ProductCard);
