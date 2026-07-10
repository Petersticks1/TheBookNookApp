import { Stack } from 'expo-router';

/**
 * Entry Layout Wrapper
 * Controls the stack options for the onboarding/welcome flow.
 * Hides the native header to allow full-screen custom designs.
 */
export default function EntryLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
