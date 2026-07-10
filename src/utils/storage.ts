import AsyncStorage from '@react-native-async-storage/async-storage';

const HAS_LAUNCHED_KEY = '@has_launched';

export const setHasLaunched = async () => {
  try {
    await AsyncStorage.setItem(HAS_LAUNCHED_KEY, 'true');
  } catch (error) {
    console.error('Error setting hasLaunched in AsyncStorage:', error);
  }
};

export const checkHasLaunched = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(HAS_LAUNCHED_KEY);
    return value === 'true';
  } catch (error) {
    console.error('Error getting hasLaunched from AsyncStorage:', error);
    return false;
  }
};
