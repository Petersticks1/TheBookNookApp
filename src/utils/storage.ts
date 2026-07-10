import AsyncStorage from '@react-native-async-storage/async-storage';

const HAS_LAUNCHED_KEY = '@has_launched';

/**
 * Sets a flag in persistent storage indicating the app has been launched before.
 * Used to conditionally show the onboarding screen.
 */
export const setHasLaunched = async () => {
  try {
    await AsyncStorage.setItem(HAS_LAUNCHED_KEY, 'true');
  } catch (error) {
    console.error('Error setting hasLaunched in AsyncStorage:', error);
  }
};

/**
 * Checks persistent storage to see if the app has been launched before.
 * @returns {Promise<boolean>} True if the app was launched previously, false otherwise.
 */
export const checkHasLaunched = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(HAS_LAUNCHED_KEY);
    return value === 'true';
  } catch (error) {
    console.error('Error getting hasLaunched from AsyncStorage:', error);
    return false;
  }
};
