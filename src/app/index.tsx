import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { checkHasLaunched } from '@/utils/storage';
import { LoadingView } from '@/components/common';

export default function AppIndex() {
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkLaunch() {
      const hasLaunched = await checkHasLaunched();
      setIsFirstLaunch(!hasLaunched);
    }
    checkLaunch();
  }, []);

  if (isFirstLaunch === null) {
    return <LoadingView />;
  }

  if (isFirstLaunch) {
    return <Redirect href="/(entry)" />;
  }

  return <Redirect href="/(tabs)" />;
}
