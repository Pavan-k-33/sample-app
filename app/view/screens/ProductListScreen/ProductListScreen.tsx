import React, { useMemo } from 'react';
import { FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Core
import { products as productList } from '../../../mocks/products';

// Components
import Header from '@view/components/Header';
import ProductCard from '@view/components/ProductCard';

// Types
import { ShopScreenProps } from '@navigation/types';
import { ProductSummary } from '@app-types/product';

// Theme
import styles from './styles';

type Props = ShopScreenProps<'ProductList'>;

const ProductListScreen = ({ route, navigation }: Props) => {
  const { category, query } = route.params;

  const products = useMemo(() => {
    const search = query?.toLowerCase();
    return productList.filter((item) => {
      if (category && item.category !== category) return false;
      if (search && !item.title.toLowerCase().includes(search)) return false;
      return true;
    });
  }, [category, query]);

  const heading = query ? `Results for "${query}"` : category?.toUpperCase();

  const openProduct = (item: ProductSummary) => {
    navigation.push('ProductDetails', { productId: item.id });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <>
            <Header activeCategory={category} initialQuery={query} />
            <Text style={styles.heading} accessibilityRole="header">
              {heading}
            </Text>
          </>
        }
        ListEmptyComponent={<Text style={styles.empty}>No products found</Text>}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={openProduct} showInfo style={styles.card} />
        )}
      />
    </SafeAreaView>
  );
};

export default ProductListScreen;
