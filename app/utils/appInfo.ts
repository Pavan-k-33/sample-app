import * as Updates from 'expo-updates';

// Types
type UpdatesInfo = Pick<typeof Updates, 'runtimeVersion' | 'channel' | 'updateId' | 'isEmbeddedLaunch'>;

// "Version 1.0.0 · preview · a1b2c3d4" - shows which OTA update is running,
// or "built-in" when the app runs the js bundle that came with the build
export const getAppInfo = (updates: UpdatesInfo = Updates) => {
  const version = updates.runtimeVersion ?? 'dev';
  const channel = updates.channel || 'local';
  const update = updates.isEmbeddedLaunch || !updates.updateId ? 'built-in' : updates.updateId.slice(0, 8);

  return `Version ${version} · ${channel} · ${update}`;
};
