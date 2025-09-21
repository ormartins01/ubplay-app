import { Text, View, StyleSheet } from 'react-native';

export const EditScreenInfo = ({ path }: { path: string }) => {
  const title = 'Open up the code for this screen:';
  const description =
    'Change any of the text, save the file, and your app will automatically update.';

  return (
    <View>
      <View style={styles.getStartedContainer}>
        <Text style={styles.getStartedText}>{title}</Text>
        <View style={[styles.codeHighlightContainer, styles.homeScreenFilename]}>
          <Text>{path}</Text>
        </View>
        <Text style={styles.getStartedText}>{description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  codeHighlightContainer: {
    borderRadius: 6, // rounded-md
    paddingHorizontal: 4, // px-1
  },
  getStartedContainer: {
    alignItems: 'center',
    marginHorizontal: 48, // mx-12
  },
  getStartedText: {
    fontSize: 18, // text-lg
    lineHeight: 24, // leading-6
    textAlign: 'center',
  },
  helpContainer: {
    alignItems: 'center',
    marginHorizontal: 20, // mx-5
    marginTop: 16, // mt-4
  },
  helpLink: {
    paddingVertical: 16, // py-4
  },
  helpLinkText: {
    textAlign: 'center',
  },
  homeScreenFilename: {
    marginVertical: 8, // my-2
  },
});
