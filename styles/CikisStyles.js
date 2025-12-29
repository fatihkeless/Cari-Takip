import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { width,height } = Dimensions.get('window');
const { 
    mainPadingHorizantal, 
    mainPadingVertical, 
    fontSizeText, 
    fontSizeTextLarge,
    uygulamaRengi,
    MainContainerBackground,
    text,
    white,
    buttonHeight,
    uygulamaRengiDisabled,
    secondText
} = colors;

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: MainContainerBackground,
    },
    scrollContainer: {
        flexGrow: 1,
    },
    content: {
        flex: 1,
        padding: mainPadingHorizantal,
    },

    headerContainer:{
        alignItems: 'center',
        marginBottom:height*0.02,
    },
    iconContainer: {
    },

    headerText:{
        marginVertical:height*0.02,
        alignItems: 'center',
    },
    title: {
        fontSize: colors.fontSizeTextMaxi,
        fontWeight: 'bold',
        color: colors.text,
    },
    version: {
        fontSize: colors.fontSizeText,
        color: colors.thirdText,
    },
    logoContainer: {
        alignItems: 'center',
        marginVertical: mainPadingVertical * 2,
    },
    appName: {
        fontSize: fontSizeTextLarge * 1.4,
        fontWeight: '900',
        color: uygulamaRengi,
        marginTop: mainPadingVertical,
    },
    appDescription: {
        fontSize: fontSizeText,
        color: text,
        marginTop: mainPadingVertical / 2,
    },
    
    // Info Container Styles
    infoContainer: {
    },
    infoHeader: {
        marginBottom: mainPadingVertical,
    },
    infoTitle: {
        fontSize: fontSizeText,
        fontWeight: 'bold',
        color: colors.ustBaslikRengi,
    },

    infoBody:{
        borderRadius: height * 0.01,
        padding: colors.mainPadingHorizantal,
        marginBottom: height * 0.02,
        borderWidth: colors.borderWidth, // Kenarlık kalınlığı
        borderColor: colors.border, // Kenarlık rengi
    },
    infoText: {
        color: colors.text,
        fontSize: fontSizeText,
        lineHeight: colors.lineHeight,
    },

    
    // Features Container Styles
    featuresContainer: {
        borderRadius: height * 0.01,
        padding: colors.mainPadingHorizantal,
        marginBottom: height * 0.02,
        borderWidth: colors.borderWidth, // Kenarlık kalınlığı
        borderColor: colors.border, // Kenarlık rengi
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: mainPadingHorizantal / 2,
        paddingVertical: mainPadingVertical / 2,
    },
    featureText: {
        color: colors.text,
        fontSize: fontSizeText,
    },
    
    // Button Styles
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical:colors.mainPadingHorizantal,
        gap: mainPadingHorizantal,
        
    },
    cancelButton: {
        flex: 1,
        height: buttonHeight,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: mainPadingHorizantal / 2,
        backgroundColor: white,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: uygulamaRengi,
        ...commonShadowStyle,
    },
    cancelButtonText: {
        fontSize: fontSizeText,
        fontWeight: '600',
        color: uygulamaRengi,
    },
    logoutButton: {
        flex: 1,
        height: buttonHeight,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: mainPadingHorizantal / 2,
        backgroundColor: uygulamaRengi,
        borderRadius: 12,
        ...commonShadowStyle,
    },
    logoutButtonDisabled: {
        backgroundColor: uygulamaRengiDisabled,
    },
    logoutButtonText: {
        fontSize: fontSizeText,
        fontWeight: '600',
        color: secondText,
    },
    
    // Alert Styles
    alertOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: mainPadingHorizantal,
    },
    alertContainer: {
        width: width - (mainPadingHorizantal * 2),
        backgroundColor: white,
        borderRadius: 12,
        padding: mainPadingHorizantal,
    },
    alertTitle: {
        fontSize: fontSizeTextLarge,
        fontWeight: '700',
        color: uygulamaRengi,
        marginBottom: mainPadingVertical,
        textAlign: 'center',
    },
    alertMessage: {
        fontSize: fontSizeText,
        color: text,
        marginBottom: mainPadingVertical,
        textAlign: 'center',
        lineHeight: colors.lineHeight,
    },
    alertButtonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: mainPadingHorizantal / 2,
    },
    alertButton: {
        flex: 1,
        padding: mainPadingVertical,
        borderRadius: 12,
        alignItems: 'center',
    },
    alertCancelButton: {
        backgroundColor: white,
        borderWidth: 1,
        borderColor: uygulamaRengi,
    },
    alertConfirmButton: {
        backgroundColor: uygulamaRengi,
    },
    alertButtonText: {
        fontSize: fontSizeText,
        fontWeight: '600',
    },
    alertCancelText: {
        color: uygulamaRengi,
    },
    alertConfirmText: {
        color: white,
    },
});

const commonShadowStyle = {
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
}; 