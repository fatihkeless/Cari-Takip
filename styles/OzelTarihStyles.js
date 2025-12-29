import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors'; // Adjust the import path as necessary

const { height, width } = Dimensions.get('window');

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: colors.MainContainerBackground,
    justifyContent: 'space-between',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: colors.mainPadingHorizantal,
    paddingVertical: colors.mainPadingVertical,
  },
  title: {
    fontSize: colors.fontSizeText,
    fontWeight: 'bold',
    marginBottom: colors.mainPadingHorizantal,
    color: colors.ustBaslikRengi,
    textAlign: 'left',
  },
  text: {
    fontSize: colors.fontSizeText,
    color: colors.text,
    lineHeight: colors.lineHeight,
    marginBottom: colors.mainPadingHorizantal,
  },
  // TouchableOpacity için düzenlenmiş input stili
  input: {
    width: '100%',
    justifyContent: 'center', // Text'i dikey olarak ortalar
    paddingHorizontal: colors.mainPadingHorizantal,
    paddingVertical: height * 0.015, // Dikey padding ekledim
    marginBottom: height * 0.0125,
    borderRadius: height * 0.006,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardBackground || colors.MainContainerBackground, // Input arka planı
    height: colors.inputHeight,
    // iOS için önemli touch özellikleri
    minHeight: 44, // iOS için minimum dokunma alanı
  },
  // Input içindeki text için ayrı stil
  inputText: {
    fontSize: colors.fontSizeText,
    color: colors.text,
    textAlign: 'left',
  },
  // Placeholder text için stil
  inputPlaceholderText: {
    fontSize: colors.fontSizeText,
    color: colors.text,
    opacity: 0.6,
    textAlign: 'left',
  },
  buttonWrapper: {
    paddingHorizontal: colors.mainPadingHorizantal,
    paddingBottom: height * 0.02,
    backgroundColor: colors.MainContainerBackground,
  },
  button: {
    backgroundColor: colors.uygulamaRengi,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: height * 0.012,
    height: colors.buttonHeight,
    // iOS için minimum dokunma alanı
    minHeight: 44,
  },
  disabledButton: {
    backgroundColor: colors.uygulamaRengiDisabled,
    opacity: 0.8,
  },
  buttonText: {
    color: colors.secondText,
    fontWeight: 'bold',
    fontSize: colors.fontSizeText,
  },
});

export default styles;