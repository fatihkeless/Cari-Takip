import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
    },
    content: {
        flex: 1,
        paddingBottom: height * 0.1, // Alt bar ve floating button için alan
    },
    section: {
        paddingTop: colors.mainPadingHorizantal,
        // paddingHorizontal: colors.mainPadingHorizantal,
    },

    profileContainer:{
      marginHorizontal: colors.mainPadingHorizantal,
      marginBottom: colors.mainPadingHorizantal *1.5,
      flexDirection:'row',
      gap:colors.mainPadingHorizantal,
    },


    profileRound: {
      width: height*0.09,
      height: height*0.09,
      borderRadius: height*0.045, // yarıçap = genişlik / 2
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden', // içeri taşmasını engelle
      borderWidth:colors.borderWidth,
      borderColor:colors.border,

    },

    profileInfoContainer:{
      gap:colors.mainPadingHorizantal/2,
      flexShrink: 1,
    },

    profileName:{
      fontSize:colors.fontSizeText,
      flexShrink: 1,
      fontWeight:'bold',
      color:colors.text,
    },
    
    profileNo: {
      fontSize: colors.fontSizeText,
      fontWeight: '900',
      color: colors.text,
    },

    profileInfo:{
      flexDirection:'row',
      gap:colors.mainPadingHorizantal
    },
    

    profileInfoTitle:{
      fontSize:colors.fontSizeTextMini,
      color:colors.text,
    },

    profileInfoData:{
      fontSize:colors.fontSizeText,
      fontWeight:'bold',
      color:colors.text
    },


    sectionTitle: {
      fontSize: colors.fontSizeText,
      fontWeight: 'bold',
      marginBottom: colors.mainPadingHorizantal,
      color: colors.ustBaslikRengi,
      textAlign: 'left', 
      paddingHorizontal: colors.mainPadingHorizantal,
    },
    genelİstatistikContainer: {
      display:'flex',
      flexDirection:'row',
      marginBottom: colors.mainPadingVertical/2,
    },
  
    türkLirasiCard : {
      width:height*0.4,
      marginRight: colors.mainPadingVertical/2,
      marginLeft: colors.mainPadingVertical,
      backgroundColor:colors.uygulamaRengi,
      borderRadius: height*0.02,
      padding:colors.mainPadingVertical,
      gap:colors.mainPadingHorizantal/2 ,
    },
  
    dolarCard: {
      padding:colors.mainPadingHorizantal,
      width:height*0.38,
  
      marginRight: colors.mainPadingVertical/2,
      backgroundColor:"#070CF5",
      borderRadius: height*0.02,
      padding:colors.mainPadingVertical,
      gap:colors.mainPadingHorizantal/2 ,
    },
  
    euroCard: {
      padding:colors.mainPadingHorizantal,
      width:height*0.38,
  
      marginRight: colors.mainPadingVertical,
      backgroundColor:"#5107F5",
      borderRadius: height*0.02,
      padding:colors.mainPadingVertical,
      gap:colors.mainPadingHorizantal/2 ,
    },
  
  
    title:{
      fontSize:colors.fontSizeText,
      color:'#fff',
      fontWeight:'bold',
      borderBottomWidth: 1,  // Çizginin kalınlığı
      borderBottomColor: '#fff',  // Çizginin rengi
      paddingBottom:colors.mainPadingHorizantal / 2,
      
    },
  
    loverContainer :{
      display:'flex',
      flexDirection:'row',
      justifyContent:'space-between'
    },
  
    loverTitle:{
      fontSize:colors.fontSizeText,
      color:'#fff',
    },
  
    moneyText:{
      fontSize:colors.fontSizeText,
      color:'#fff',
      fontWeight:'600',
    },

  
  
    sectionTitleHareket: {
      fontSize: colors.fontSizeText,
      fontWeight: 'bold',
      color: colors.ustBaslikRengi,
      textAlign: 'left', 
      paddingHorizontal: colors.mainPadingHorizantal,
    },
    movementContainer: {

      paddingHorizontal:colors.mainPadingVertical
    },
    movementCard: {
      paddingVertical: colors.mainPadingVertical,
      borderBottomWidth: height * 0.0015,
      borderBottomColor: colors.border,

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