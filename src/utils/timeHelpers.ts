import { DayOfWeek, TimeBlock } from '../types';

// Get current week days (Monday to Sunday)
export const getCurrentWeekDays = (): Date[] => {
  const today = new Date();
  const currentDay = today.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const monday = new Date(today);
  
  // Adjust to Monday (if Sunday, go back 6 days, otherwise go back currentDay - 1 days)
  const daysFromMonday = currentDay === 0 ? 6 : currentDay - 1;
  monday.setDate(today.getDate() - daysFromMonday);
  monday.setHours(0, 0, 0, 0);
  
  const weekDays: Date[] = [];
  for (let i = 0; i < 7; i++) {
    const day = new Date(monday);
    day.setDate(monday.getDate() + i);
    weekDays.push(day);
  }
  
  return weekDays;
};

// Format time from Date object to "HH:MM" string
export const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

// Parse time string "HH:MM" to { hours, minutes }
export const parseTime = (time: string): { hours: number; minutes: number } => {
  const [hours, minutes] = time.split(':').map(Number);
  return { hours, minutes };
};

// Get block duration in minutes
export const getBlockDuration = (startTime: string, endTime: string): number => {
  const start = parseTime(startTime);
  const end = parseTime(endTime);
  
  const startMinutes = start.hours * 60 + start.minutes;
  const endMinutes = end.hours * 60 + end.minutes;
  
  return endMinutes - startMinutes;
};

// Check if two blocks overlap
export const blocksOverlap = (block1: TimeBlock, block2: TimeBlock): boolean => {
  if (block1.day !== block2.day) return false;
  if (block1.id === block2.id) return false;
  
  const start1 = parseTime(block1.startTime);
  const end1 = parseTime(block1.endTime);
  const start2 = parseTime(block2.startTime);
  const end2 = parseTime(block2.endTime);
  
  const start1Minutes = start1.hours * 60 + start1.minutes;
  const end1Minutes = end1.hours * 60 + end1.minutes;
  const start2Minutes = start2.hours * 60 + start2.minutes;
  const end2Minutes = end2.hours * 60 + end2.minutes;
  
  return (
    (start1Minutes < end2Minutes && end1Minutes > start2Minutes) ||
    (start2Minutes < end1Minutes && end2Minutes > start1Minutes)
  );
};

// Check if a date is today
export const isToday = (date: Date): boolean => {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

// Get day name from date
export const getDayName = (date: Date): DayOfWeek => {
  const dayNames: DayOfWeek[] = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  return dayNames[date.getDay()];
};

// Format date to short string (e.g., "15 Ene")
export const formatDateShort = (date: Date): string => {
  const day = date.getDate();
  const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  const month = months[date.getMonth()];
  return `${day} ${month}`;
};

// Get hours array for the schedule
export const getHoursArray = (startHour: number, endHour: number): number[] => {
  const hours: number[] = [];
  for (let hour = startHour; hour <= endHour; hour++) {
    hours.push(hour);
  }
  return hours;
};

// Format hour to display string (e.g., "07:00", "14:00")
export const formatHour = (hour: number): string => {
  return `${hour.toString().padStart(2, '0')}:00`;
};
