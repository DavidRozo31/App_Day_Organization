import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import { TimeBlock as TimeBlockType } from '../types';
import { getCategoryById } from '../utils/categories';
import { getBlockDuration } from '../utils/timeHelpers';

interface TimeBlockProps {
  block: TimeBlockType;
  onPress: () => void;
}

export const TimeBlock: React.FC<TimeBlockProps> = ({ block, onPress }) => {
  const category = getCategoryById(block.categoryId);
  const duration = getBlockDuration(block.startTime, block.endTime);
  const height = (duration / 60) * 60; // 60px per hour

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          height: height,
          backgroundColor: category ? category.color + '20' : '#E0E0E0',
          borderLeftColor: category?.color || '#757575',
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {block.title}
        </Text>
        <Text style={styles.time} numberOfLines={1}>
          {block.startTime} - {block.endTime}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    borderRadius: 8,
    borderLeftWidth: 4,
    padding: 8,
    marginVertical: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 2,
  },
  time: {
    fontSize: 12,
    color: '#757575',
  },
});
