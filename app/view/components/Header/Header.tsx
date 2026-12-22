import React, { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Core
import { useAppSelector } from '@store/hooks';
import { selectCartCount } from '@store/selectors';

// Types
import { ShopStackParamList } from '@navigation/types';
import { Category } from '@app-types/product';

// Theme
import { colors } from '@theme';
import styles from './styles';

const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'men', label: 'MEN' },
  { key: 'women', label: 'WOMEN' },
  { key: 'kids', label: 'KIDS' },
  { key: 'ftw', label: 'FTW' },
  { key: 'accessories', label: 'ACCESSORIES' },
];

type Props = {
  activeCategory?: Category;
  initialQuery?: string;
};

const Header = ({ activeCategory, initialQuery = '' }: Props) => {
  const navigation = useNavigation<NativeStackNavigationProp<ShopStackParamList>>();
  const cartCount = useAppSelector(selectCartCount);
  const [query, setQuery] = useState(initialQuery);

  const onSearch = () => {
    const text = query.trim();
    if (!text) return;
    navigation.push('ProductList', { query: text });
  };

  const onCategoryPress = (category: Category) => {
    if (category === activeCategory) return;
    navigation.push('ProductList', { category });
  };

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Pressable onPress={() => navigation.popToTop()} hitSlop={8}>
          <Text style={styles.logo}>LOGO</Text>
        </Pressable>

        <Pressable
          style={styles.bagButton}
          onPress={() => navigation.navigate('Bag')}
          hitSlop={10}
          accessibilityLabel="Open bag"
        >
          <MaterialIcons name="shopping-bag" size={24} color={colors.text} />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText} testID="bag-count">
                {cartCount > 99 ? '99+' : cartCount}
              </Text>
            </View>
          )}
        </Pressable>
      </View>

      <View style={styles.menu}>
        {CATEGORIES.map((item) => (
          <Pressable key={item.key} onPress={() => onCategoryPress(item.key)} hitSlop={6}>
            <Text style={[styles.menuItem, item.key === activeCategory && styles.menuItemActive]}>
              {item.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="SEARCH"
          placeholderTextColor={colors.textLight}
          returnKeyType="search"
          onSubmitEditing={onSearch}
          autoCorrect={false}
        />
        <Pressable onPress={onSearch} hitSlop={8}>
          <MaterialIcons name="search" size={20} color={colors.textLight} />
        </Pressable>
      </View>
    </View>
  );
};

export default Header;
