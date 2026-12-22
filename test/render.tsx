import React, { PropsWithChildren } from 'react';
import { render } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Core
import RootNavigator from '@navigation/RootNavigator';
import { productApi } from '@services/productApi';
import { AppStore, RootState, setupStore } from '@store';

// Types
type Options = { preloadedState?: Partial<RootState>; store?: AppStore };

const createdStores: AppStore[] = [];

// stops rtk query cache timers of the stores used in the last test
export const resetStores = () => {
  createdStores.splice(0).forEach((store) => store.dispatch(productApi.util.resetApiState()));
};

export const renderWithStore = async (
  ui: React.ReactElement,
  { preloadedState, store = setupStore(preloadedState) }: Options = {},
) => {
  createdStores.push(store);

  const Wrapper = ({ children }: PropsWithChildren) => (
    <Provider store={store}>
      <SafeAreaProvider>{children}</SafeAreaProvider>
    </Provider>
  );

  const result = await render(ui, { wrapper: Wrapper });
  return { store, ...result };
};

// Renders the whole app (navigation included), used for the functional tests
export const renderApp = (options?: Options) => renderWithStore(<RootNavigator />, options);
