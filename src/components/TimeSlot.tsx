import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme/colors';

interface TimeSlotProps {
  hour: number;
  onPress: () => void;
}

export const TimeSlot: React.FC<TimeSlotProps> = ({ hour, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.6}
    >
      <View style={styles.emptySlot} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    justifyContent: 'center',
  },
  emptySlot: {
    flex: 1,
    backgroundColor: colors.surface,
    marginVertical: 2,
    borderRadius: 4,
  },
});
