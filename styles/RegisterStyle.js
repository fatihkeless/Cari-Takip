import { StyleSheet,Dimensions } from 'react-native';
import { colors } from './colors'; // Adjust the import path as necessary

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
   safeArea: {
        backgroundColor: colors.background,
  },
  safeAreaContainer: {
     flex: 1,
        backgroundColor: colors.background,
  },
  pageContainer: {
    flex: 1,
    backgroundColor: colors.MainContainerBackground,
  },
  container: {
    paddingHorizontal: colors.mainPadingHorizantal,
    paddingVertical: colors.mainPadingVertical,
  },
  title: {
    fontSize: colors.fontSizeText,
    fontWeight: 'bold',
    marginBottom: colors.mainPadingHorizantal,
    color: colors.ustBaslikRengi,
    textAlign: 'left',  // Sol hizalı başlık
  },
  input: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: colors.mainPadingHorizantal,
    marginBottom: height * 0.0125,
    borderRadius: height * 0.006,
    textAlign: 'left',  // Sol hizalı input
    borderWidth: 1,     // Kenar çizgisi kalınlığı
    borderColor: colors.border,
    color: colors.text,
    fontSize: colors.fontSizeText,
    height: colors.inputHeight ,
  },
  button: {
    backgroundColor: colors.uygulamaRengi,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: height * 0.012,
    marginTop: height * 0.0125,
    height:colors.buttonHeight,
  },
  buttonText: {
    color: colors.secondText,
    fontWeight: 'bold',
    fontSize: colors.fontSizeText,
  },
  errorText: {
    color: colors.uygulamaRengi,
    fontSize: colors.fontSizeTextMini,
    marginBottom: height * 0.0125,
  },
  inputError: {
    borderColor: colors.uygulamaRengi,
    borderWidth: 1,
  },
  passwordContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: height * 0.006,
    marginBottom: height * 0.0125,
    paddingHorizontal: colors.mainPadingHorizantal,
  },
  passwordInput: {
    flex: 1,  // Giriş alanı esnek olacak, boşluğu dolduracak
    color: colors.text,
    fontSize: colors.fontSizeText,
    height: colors.inputHeight,
    padding:0
  },
  eyeIcon: {
    marginLeft: height * 0.0125,  // Göz ikonunu input'tan biraz ayırıyoruz
  },

  sozlesmeContainer:{
    flexDirection:'row',
    marginTop:colors.mainPadingHorizantal,
    flexWrap: 'wrap',
  },

  sozlesmeText:{
    fontSize:colors.fontSizeTextMini,
    color:colors.text,
    lineHeight:colors.fontSizeTextMini * 1.4
  },
  sozlesmeTextTik:{
    fontSize:colors.fontSizeTextMini,
    color:colors.uygulamaRengi,
    textDecorationLine: 'underline',
    lineHeight:colors.fontSizeTextMini * 1.4
  },

    modalView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white', // Arka plan rengini beyaz yap
        padding: colors.mainPadingHorizantal,
        borderRadius: height * 0.012, // İsteğe bağlı: köşeleri yuvarlamak için
    },
    modalHeader: {
        fontSize: colors.fontSizeTextMaxi,
        fontWeight: 'bold',
        color: colors.text, // Başlık rengini koruyun veya istediğiniz renge ayarlayın
        marginBottom: colors.mainPadingHorizantal,
    },
    modalText: {
        color: colors.text, // Yazı rengini colors.text olarak ayarlayın
        fontSize: colors.fontSizeText,
        textAlign: 'left',
        lineHeight: height * 0.028, // Daha fazla boşluk için lineHeight'ı artırın
        marginBottom: colors.mainPadingHorizantal, // Paragraflar arasında boşluk
    },
    modalTextBold: {
        fontWeight: 'bold',
        marginTop: colors.mainPadingHorizantal/2,
    },

    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: colors.mainPadingHorizantal,
    },
    closeButton: {
        backgroundColor: 'gray',
        padding: colors.mainPadingHorizantal/2,
        borderRadius: height * 0.008,
        flex: 1,
        marginRight: colors.mainPadingHorizantal/2,
    },
    agreeButton: {
        backgroundColor: colors.uygulamaRengi,
        padding: colors.mainPadingHorizantal/2,
        borderRadius: height * 0.008,
        flex: 1,
        marginLeft: colors.mainPadingHorizantal/2,
    },
    buttonText: {
        color: 'white',
        textAlign: 'center',
    },
});

export default styles;


