import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// Types
import type { Category } from '@app-types/product';

export type ShopStackParamList = {
  ProductDetails: { productId?: string } | undefined;
  ProductList: { category?: Category; query?: string };
  Bag: undefined;
};

export type ShopScreenProps<T extends keyof ShopStackParamList> = NativeStackScreenProps<
  ShopStackParamList,
  T
>;
