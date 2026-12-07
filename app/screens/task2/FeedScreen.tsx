import { Ionicons } from '@expo/vector-icons';
import { ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radii, sizes, spacing, typography } from '../../theme';

type Props = {
  onBack: () => void;
};

// Task 2, screen 2 (right screenshot).
// The photo is the background of a flex column:
//   top row   -> back button
//   body row  -> headline column (flex: 1, text pushed to the bottom)
//                + progress track on the right (stretches top to bottom)
export default function FeedScreen({ onBack }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ImageBackground
        source={require('../../../assets/images/story-power-plant.jpg')}
        style={styles.photo}
        imageStyle={styles.photoImage}
        resizeMode="cover"
      >
        <View style={styles.topRow}>
          <Pressable style={styles.backButton} onPress={onBack}>
            <Ionicons name="chevron-back" size={sizes.icon.lg} color={colors.text} />
          </Pressable>
        </View>

        <View style={styles.body}>
          <View style={styles.headlineColumn}>
            <Text style={styles.headline}>Creating energy hurricanes in the environment.</Text>
          </View>

          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  photo: {
    flex: 1, // fills everything between the status bar and the tab bar
    flexDirection: 'column',
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    overflow: 'hidden',
  },
  photoImage: {
    // ImageBackground only stretches the picture if it is told the size.
    // Without this, it draws the photo at its own pixel size instead.
    width: '100%',
    height: '100%',
  },
  topRow: {
    flexDirection: 'row',
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  backButton: {
    width: sizes.backButton,
    height: sizes.backButton,
    borderRadius: radii.full,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    flexDirection: 'row',
  },
  headlineColumn: {
    flex: 1,
    justifyContent: 'flex-end', // headline sits at the bottom of the photo
    paddingLeft: spacing.lg,
    paddingBottom: spacing.xl,
  },
  headline: {
    ...typography.display,
    maxWidth: sizes.storyHeadlineWidth,
    color: colors.text,
  },
  progressTrack: {
    alignSelf: 'stretch', // runs the full height of the body row
    width: sizes.storyTrack.width,
    marginTop: sizes.storyTrack.top,
    marginBottom: sizes.storyTrack.bottom,
    marginRight: spacing.lg,
    borderRadius: radii.xs,
    backgroundColor: colors.track,
  },
  progressFill: {
    height: sizes.storyTrack.fillHeight,
    borderRadius: radii.xs,
    backgroundColor: colors.text,
  },
});
