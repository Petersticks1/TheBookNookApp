export type ThemeColors = typeof lightColors;

export const lightColors = {
  primary: '#208AEF',
  primaryLight: '#E6F4FE',
  primaryDark: '#0B62BA',
  background: '#F9FAFB',
  surface: '#FFFFFF',
  text: {
    primary: '#111827',
    secondary: '#4B5563',
    light: '#9CA3AF',
    inverse: '#FFFFFF',
  },
  border: '#E5E7EB',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  rating: '#FBBF24',
  transparent: 'transparent',
};

export const darkColors: ThemeColors = {
  primary: '#208AEF', // Keep primary brand color same or slightly adjust if needed
  primaryLight: '#0B62BA', // Inverse for dark mode
  primaryDark: '#E6F4FE',
  background: '#111827', // Very dark gray/black
  surface: '#1F2937', // Slightly lighter gray for cards
  text: {
    primary: '#F9FAFB',
    secondary: '#D1D5DB',
    light: '#9CA3AF',
    inverse: '#111827',
  },
  border: '#374151',
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
  rating: '#FBBF24',
  transparent: 'transparent',
};
