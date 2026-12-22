import { cleanup } from '@testing-library/react-native';
import mockSafeAreaContext from 'react-native-safe-area-context/jest/mock';

// Utils
import { resetStores } from '@test/render';

jest.mock('react-native-safe-area-context', () => mockSafeAreaContext);

afterEach(async () => {
  await cleanup();
  resetStores();
  // redux toolkit batches updates with requestAnimationFrame (a setTimeout in jest),
  // wait for it so it doesn't run after the test file is torn down
  await new Promise((resolve) => setTimeout(resolve, 0));
  jest.restoreAllMocks();
});
