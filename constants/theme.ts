// theme.ts
import { Colors } from './colors';
import { Sizes } from './sizes';
import { Fonts } from './fonts';

export const LightTheme = {
  colors: {
    background: Colors.offWhite,
    text: Colors.darkBlue,
    primary: Colors.orange,
    secondary: Colors.lightOrange,
    border: Colors.grayLight2,
    placeholder: Colors.grayLight3,
    success: '#28A745',
    error: '#DC3545',
    warning: '#FFC107',
    info: '#17A2B8',
  },
  sizes: {
    ...Sizes, // spread all your sizes
  },
  fonts: {
    ...Fonts, // spread all your fonts
  },
};

export const DarkTheme = {
  colors: {
    background: Colors.darkBlue,
    text: Colors.offWhite,
    primary: Colors.lightOrange,
    secondary: Colors.orange,
    border: Colors.grayLight4,
    placeholder: Colors.grayLight5,
    success: '#28A745',
    error: '#DC3545',
    warning: '#FFC107',
    info: '#17A2B8',
  },
  sizes: {
    ...Sizes,
  },
  fonts: {
    ...Fonts,
  },
};

// You can export a default theme for now
export const DefaultTheme = LightTheme;
