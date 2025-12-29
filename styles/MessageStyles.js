import { StyleSheet,Dimensions } from 'react-native';
import { colors } from './colors'; // Adjust the import path as necessary

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
    messageContainer: {
      position: 'absolute',
      bottom: colors.mainPadingHorizantal*6.5,
      alignSelf: 'center', // Center horizontally
      paddingVertical: colors.mainPadingHorizantal/1.5,
      paddingHorizontal: colors.mainPadingHorizantal/1.5,
      borderRadius: colors.mainPadingHorizantal/2,
      flexDirection: 'row',
      justifyContent: 'center', // Center vertically
      zIndex: 1000,
      
    },
    messageText: {
      color: colors.secondText,
      fontSize: colors.fontSizeText,
    },
  });

export default styles;
