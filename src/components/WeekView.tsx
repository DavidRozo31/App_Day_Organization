import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Text } from 'react-native-paper';
import { TimeBlock, DayOfWeek } from '../types';
import { DayColumn } from './DayColumn';
import { getCurrentWeekDays, getDayName, isToday, formatHour } from '../utils/timeHelpers';
import { colors } from '../theme/colors';

interface WeekViewProps {
  blocks: TimeBlock[];
  hours: number[];
  onBlockPress: (block: TimeBlock) => void;
  onEmptySlotPress: (day: DayOfWeek, hour: number) => void;
}

export const WeekView: React.FC<WeekViewProps> = ({
  blocks,
  hours,
  onBlockPress,
  onEmptySlotPress,
}) => {
  const weekDays = getCurrentWeekDays();

  const getBlocksForDay = (dayName: DayOfWeek): TimeBlock[] => {
    return blocks.filter((block) => block.day === dayName);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.horizontalScroll}
      >
        <View style={styles.timeColumn}>
          <View style={styles.timeHeader} />
          {hours.map((hour) => (
            <View key={hour} style={styles.timeLabel}>
              <Text style={styles.timeText}>{formatHour(hour)}</Text>
            </View>
          ))}
        </View>

        {weekDays.map((date, index) => {
          const dayName = getDayName(date);
          const dayBlocks = getBlocksForDay(dayName);
          return (
            <DayColumn
              key={index}
              day={dayName}
              date={date}
              blocks={dayBlocks}
              hours={hours}
              onBlockPress={onBlockPress}
              onSlotPress={(hour) => onEmptySlotPress(dayName, hour)}
              isToday={isToday(date)}
            />
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  horizontalScroll: {
    flex: 1,
  },
  timeColumn: {
    width: 60,
    marginRight: 8,
  },
  timeHeader: {
    height: 60,
    marginBottom: 8,
  },
  timeLabel: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  timeText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
