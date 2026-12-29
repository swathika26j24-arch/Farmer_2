import AsyncStorage from '@react-native-async-storage/async-storage';

export async function getItem(key, fallback = null) {
  try {
    const value = await AsyncStorage.getItem(key);
    return value !== null ? JSON.parse(value) : fallback;
  } catch (error) {
    console.warn(`storageService.getItem(${key}) failed:`, error);
    return fallback;
  }
}

export async function setItem(key, value) {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`storageService.setItem(${key}) failed:`, error);
    return false;
  }
}

export async function removeItem(key) {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.warn(`storageService.removeItem(${key}) failed:`, error);
    return false;
  }
}
