import React, { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';

// Core
import { DEFAULT_PRODUCT_ID } from '@config';
import { useGetProductsQuery } from '@services/productApi';
import { useAppDispatch } from '@store/hooks';
import { addToBag } from '@store/thunks/cartThunks';

// Components
import Header from '@view/components/Header';
import SizePicker from '@view/components/SizePicker';
import ColorPicker from '@view/components/ColorPicker';
import ProductCard from '@view/components/ProductCard';
import ImagePreviewModal from '@view/components/ImagePreviewModal';
import StatusView from '@view/components/StatusView';

// Utils
import { formatPrice } from '@utils/format';

// Types
import { ShopScreenProps } from '@navigation/types';
import { Product, ProductColor, ProductSummary } from '@app-types/product';

// Theme
import { colors, pressedStyle } from '@theme';
import styles from './styles';

type Props = ShopScreenProps<'ProductDetails'>;

const ProductDetailsScreen = ({ route, navigation }: Props) => {
  const dispatch = useAppDispatch();
  const productId = route.params?.productId ?? DEFAULT_PRODUCT_ID;
  const { data: products, isLoading, isError, refetch } = useGetProductsQuery();

  const product = useMemo(() => products?.find((item) => item.id === productId), [products, productId]);

  // keep the order from relatedProductIds and skip ids that don't exist anymore
  const relatedProducts = useMemo(() => {
    if (!products || !product) return [];
    return product.relatedProductIds
      .map((id) => products.find((item) => item.id === id))
      .filter((item): item is Product => Boolean(item));
  }, [products, product]);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColorId, setSelectedColorId] = useState<string>();
  const [previewVisible, setPreviewVisible] = useState(false);

  const openProduct = useCallback(
    (item: ProductSummary) => navigation.push('ProductDetails', { productId: item.id }),
    [navigation],
  );
  const selectColor = useCallback((color: ProductColor) => setSelectedColorId(color.id), []);
  const closePreview = useCallback(() => setPreviewVisible(false), []);

  const renderContent = () => {
    if (isLoading) return <StatusView loading />;
    if (isError) {
      return <StatusView message="We couldn't load this product." onRetry={refetch} />;
    }
    if (!product) {
      return <StatusView message="This product is not available." />;
    }

    const colorId = selectedColorId ?? product.colors[0]?.id;
    const selectedColor = product.colors.find((c) => c.id === colorId);
    const mainImage = selectedColor?.image ?? product.thumbnail;

    const onAddToBag = () => {
      if (!selectedSize) return;
      const added = dispatch(addToBag({ product, size: selectedSize, color: selectedColor }));

      if (!added) {
        Alert.alert('Limit reached', 'You can not add more of this item.');
        return;
      }

      Alert.alert('Added to bag', `${product.title} - ${selectedSize}, ${selectedColor?.name}`, [
        { text: 'Continue shopping', style: 'cancel' },
        { text: 'View bag', onPress: () => navigation.navigate('Bag') },
      ]);
    };

    return (
      <View style={styles.body}>
        <Pressable
          style={({ pressed }) => [styles.imageWrapper, pressed && pressedStyle]}
          onPress={() => setPreviewVisible(true)}
          accessibilityLabel="Open image preview"
        >
          <Image
            testID="product-image"
            source={{ uri: mainImage }}
            style={styles.image}
            contentFit="contain"
            transition={150}
          />
          <MaterialIcons name="fullscreen" size={26} color={colors.black} style={styles.expandIcon} />
        </Pressable>

        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{formatPrice(product.price, product.currency)}</Text>

        <View style={styles.section}>
          <SizePicker sizes={product.sizes} selected={selectedSize} onSelect={setSelectedSize} />
        </View>

        <View style={styles.section}>
          <ColorPicker options={product.colors} selectedId={colorId} onSelect={selectColor} />
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            !selectedSize && styles.addButtonDisabled,
            pressed && pressedStyle,
          ]}
          onPress={onAddToBag}
          disabled={!selectedSize}
        >
          <Text style={[styles.addButtonText, !selectedSize && styles.addButtonTextDisabled]}>
            {selectedSize ? 'ADD TO BAG' : 'SELECT A SIZE'}
          </Text>
        </Pressable>

        <Text style={styles.sectionTitle}>DESCRIPTION</Text>
        <Text style={styles.description}>{product.description}</Text>
        <View style={styles.highlights}>
          {product.highlights.map((line) => (
            <Text key={line} style={styles.description}>
              {line}
            </Text>
          ))}
        </View>

        {relatedProducts.length > 0 && (
          <>
            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>SEE MORE PRODUCTS</Text>
            <View style={styles.relatedRow}>
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} onPress={openProduct} style={styles.relatedItem} />
              ))}
            </View>
          </>
        )}

        <ImagePreviewModal visible={previewVisible} uri={mainImage} onClose={closePreview} />
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Header />
        {renderContent()}
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetailsScreen;
