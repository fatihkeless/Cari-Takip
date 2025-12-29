import { StyleSheet } from 'react-native';
import { colors } from './colors';
import {Dimensions } from 'react-native';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
        paddingHorizontal: colors.mainPadingHorizantal,
        // paddingVertical: colors.mainPadingVertical,
    },
    title:{
        color:colors.ustBaslikRengi,
        fontSize:colors.fontSizeText,
        marginBottom:colors.mainPadingHorizantal,
        fontWeight:'bold',
        marginTop: colors.mainPadingVertical,
    },
    header: {
        padding: colors.mainPadingVertical,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        marginHorizontal: -colors.mainPadingHorizantal,
        marginTop: -colors.mainPadingVertical,
    },
    headerText: {
        fontSize: colors.fontSizeTextLarge,
        textAlign: 'center',
        color: colors.text,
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
        marginBottom:colors.mainPadingHorizantal/4
    },

    noAramaContainer:{
      alignItems:'center',
      marginTop:colors.mainPadingHorizantal
    },
    noAramaText:{
      fontSize:colors.fontSizeText,
      color:colors.thirdText
    },
    movementCard: {
        paddingVertical: colors.mainPadingVertical,
        borderBottomWidth: height * 0.0015,
        borderBottomColor: colors.border
      },
      movementCardLast: {
        paddingVertical: colors.mainPadingVertical ,
      },
      movementHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between'
      },
      movementHeaderAlt: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: colors.mainPadingHorizantal/4,
      },
      movementName: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        color: colors.text,
        width: '55%',  // Düzgün tanımlama
        flexShrink: 1, // Taşmayı önlemek için
      },
      
      movementCompany: {
        color: colors.thirdText,
        fontSize: colors.fontSizeTextMini
      },
      movementAmount: {
        color: colors.uygulamaRengi,
        fontWeight: 'bold',
        fontSize:colors.fontSizeText
      },
      movementAmountRed: {
        color: colors.deleteIcon,
        fontWeight: 'bold'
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
    hareketRightContainer: {
        alignItems: 'flex-end',
        justifyContent: 'center',
    },

    arrowContainer: {
        position: 'absolute',
        right: height * 0.015,
        top: '50%',
    },

      loaderStyle: {
        marginTop: colors.mainPadingHorizantal,
        alignItems: "center",
        justifyContent: "center",
    },
});
