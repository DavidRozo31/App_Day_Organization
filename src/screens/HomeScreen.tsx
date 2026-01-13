import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, FAB } from 'react-native-paper';
import { TimeBlock, DayOfWeek, AppSettings } from '../types';
import { WeekView } from '../components/WeekView';
import { loadBlocks, saveBlocks, loadSettings } from '../storage/scheduleStorage';
import { getHoursArray } from '../utils/timeHelpers';
import { colors } from '../theme/colors';

interface HomeScreenProps {
  navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [blocks, setBlocks] = useState<TimeBlock[]>([]);
  const [settings, setSettings] = useState<AppSettings | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  // Reload data when screen comes into focus
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadData();
    });
    return unsubscribe;
  }, [navigation]);

  const loadData = async () => {
    try {
      const [loadedBlocks, loadedSettings] = await Promise.all([
        loadBlocks(),
        loadSettings(),
      ]);
      setBlocks(loadedBlocks);
      setSettings(loadedSettings);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleBlockPress = useCallback((block: TimeBlock) => {
    navigation.navigate('AddBlock', { block });
  }, [navigation]);

  const handleEmptySlotPress = useCallback((day: DayOfWeek, hour: number) => {
    navigation.navigate('AddBlock', { day, hour });
  }, [navigation]);

  const handleAddPress = useCallback(() => {
    navigation.navigate('AddBlock');
  }, [navigation]);

  const handleSettingsPress = useCallback(() => {
    navigation.navigate('Settings');
  }, [navigation]);

  const hours = settings ? getHoursArray(settings.startHour, settings.endHour) : getHoursArray(7, 23);

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.Content title="Mi Horario" />
        <Appbar.Action icon="cog" onPress={handleSettingsPress} />
      </Appbar.Header>

      <View style={styles.content}>
        <WeekView
          blocks={blocks}
          hours={hours}
          onBlockPress={handleBlockPress}
          onEmptySlotPress={handleEmptySlotPress}
        />
      </View>

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={handleAddPress}
        color="#FFFFFF"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingVertical: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: colors.primary,
  },
});
