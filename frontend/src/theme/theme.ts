import {DefaultTheme as NavigationDefaultTheme} from '@react-navigation/native';
import {MD3LightTheme} from 'react-native-paper';

const palette = {
  emerald: '#0E8F68',
  deepTeal: '#0B5D4A',
  mint: '#D8F3E7',
  sand: '#F5F0E6',
  charcoal: '#1F2A2D',
  sunrise: '#FFB454',
  coral: '#F76E5C',
  white: '#FFFFFF',
};

export const appTheme = {
  ...MD3LightTheme,
  roundness: 18,
  colors: {
    ...MD3LightTheme.colors,
    primary: palette.emerald,
    secondary: palette.sunrise,
    tertiary: palette.coral,
    background: palette.sand,
    surface: palette.white,
    surfaceVariant: palette.mint,
    onSurface: palette.charcoal,
    outline: '#A8C4B7',
  },
};

export const navigationTheme = {
  ...NavigationDefaultTheme,
  colors: {
    ...NavigationDefaultTheme.colors,
    background: palette.sand,
    card: palette.white,
    primary: palette.emerald,
    text: palette.charcoal,
    border: '#DCE7E1',
  },
};
