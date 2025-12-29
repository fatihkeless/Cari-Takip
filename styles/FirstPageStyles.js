import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors'; // Adjust the import path as necessary

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: colors.mainPadingHorizantal,
    paddingVertical: colors.mainPadingVertical,
  },
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topYellowContainer: {
    height: height * 0.6,
    backgroundColor: '#FFE066', // Sarı renk
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    position: 'relative',
  },
  bottomWhiteContainer: {
    height: height * 0.4,
    backgroundColor: '#fff',
    marginTop: -14,
    paddingVertical: colors.mainPadingVertical,
    
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'column',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    width: '100%',
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: colors.mainPadingHorizantal,
    flex: 1,
  },
  controlsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: colors.mainPadingHorizantal,
  },
  buttonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: height * 0.02,
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: 'auto',
    resizeMode: 'cover',
  },
  imageContainer: {
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: height * 0.3,
    marginBottom: 0,
    zIndex: 1,
  },
  sliderImage: {
    width: '100%',
    height: height,
    resizeMode: 'contain',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    width: '100%',
  },
  title: {
    fontSize: colors.fontSizeTextLarge * 1.2,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: height * 0.02,
  },
  description: {
    fontSize: colors.fontSizeText,
    color: colors.thirdText,
    textAlign: 'center',
    marginBottom: height * 0.03,
    marginHorizontal: height * 0.012,
  },
  button: {
    backgroundColor: colors.uygulamaRengi,
    borderRadius: height * 0.02,
    height: colors.buttonHeight,
    justifyContent: 'center',
    alignItems: 'center',
    width:height * 0.40 ,
    marginVertical: height * 0.012,
  },
  buttonText: {
    color: colors.secondText,
    fontSize: colors.fontSizeTextLarge,
    fontWeight: 'bold',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.02,
  },
  indicatorWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: height * 0.02,
  },
  indicatorTouchable: {
    padding: height * 0.005,
  },
  indicatorDot: {
    width: height * 0.02,
    height: height * 0.007,
    borderRadius: height * 0.0035,
    backgroundColor: colors.uygulamaRengiDisabled,
    marginHorizontal: height * 0.002,
    overflow: 'hidden',
    position: 'relative',
  },
  indicatorDotActive: {
    width: height * 0.04,
    backgroundColor: colors.uygulamaRengiDisabled,
  },
  indicatorDotProgress: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: '100%',
    backgroundColor: colors.uygulamaRengi,
    borderRadius: height * 0.0035,
  },
  bottomText: {
    fontSize: colors.fontSizeTextMini,
    color: colors.thirdText,
    textAlign: 'center',
    marginBottom: height * 0.02,
  },
  linkText: {
    color: colors.uygulamaRengi,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  slideContainer: {
    flex: 1,
  },
});

export default styles;
