import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import {
  Appbar,
  TextInput,
  Button,
  Text,
  Portal,
  Modal,
} from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { TimeBlock, DayOfWeek, Category } from '../types';
import { CategoryChip } from '../components/CategoryChip';
import { loadBlocks, saveBlocks, loadSettings } from '../storage/scheduleStorage';
import { blocksOverlap, formatTime } from '../utils/timeHelpers';
import { colors } from '../theme/colors';

interface AddBlockScreenProps {
  navigation: any;
  route: any;
}

const DAYS: DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const DAY_LABELS: Record<DayOfWeek, string> = {
  Monday: 'Lun',
  Tuesday: 'Mar',
  Wednesday: 'Mié',
  Thursday: 'Jue',
  Friday: 'Vie',
  Saturday: 'Sáb',
  Sunday: 'Dom',
};

export const AddBlockScreen: React.FC<AddBlockScreenProps> = ({
  navigation,
  route,
}) => {
  const existingBlock = route.params?.block;
  const preselectedDay = route.params?.day;
  const preselectedHour = route.params?.hour;

  const [title, setTitle] = useState(existingBlock?.title || '');
  const [description, setDescription] = useState(existingBlock?.description || '');
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(
    existingBlock?.day || preselectedDay || 'Monday'
  );
  const [startTime, setStartTime] = useState<Date>(() => {
    if (existingBlock) {
      const [hours, minutes] = existingBlock.startTime.split(':').map(Number);
      const date = new Date();
      date.setHours(hours, minutes, 0, 0);
      return date;
    } else if (preselectedHour !== undefined) {
      const date = new Date();
      date.setHours(preselectedHour, 0, 0, 0);
      return date;
    }
    const date = new Date();
    date.setHours(9, 0, 0, 0);
    return date;
  });
  const [endTime, setEndTime] = useState<Date>(() => {
    if (existingBlock) {
      const [hours, minutes] = existingBlock.endTime.split(':').map(Number);
      const date = new Date();
      date.setHours(hours, minutes, 0, 0);
      return date;
    } else if (preselectedHour !== undefined) {
      const date = new Date();
      date.setHours(preselectedHour + 1, 0, 0, 0);
      return date;
    }
    const date = new Date();
    date.setHours(10, 0, 0, 0);
    return date;
  });
  const [selectedCategory, setSelectedCategory] = useState(
    existingBlock?.categoryId || 'study'
  );
  const [categories, setCategories] = useState<Category[]>([]);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const settings = await loadSettings();
    setCategories(settings.categories);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Por favor ingresa un título');
      return;
    }

    if (endTime <= startTime) {
      Alert.alert('Error', 'La hora de fin debe ser después de la hora de inicio');
      return;
    }

    const newBlock: TimeBlock = {
      id: existingBlock?.id || Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      day: selectedDay,
      startTime: formatTime(startTime),
      endTime: formatTime(endTime),
      categoryId: selectedCategory,
      createdAt: existingBlock?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      const blocks = await loadBlocks();
      const otherBlocks = blocks.filter((b) => b.id !== newBlock.id);

      const hasOverlap = otherBlocks.some((block) =>
        blocksOverlap(block, newBlock)
      );

      if (hasOverlap) {
        Alert.alert(
          'Conflicto de horario',
          'Ya existe un bloque en este horario. ¿Deseas continuar de todos modos?',
          [
            { text: 'Cancelar', style: 'cancel' },
            {
              text: 'Continuar',
              onPress: async () => {
                await saveBlocks([...otherBlocks, newBlock]);
                navigation.goBack();
              },
            },
          ]
        );
        return;
      }

      await saveBlocks([...otherBlocks, newBlock]);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el bloque');
      console.error('Error saving block:', error);
    }
  };

  const handleDelete = async () => {
    if (!existingBlock) return;

    Alert.alert(
      'Eliminar bloque',
      '¿Estás seguro de que quieres eliminar este bloque?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              const blocks = await loadBlocks();
              const updatedBlocks = blocks.filter((b) => b.id !== existingBlock.id);
              await saveBlocks(updatedBlocks);
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'No se pudo eliminar el bloque');
              console.error('Error deleting block:', error);
            }
          },
        },
      ]
    );
  };

  const onStartTimeChange = (event: any, selectedDate?: Date) => {
    setShowStartTimePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setStartTime(selectedDate);
    }
  };

  const onEndTimeChange = (event: any, selectedDate?: Date) => {
    setShowEndTimePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setEndTime(selectedDate);
    }
  };

  return (
    <View style={styles.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content
          title={existingBlock ? 'Editar Bloque' : 'Nuevo Bloque'}
        />
      </Appbar.Header>

      <ScrollView style={styles.content}>
        <TextInput
          label="Título *"
          value={title}
          onChangeText={setTitle}
          mode="outlined"
          style={styles.input}
        />

        <TextInput
          label="Descripción"
          value={description}
          onChangeText={setDescription}
          mode="outlined"
          multiline
          numberOfLines={3}
          style={styles.input}
        />

        <Text style={styles.sectionTitle}>Día</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.daysScroll}
        >
          {DAYS.map((day) => (
            <Button
              key={day}
              mode={selectedDay === day ? 'contained' : 'outlined'}
              onPress={() => setSelectedDay(day)}
              style={styles.dayButton}
              compact
            >
              {DAY_LABELS[day]}
            </Button>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Hora de inicio</Text>
        <Button
          mode="outlined"
          onPress={() => setShowStartTimePicker(true)}
          style={styles.timeButton}
        >
          {formatTime(startTime)}
        </Button>

        {showStartTimePicker && (
          <DateTimePicker
            value={startTime}
            mode="time"
            is24Hour={true}
            display="default"
            onChange={onStartTimeChange}
          />
        )}

        <Text style={styles.sectionTitle}>Hora de fin</Text>
        <Button
          mode="outlined"
          onPress={() => setShowEndTimePicker(true)}
          style={styles.timeButton}
        >
          {formatTime(endTime)}
        </Button>

        {showEndTimePicker && (
          <DateTimePicker
            value={endTime}
            mode="time"
            is24Hour={true}
            display="default"
            onChange={onEndTimeChange}
          />
        )}

        <Text style={styles.sectionTitle}>Categoría</Text>
        <View style={styles.categoriesContainer}>
          {categories.map((category) => (
            <CategoryChip
              key={category.id}
              category={category}
              selected={selectedCategory === category.id}
              onPress={() => setSelectedCategory(category.id)}
            />
          ))}
        </View>

        <Button
          mode="contained"
          onPress={handleSave}
          style={styles.saveButton}
        >
          Guardar
        </Button>

        {existingBlock && (
          <Button
            mode="outlined"
            onPress={handleDelete}
            style={styles.deleteButton}
            textColor={colors.error}
          >
            Eliminar
          </Button>
        )}
      </ScrollView>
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
    padding: 16,
  },
  input: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: colors.text,
  },
  daysScroll: {
    marginBottom: 24,
  },
  dayButton: {
    marginRight: 8,
  },
  timeButton: {
    marginBottom: 24,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  saveButton: {
    marginTop: 8,
    marginBottom: 16,
  },
  deleteButton: {
    marginBottom: 32,
    borderColor: colors.error,
  },
});
