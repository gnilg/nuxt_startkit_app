import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

const MyPreset = definePreset(Aura, {
  semantic: {
    primary: {
      50:  'rgb(var(--color-primary) / 0.05)',
      100: 'rgb(var(--color-primary) / 0.10)',
      200: 'rgb(var(--color-primary) / 0.20)',
      300: 'rgb(var(--color-primary) / 0.40)',
      400: 'rgb(var(--color-primary) / 0.60)',
      500: 'rgb(var(--color-primary))',
      600: 'rgb(var(--color-primary) / 0.90)',
      700: 'rgb(var(--color-primary) / 0.80)',
      800: 'rgb(var(--color-primary) / 0.70)',
      900: 'rgb(var(--color-primary) / 0.60)',
      950: 'rgb(var(--color-primary) / 0.50)',
    },

    colorScheme: {
      light: {
        primary: {
          color:           'rgb(var(--color-primary))',
          inverseColor:    '#ffffff',
          hoverColor:      'rgb(var(--color-primary) / 0.85)',
          activeColor:     'rgb(var(--color-primary) / 0.70)',
        },
        highlight: {
          background:      'rgb(var(--color-primary) / 0.10)',
          focusBackground: 'rgb(var(--color-primary) / 0.20)',
          color:           'rgb(var(--color-primary))',
          focusColor:      'rgb(var(--color-primary))',
        },
        focusRing: {
          color:  'rgb(var(--color-accent) / 0.30)',
          shadow: 'none',
        },
      },
      dark: {
        primary: {
          color:        'rgb(var(--color-primary))',
          inverseColor: 'rgb(var(--color-primary) / 0.10)',
          hoverColor:   'rgb(var(--color-primary) / 0.85)',
          activeColor:  'rgb(var(--color-primary) / 0.70)',
        },
        highlight: {
          background:      'rgb(var(--color-primary) / 0.20)',
          focusBackground: 'rgb(var(--color-primary) / 0.30)',
          color:           'rgb(var(--color-primary))',
          focusColor:      'rgb(var(--color-primary))',
        },
      },
    },
  }
});

export default {
  preset: MyPreset,
  options: {
    darkModeSelector: '.dark',  // ← aligné avec Tailwind
  }
};