import { StyleSheet , Dimensions} from 'react-native';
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
        marginTop: colors.mainPadingVertical,
    },
    noAramaContainer:{
      alignItems:'center',
      marginTop:colors.mainPadingHorizantal
    },
    noAramaText:{
      fontSize:colors.fontSizeText,
      color:colors.thirdText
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

      loaderStyle: {
        marginTop: colors.mainPadingHorizantal,
        alignItems: "center",
        justifyContent: "center",
      },
});
