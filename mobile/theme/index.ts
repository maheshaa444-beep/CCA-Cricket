export const Colors = {
  black: '#111413',
  red: '#C8102E',
  green: '#0B7A3E',
  white: '#FFFFFF',
  offWhite: '#F6F7F5',
  grey: '#5F6662',
  amber: '#F2A900',
  // Scale for convenience if needed, mapping to primary tokens
  gray: {
    100: '#F6F7F5',
    200: '#E5E7E5',
    300: '#D1D5D2',
    400: '#A3A8A4',
    500: '#7B817C',
    600: '#5F6662',
    700: '#434845',
    800: '#272B28',
    900: '#111413',
  },
}

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
}

export const Typography = {
  h1: {
    fontFamily: 'BarlowCondensed_700Bold',
    fontSize: 32,
    fontWeight: 'bold' as const,
  },
  h2: {
    fontFamily: 'BarlowCondensed_600SemiBold',
    fontSize: 24,
    fontWeight: '600' as const,
  },
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    fontWeight: 'normal' as const,
  },
}
