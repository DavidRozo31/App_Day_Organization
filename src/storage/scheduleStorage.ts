import AsyncStorage from '@react-native-async-storage/async-storage';
import { TimeBlock, AppSettings } from '../types';
import { defaultCategories } from '../utils/categories';

const BLOCKS_KEY = '@schedule_blocks';
const SETTINGS_KEY = '@schedule_settings';

// Default settings
const defaultSettings: AppSettings = {
  startHour: 7,
  endHour: 23,
  categories: defaultCategories,
};

// Save blocks to AsyncStorage
export const saveBlocks = async (blocks: TimeBlock[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(blocks);
    await AsyncStorage.setItem(BLOCKS_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving blocks:', error);
    throw error;
  }
};

// Load blocks from AsyncStorage
export const loadBlocks = async (): Promise<TimeBlock[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(BLOCKS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error loading blocks:', error);
    return [];
  }
};

// Save settings to AsyncStorage
export const saveSettings = async (settings: AppSettings): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(settings);
    await AsyncStorage.setItem(SETTINGS_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving settings:', error);
    throw error;
  }
};

// Load settings from AsyncStorage
export const loadSettings = async (): Promise<AppSettings> => {
  try {
    const jsonValue = await AsyncStorage.getItem(SETTINGS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : defaultSettings;
  } catch (error) {
    console.error('Error loading settings:', error);
    return defaultSettings;
  }
};

// Clear all data from AsyncStorage
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([BLOCKS_KEY, SETTINGS_KEY]);
  } catch (error) {
    console.error('Error clearing data:', error);
    throw error;
  }
};
