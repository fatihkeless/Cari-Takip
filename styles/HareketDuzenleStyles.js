import { StyleSheet,Dimensions } from 'react-native';
import { colors } from './colors';

const { height } = Dimensions.get('window');


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
    },

    form: {
        marginHorizontal: colors.mainPadingHorizantal,
        marginBottom: colors.mainPadingHorizantal,
    },

    title: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        marginTop: colors.mainPadingHorizantal,
        marginBottom: colors.mainPadingHorizantal,
        color: colors.ustBaslikRengi,
        textAlign: 'left',  // Sol hizalı başlık
    },
    titleSecond: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        marginVertical: colors.mainPadingHorizantal,
        color: colors.ustBaslikRengi,
        textAlign: 'left',  // Sol hizalı başlık
    },

    infoContainer:{
        backgroundColor: '#fff',
        borderRadius: height * 0.02,
        paddingHorizontal: colors.mainPadingHorizantal,
        paddingTop:colors.mainPadingHorizantal,
        borderWidth: 1, // Hafif bir kenar çizgisi
        borderColor: colors.border, // Açık gri bir kenar rengi
    },

    inputContainer: {
        marginBottom: colors.mainPadingVertical * 1,
    },
    label: {
        fontSize: colors.fontSizeText,
        color: colors.text,
        fontWeight: '600',
        marginBottom: colors.mainPadingVertical / 3 ,
    },
    longInput: {
        backgroundColor: 'transparent',
        height: colors.inputHeight * 0.7,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        alignItems: 'center',
        flexDirection: 'row',
    },
    longInputText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
        flex: 1, // Metin solda olacak
        marginRight: height * 0.0125,
    },
    Tree: {
        fontSize: colors.fontSizeTextMaxi,
        color: 'black',
        marginLeft: 'auto', // Tree sağda konumlanır
        marginRight: height * 0.0125, // İkon ve Tree arasında boşluk bırakılır
    },
    submitButton: {
        position: 'relative',
        marginHorizontal: colors.mainPadingVertical,
        marginBottom:colors.mainPadingHorizantal,
        backgroundColor: colors.uygulamaRengi,
        height: colors.buttonHeight,
        borderRadius: height * 0.012,
        justifyContent: 'center',
        alignItems: 'center',

    },
    submitButtonDisabled: {
        backgroundColor: colors.uygulamaRengiDisabled, // Butonun devre dışı olduğu durumdaki rengi
    },
    submitButtonText: {
        color: colors.secondText,
        fontSize: colors.fontSizeText,
        fontWeight: '600',
    },
    loaderStyle: {
        marginTop:height * 0.01,
        alignItems: "center",
        justifyContent:"center",
    },
}); 