import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { checkHasLaunched } from '@/utils/storage';
import { LoadingView } from '@/components/common';

/**
 * Root Application Index
 * Determines the initial routing logic based on whether the app has been launched before.
 * Shows a loading view while checking local storage, then redirects to either:
 * - The Welcome Entry screen `/(entry)` if it's the first launch
 * - The Main Tabs `/(tabs)` if the user has already seen the welcome screen
 */
export default function AppIndex() {
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean | null>(null);

  // Check async storage on mount to determine user history
  useEffect(() => {
    async function checkLaunch() {
      const hasLaunched = await checkHasLaunched();
      setIsFirstLaunch(!hasLaunched);
    }
    checkLaunch();
  }, []);

  // Display a loading state while resolving the async storage check
  if (isFirstLaunch === null) {
    return <LoadingView />;
  }

  // Redirect logic based on the launch state
  if (isFirstLaunch) {
    return <Redirect href="/(entry)" />;
  }

  return <Redirect href="/(tabs)" />;
}
