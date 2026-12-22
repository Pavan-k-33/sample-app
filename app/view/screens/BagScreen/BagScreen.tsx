import React from 'react';
import { Alert, FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';

// Core
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { selectCartItems, selectCartTotal } from '@store/selectors';
import { cartCleared, itemRemoved, MAX_QUANTITY, quantityChanged } from '@store/slices/cartSlice';

// Utils
import { formatPrice } from '@utils/format';

// Types
import { ShopScreenProps } from '@navigation/types';
import { CartItem } from '@app-types/cart';

// Theme
import { colors, pressedStyle } from '@theme';
import styles from './styles';

type Props = ShopScreenProps<'Bag'>;

const Separator = () => <View style={styles.separator} />;

const BagScreen = ({ navigation }: Props) => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const currency = items[0]?.currency ?? 'AED';

  const onCheckout = () => {
    Alert.alert('Order placed', 'Thank you for shopping with us!');
    dispatch(cartCleared());
  };

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.item}>
      <Pressable
        onPress={() => navigation.push('ProductDetails', { productId: item.productId })}
        style={({ pressed }) => pressed && pressedStyle}
      >
        <Image source={{ uri: item.image }} style={styles.itemImage} />
      </Pressable>
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemMeta}>
          Size: {item.size}
          {item.colorName ? `  |  Color: ${item.colorName}` : ''}
        </Text>
        <Text style={styles.itemPrice}>{formatPrice(item.price * item.quantity, item.currency)}</Text>

        <View style={styles.qtyRow}>
          <Pressable
            style={({ pressed }) => [
              styles.qtyButton,
              item.quantity <= 1 && styles.qtyButtonDisabled,
              pressed && pressedStyle,
            ]}
            onPress={() => dispatch(quantityChanged({ key: item.key, quantity: item.quantity - 1 }))}
            disabled={item.quantity <= 1}
            accessibilityLabel="Decrease quantity"
          >
            <MaterialIcons name="remove" size={16} color={colors.text} />
          </Pressable>
          <Text style={styles.qty}>{item.quantity}</Text>
          <Pressable
            style={({ pressed }) => [
              styles.qtyButton,
              item.quantity >= MAX_QUANTITY && styles.qtyButtonDisabled,
              pressed && pressedStyle,
            ]}
            onPress={() => dispatch(quantityChanged({ key: item.key, quantity: item.quantity + 1 }))}
            disabled={item.quantity >= MAX_QUANTITY}
            accessibilityLabel="Increase quantity"
          >
            <MaterialIcons name="add" size={16} color={colors.text} />
          </Pressable>
        </View>
      </View>
      <Pressable
        onPress={() => dispatch(itemRemoved(item.key))}
        style={({ pressed }) => [styles.iconButton, pressed && pressedStyle]}
        accessibilityLabel="Remove item"
      >
        <MaterialIcons name="delete-outline" size={22} color={colors.textLight} />
      </Pressable>
    </View>
  );

  return (
    // bottom inset is already handled by the tab bar
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.iconButton, pressed && pressedStyle]}
          accessibilityLabel="Go back"
        >
          <MaterialIcons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={styles.headerTitle}>MY BAG</Text>
        <View style={styles.headerSpacer} />
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.key}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialIcons name="shopping-bag" size={48} color={colors.border} />
            <Text style={styles.emptyText}>Your bag is empty</Text>
          </View>
        }
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>{formatPrice(total, currency)}</Text>
          </View>
          <Pressable
            style={({ pressed }) => [styles.checkoutButton, pressed && pressedStyle]}
            onPress={onCheckout}
          >
            <Text style={styles.checkoutText}>CHECKOUT</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
};

export default BagScreen;
