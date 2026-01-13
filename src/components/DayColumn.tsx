import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { Text } from 'react-native-paper';
import { TimeBlock as TimeBlockType, DayOfWeek } from '../types';
import { TimeSlot } from './TimeSlot';
import { TimeBlock } from './TimeBlock';
import { colors } from '../theme/colors';
import { formatDateShort, parseTime } from '../utils/timeHelpers';

interface DayColumnProps {
  day: string;
  date: Date;
  blocks: TimeBlockType[];
  hours: number[];
  onBlockPress: (block: TimeBlockType) => void;
  onSlotPress: (hour: number) => void;
  isToday: boolean;
}

export const DayColumn: React.FC<DayColumnProps> = ({
  day,
  date,
  blocks,
  hours,
  onBlockPress,
  onSlotPress,
  isToday,
}) => {
  const getBlockPosition = (block: TimeBlockType, startHour: number) => {
    const blockStart = parseTime(block.startTime);
    const blockStartMinutes = blockStart.hours * 60 + blockStart.minutes;
    const dayStartMinutes = startHour * 60;
    const offsetMinutes = blockStartMinutes - dayStartMinutes;
    return (offsetMinutes / 60) * 60; // 60px per hour
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, isToday && styles.todayHeader]}>
        <Text style={[styles.dayName, isToday && styles.todayText]}>{day.substring(0, 3)}</Text>
        <Text style={[styles.date, isToday && styles.todayText]}>{formatDateShort(date)}</Text>
      </View>
      <View style={styles.column}>
        {hours.map((hour) => (
          <TimeSlot
            key={hour}
            hour={hour}
            onPress={() => onSlotPress(hour)}
          />
        ))}
        {blocks.map((block) => {
          const startHour = hours[0];
          const top = getBlockPosition(block, startHour);
          return (
            <View key={block.id} style={[styles.blockWrapper, { top }]}>
              <TimeBlock block={block} onPress={() => onBlockPress(block)} />
            </View>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 120,
    marginHorizontal: 4,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderRadius: 8,
    marginBottom: 8,
  },
  todayHeader: {
    backgroundColor: colors.primary,
  },
  dayName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  date: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  todayText: {
    color: '#FFFFFF',
  },
  column: {
    position: 'relative',
  },
  blockWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
});
