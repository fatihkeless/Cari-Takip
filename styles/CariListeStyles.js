import { StyleSheet,Dimensions } from 'react-native';
import { colors } from './colors';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
        paddingHorizontal: colors.mainPadingHorizantal,
        
    },
    searchInput: {
        backgroundColor: '#fff',
        height: colors.searchHeight,
        borderRadius: height * 0.005,
        paddingHorizontal: colors.mainPadingVertical,
        borderWidth: 1,
        borderColor: colors.border,
        color: colors.text,
        fontSize:colors.fontSizeText,
        marginBottom:colors.mainPadingHorizantal/4,
        marginTop:colors.mainPadingHorizantal
        
    },

    noAramaContainer:{
      alignItems:'center',
      marginTop:colors.mainPadingHorizantal
    },
    noAramaText:{
      fontSize:colors.fontSizeText,
      color:colors.thirdText
    },
    customerItem: {
        width: '100%',
        paddingVertical: colors.mainPadingHorizantal,
        borderBottomWidth: 1,
        borderColor: colors.border,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    firstContainer: {
        width: "85%",
    },
    customerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginRight: height * 0.015,
    },
    customerName: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        color: colors.text,
    },
    customerCompany: {
        fontSize: colors.fontSizeTextMini,
        color: colors.thirdText,
        marginTop: colors.mainPadingHorizantal/4,
    },
    addButton: {
        position: 'absolute',
        right: colors.mainPadingHorizantal,
        bottom: colors.mainPadingVertical,
        width: colors.buttonHeight,
        height: colors.buttonHeight,
        borderRadius: colors.buttonHeight / 2,
        backgroundColor: colors.uygulamaRengi,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: colors.text,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    },
    addButtonText: {
        fontSize: colors.fontSizeTextLarge,
        color: colors.secondText,
    },

    loaderStyle: {
        marginTop: colors.mainPadingHorizantal,
        alignItems: "center",
        justifyContent:"center",
    },
});
