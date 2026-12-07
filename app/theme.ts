import { Platform, type TextStyle, type ViewStyle } from 'react-native';

// Design tokens for the Energy Invest app.
// Every colour, gap, corner radius, font, size and shadow the components use
// comes from this file, so changing a value here changes it everywhere.

// ---------- Colours ----------
// Named by what they are used for, not by what colour they are, so a
// component asks for "surface" instead of "#151C1A".
export const colors = {
  background: '#0C100F', // screen background
  surface: '#151C1A', // stock cards
  surfaceRaised: '#263731', // total investment card
  pill: '#1E2925', // "See all" button
  badge: 'rgba(255, 255, 255, 0.12)', // little change badge on a card
  badgeStrong: 'rgba(255, 255, 255, 0.15)', // "aggregated increase" pill
  overlay: 'rgba(255, 236, 200, 0.3)', // round back button on the story
  track: 'rgba(252, 243, 235, 0.35)', // story progress track
  text: '#FCF3EB', // all text and icons
  textMuted: 'rgba(252, 243, 235, 0.6)', // secondary text
  positive: '#6FCF97', // growth numbers
  shadow: '#000000',
  testSurface: '#E9E4DD', // light backdrop used to check shadows (Task 3)
} as const;

// ---------- Spacing ----------
// One scale for padding, margin and gap. Components pick a step from it
// instead of typing their own numbers.
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

// ---------- Corner radii ----------
export const radii = {
  xs: 2, // thin bars such as the tab indicator
  sm: 8, // images inside cards, small badges
  md: 12,
  lg: 16, // cards
  xl: 24, // the big story photo
  full: 999, // pills and circles
} as const;

// ---------- Typography ----------
export const fonts = {
  light: 'Outfit_300Light',
  regular: 'Outfit_400Regular',
  medium: 'Outfit_500Medium',
  semiBold: 'Outfit_600SemiBold',
} as const;

export const fontSizes = {
  xs: 10,
  sm: 11,
  md: 12,
  base: 15,
  lg: 16,
  xl: 20,
  display: 38,
} as const;

// Ready-made text styles. A component spreads one of these instead of
// setting fontFamily and fontSize by hand.
export const typography = {
  caption: { fontFamily: fonts.light, fontSize: fontSizes.xs },
  small: { fontFamily: fonts.light, fontSize: fontSizes.sm },
  smallStrong: { fontFamily: fonts.semiBold, fontSize: fontSizes.sm },
  label: { fontFamily: fonts.regular, fontSize: fontSizes.md },
  labelLight: { fontFamily: fonts.light, fontSize: fontSizes.md },
  body: { fontFamily: fonts.regular, fontSize: fontSizes.base },
  title: { fontFamily: fonts.medium, fontSize: fontSizes.base },
  amount: { fontFamily: fonts.semiBold, fontSize: fontSizes.lg },
  heading: { fontFamily: fonts.semiBold, fontSize: fontSizes.xl },
  display: { fontFamily: fonts.semiBold, fontSize: fontSizes.display, lineHeight: 48 },
} satisfies Record<string, TextStyle>;

// ---------- Fixed sizes ----------
export const sizes = {
  icon: { xs: 10, sm: 12, md: 14, lg: 22, xl: 24 },
  stockCard: { width: 166, imageHeight: 120 },
  totalCard: { height: 84, plantWidth: 95, plantHeight: 81 },
  mapHeight: 158,
  backButton: 40,
  tabIndicator: { width: 24, height: 3 },
  storyTrack: { width: 2, fillHeight: 38, top: 70, bottom: 48 },
  storyHeadlineWidth: 270,
  listRow: 64, // Task 1 rows all share this height
  listThumb: 44,
} as const;

// ---------- Shadows (Task 3) ----------
// iOS and Android draw shadows in completely different ways:
//  - iOS uses four shadow* properties (colour, offset, opacity, blur radius).
//  - Android ignores those and uses `elevation`, a single number that tells
//    the system how high the view floats. Android works out the shadow
//    itself, and `shadowColor` only tints it on Android 9 (API 28) and up.
// Platform.select picks the right object for whichever platform is running.
export const shadows = {
  card: Platform.select<ViewStyle>({
    ios: {
      shadowColor: colors.shadow,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
    },
    android: {
      elevation: 8,
      shadowColor: colors.shadow,
    },
    default: {
      boxShadow: '0px 6px 16px rgba(0, 0, 0, 0.35)', // web preview
    },
  }),
  none: {} as ViewStyle,
};

const theme = { colors, spacing, radii, fonts, fontSizes, typography, sizes, shadows };

export type Theme = typeof theme;
export default theme;
