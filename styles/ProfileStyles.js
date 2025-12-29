import { StyleSheet,Dimensions } from 'react-native';
import { colors } from './colors'; // Adjust the import path as necessary

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
      flex: 1,
      backgroundColor: colors.MainContainerBackground,
      paddingHorizontal:colors.mainPadingHorizantal,
      
  },
  title:{
      color:colors.ustBaslikRengi,
      fontSize:colors.fontSizeText,
      fontWeight:'bold',
      marginBottom:colors.mainPadingHorizantal
  },

   gorselContainer: {
    alignItems: 'center', // ortala
    justifyContent: 'center',
    paddingTop:colors.mainPadingHorizantal
  },
  avatar: {
    width: height*0.12,
    height: height*0.12,
    borderRadius: height*0.06, // %50 yarıçap = daire
    borderWidth: colors.borderWidth,
    borderColor: colors.borderColor,
    marginBottom:colors.mainPadingHorizantal
  },

  textTitle:{
    color:colors.text,
    fontSize:colors.fontSizeText,
    fontWeight:'bold',
    marginBottom:colors.mainPadingHorizantal/4
  },
  text:{
    color:colors.thirdText,
    fontSize:colors.fontSizeText,
  },
  hesapBilgileriConatiner:{
    marginVertical:colors.mainPadingHorizantal*1.5,
  },
  hesapBilgilerContextContainer:{
    borderWidth:colors.borderWidth,
    borderColor:colors.borderColor,
    paddingHorizontal:colors.mainPadingHorizantal,
    paddingVertical:colors.mainPadingHorizantal/2,
    borderRadius:height*0.015,
  },

  hakContainer:{
        flexDirection:'row',
        justifyContent:'space-between',
        borderBottomWidth:colors.borderWidth,
        borderColor:colors.borderColor,
        paddingVertical:colors.mainPadingHorizantal/2
    },

    hakTitle:{
        color:colors.text,
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        marginBottom:colors.mainPadingHorizantal/6
    },
    hakText:{
        fontSize:colors.fontSizeText,
        color:colors.text
    },

    reklamContainer: {
        flexDirection: 'columun',
        gap:colors.mainPadingHorizantal,
        borderWidth:colors.borderWidth,
        borderColor:colors.borderColor,
        borderRadius:height*0.015,
        padding:colors.mainPadingHorizantal,
    },

    reklamText : {
        fontSize: colors.fontSizeText,
        color: colors.text,
        lineHeight: colors.lineHeight,
        flexShrink: 1, // Taşmayı önlemek için
    },
    
    reklamButtonContainer: {
        flexDirection: 'row',
       
    },
    
    reklamButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-end', // butonu sağa hizalar
    },

    reklamButton: {
      backgroundColor: colors.uygulamaRengi,
      paddingHorizontal: colors.mainPadingHorizantal/2, 
      paddingVertical: colors.mainPadingVertical/2, 
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: height * 0.012,
    },

    buttonText : {
      color: colors.secondText,
      fontWeight: 'bold',
      fontSize: colors.fontSizeText,
    },

    loaderStyle: {
        alignItems: "center",
        justifyContent: "center",
    },
});

export default styles;
