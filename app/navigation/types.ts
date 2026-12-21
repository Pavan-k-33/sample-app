import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// Types
import type { Category } from '@app-types/product';

export type ShopStackParamList = {
  ProductDetails: { productId?: string } | undefined;
  ProductList: { category?: Category; query?: string };
  Bag: undefined;
};

export type TabParamList = {
  Shop: NavigatorScreenParams<ShopStackParamList>;
  Account: undefined;
};

export type ShopScreenProps<T extends keyof ShopStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<ShopStackParamList, T>,
  BottomTabScreenProps<TabParamList>
>;

export type AccountScreenProps = BottomTabScreenProps<TabParamList, 'Account'>;
