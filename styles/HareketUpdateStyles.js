import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
      safeArea: {
        backgroundColor: '#fff',
  },
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
    },
    popup: {
        backgroundColor: '#fff',
        paddingHorizontal: colors.mainPadingHorizantal,
        borderTopRightRadius: height * 0.025,
        borderTopLeftRadius: height * 0.025,
        width: '100%',
        height: '100%',
    },
    closeIcon: {
        position: 'relative',
    },
    popupTitleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        marginVertical: colors.mainPadingVertical,
    },
    saveButton: {
        paddingVertical: colors.mainPadingHorizantal / 3,
        paddingHorizontal: height * 0.020,
        borderRadius: height * 0.04,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
    },
    inputWrapper: {
       
    },
    inputContainer: {
        borderWidth: 2,
        borderColor: colors.uygulamaRengi,
        borderRadius: height * 0.02,
        padding: colors.mainPadingHorizantal,
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5, // Infocarı input'tan biraz ayırmak için
    },
    input: {
        textAlignVertical: 'top',
        fontSize: colors.fontSizeText,
        color: colors.text,
        height: height * 0.27, // TitleContainer'ı kapsadığı için yükseklik ayarlandı
        paddingHorizontal:0,
        lineHeight:colors.lineHeight
    },
    characterCount: {
        color: colors.text,
        fontSize: colors.fontSizeText - 2,
    },
    identityLabel: {
        fontSize: colors.fontSizeText,
        fontWeight:'600',
        color: colors.uygulamaRengi,
    },
    
    
});

export default styles;