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

    selectedContainer: {
        
    },

    textContainer: {
        borderBottomWidth: 1, // Hafif bir kenar çizgisi
        borderBottomColor: colors.border,
        paddingVertical:colors.mainPadingHorizantal,
        flexDirection:'row',
        alignItems: 'center',
    },
    leftContainer : {
        flexDirection:'row',
        alignItems: 'center',
        width:'85%',
    },
    text : {
        fontSize:colors.fontSizeText,
        color:colors.text,
        marginLeft:height*0.015,
        flexShrink:1,
    },

    res : {
        padding: colors.mainPadingHorizantal, 
        alignItems: 'center', 
        justifyContent: 'center'
    },

    resText: {
        fontSize: colors.fontSizeText, 
        color: colors.text, 
        textAlign: 'center', 
        marginBottom: colors.mainPadingHorizantal 
    },
    resButton: {
        backgroundColor: colors.uygulamaRengi,
        paddingVertical: colors.mainPadingHorizantal/2,
        paddingHorizontal: colors.mainPadingHorizantal,
        borderRadius: colors.mainPadingHorizantal/2,
    },
    resButtonText: {
        color: '#ffff', 
        fontSize: colors.fontSizeText
    }
    
});

export default styles;