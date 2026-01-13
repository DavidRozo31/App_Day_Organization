// Type definitions for the app

export type DayOfWeek = 
  | 'Monday' 
  | 'Tuesday' 
  | 'Wednesday' 
  | 'Thursday' 
  | 'Friday' 
  | 'Saturday' 
  | 'Sunday';

export interface TimeBlock {
  id: string;
  title: string;
  description?: string;
  day: DayOfWeek;
  startTime: string; // formato "HH:MM"
  endTime: string;   // formato "HH:MM"
  categoryId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface AppSettings {
  startHour: number;
  endHour: number;
  categories: Category[];
}

export interface WeekDay {
  date: Date;
  dayName: DayOfWeek;
  isToday: boolean;
}
