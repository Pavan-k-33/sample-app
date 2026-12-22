import React, { useCallback, useMemo } from 'react';
import { FlatList, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Core
import { useGetProductsQuery } from '@services/productApi';

// Components
import Header from '@view/components/Header';
import ProductCard from '@view/components/ProductCard';
import StatusView from '@view/components/StatusView';

// Types
import { ShopScreenProps } from '@navigation/types';
import { ProductSummary } from '@app-types/product';

// Theme
import styles from './styles';

type Props = ShopScreenProps<'ProductList'>;

const ProductListScreen = ({ route, navigation }: Props) => {
  const { category, query } = route.params;
  const { data: productList = [], isLoading, isError, refetch, isFetching } = useGetProductsQuery();

  const products = useMemo(() => {
    const search = query?.toLowerCase();
    return productList.filter((item) => {
      if (category && item.category !== category) return false;
      if (search && !item.title.toLowerCase().includes(search)) return false;
      return true;
    });
  }, [productList, category, query]);

  const heading = query ? `Results for "${query}"` : category?.toUpperCase();

  const openProduct = useCallback(
    (item: ProductSummary) => navigation.push('ProductDetails', { productId: item.id }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: ProductSummary }) => (
      <ProductCard product={item} onPress={openProduct} showInfo style={styles.card} />
    ),
    [openProduct],
  );

  const renderEmpty = () => {
    if (isLoading) return <StatusView loading />;
    if (isError) {
      return <StatusView message="Something went wrong while loading products." onRetry={refetch} />;
    }
    return <Text style={styles.empty}>No products found</Text>;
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
        refreshing={isFetching && !isLoading}
        onRefresh={refetch}
        ListEmptyComponent={renderEmpty()}
        renderItem={renderItem}
      />
    </SafeAreaView>
  );
};

export default ProductListScreen;
