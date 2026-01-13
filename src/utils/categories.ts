import { Category } from '../types';
import { categoryColors } from '../theme/colors';

// Predefined categories with colors and icons
export const defaultCategories: Category[] = [
  {
    id: 'study',
    name: 'Estudio',
    color: categoryColors.study,
    icon: 'school',
  },
  {
    id: 'work',
    name: 'Trabajo',
    color: categoryColors.work,
    icon: 'briefcase',
  },
  {
    id: 'exercise',
    name: 'Ejercicio',
    color: categoryColors.exercise,
    icon: 'dumbbell',
  },
  {
    id: 'food',
    name: 'Comida',
    color: categoryColors.food,
    icon: 'food',
  },
  {
    id: 'social',
    name: 'Social',
    color: categoryColors.social,
    icon: 'account-group',
  },
  {
    id: 'personal',
    name: 'Personal',
    color: categoryColors.personal,
    icon: 'account',
  },
  {
    id: 'hobby',
    name: 'Hobby',
    color: categoryColors.hobby,
    icon: 'palette',
  },
  {
    id: 'rest',
    name: 'Descanso',
    color: categoryColors.rest,
    icon: 'sleep',
  },
];

export const getCategoryById = (id: string): Category | undefined => {
  return defaultCategories.find(cat => cat.id === id);
};
