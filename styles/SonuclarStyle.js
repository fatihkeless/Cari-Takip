import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
        paddingHorizontal: colors.mainPadingHorizantal,
        // paddingVertical: colors.mainPadingVertical,
        paddingTop:colors.mainPadingHorizantal
    },

    title: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        color: colors.ustBaslikRengi,
        textAlign: 'left',
        marginBottom:colors.mainPadingHorizantal/4,
        lineHeight:colors.lineHeight
    },

    
    bakiyelerContainer: {
        flex: 1,
    },
    bakiyeItem: {
        width: '100%',
        paddingVertical: colors.mainPadingHorizantal,
        borderBottomWidth: 1,
        borderColor: colors.border,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    firstContainer: {
        width: "100%"
    },
    bakiyeContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    bakiyeDetails: {
        flex: 1,
    },
    bakiyeIsim: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        color: colors.text,
        width: '80%',  // Düzgün tanımlama
        flexShrink: 1, // Taşmayı önlemek için
    },
    bakiyeFirma: {
        fontSize: colors.fontSizeTextMini,
        color: colors.thirdText,
        marginTop: colors.mainPadingHorizantal/4,
        width: '80%',  // Düzgün tanımlama
        flexShrink: 1, // Taşmayı önlemek için
    },
    bakiyeMiktar: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        color:colors.uygulamaRengi
    },
    borcText: {
        color: colors.red,
    },
    alacakText: {
        color: colors.green,
    },
    loaderStyle: {
        alignItems: "center",
        justifyContent:"center",
    },
    emptyText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
    }
}); 