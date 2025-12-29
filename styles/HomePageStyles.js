import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.MainContainerBackground,
    // paddingHorizontal: colors.mainPadingHorizantal,
  },
  headerTitle: {
    fontSize: colors.fontSizeText,
    color: colors.ustBaslikRengi,
    fontWeight: 'bold',
    marginBottom: colors.mainPadingVertical,
    marginTop:colors.mainPadingHorizantal,
    paddingHorizontal: colors.mainPadingHorizantal,
  },
  headerTitleAlternative: {
    fontSize: colors.fontSizeText,
    color: colors.ustBaslikRengi,
    fontWeight: 'bold',
    marginTop:colors.mainPadingHorizantal,
  
    paddingHorizontal: colors.mainPadingHorizantal,
  },
  statsContainer: {
    marginBottom: colors.mainPadingVertical / 2,
  },
  movementContainer: {
    // backgroundColor: 'white',
    // borderRadius: height*0.02,
    // borderWidth: colors.borderWidth,
    // borderColor: colors.border,
    // padding: colors.mainPadingVertical,
    marginBottom: colors.mainPadingVertical / 2,
    marginHorizontal: colors.mainPadingHorizantal,
  },
  movementContainerAlternative: {
    borderRadius: height*0.02,
    borderWidth: colors.borderWidth,
    borderColor: colors.border,
    padding: colors.mainPadingVertical,
    height:height*0.25,
    justifyContent:'center',
    alignItems:'center',
    gap:colors.mainPadingHorizantal,
    marginBottom: colors.mainPadingVertical / 2,
    marginHorizontal: colors.mainPadingHorizantal,
  },

  harketTextNo:{
    fontSize:colors.fontSizeText,
    color:colors.text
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
    fontSize: colors.fontSizeTextMini,
    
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

  plusIconAlternative: {
    width: colors.buttonHeight * 0.8,
    height: colors.buttonHeight * 0.8,
    borderRadius: colors.buttonHeight * 0.6,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor:colors.uygulamaRengi,
    borderWidth:height*0.0025
  },


  // hatırlatıcı bolumu

  reminderCardContainer: { 
    display:'flex',
    flexDirection:'row',
    marginBottom: colors.mainPadingVertical*5,
    
  },

  reminderCard : {
    padding:colors.mainPadingHorizantal,
    width:height*0.4,
    borderRadius: height*0.02,
    gap:colors.mainPadingHorizantal,
    marginRight: colors.mainPadingVertical/2,
    marginLeft: colors.mainPadingVertical,
    flexDirection:'row',
    borderWidth:colors.borderWidth,
    borderColor:colors.border,
    justifyContent:'center',
    alignItems:'center',
    // backgroundColor:'#fff'
  },


  cardText : {
    fontSize: colors.fontSizeText,
    color: colors.text,
    lineHeight: colors.lineHeight,
    flexShrink: 1, // Taşmayı önlemek için
  },

  reminderEkleCard: {
    padding:colors.mainPadingHorizantal,
    width:height*0.4,
    borderRadius: height*0.02,
    justifyContent:'center',
    alignItems:'center',
    // backgroundColor:'#ffff',
    borderWidth:colors.borderWidth,
    borderColor:colors.uygulamaRengi,
    marginRight: colors.mainPadingVertical,
  },

  plusIconHatirlatici: {
    width: colors.buttonHeight * 0.8,
    height: colors.buttonHeight * 0.8,
    // backgroundColor: "#fff",
    borderRadius: colors.buttonHeight * 0.6,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor:colors.uygulamaRengi,
    borderWidth:height*0.0025
  },

  
  

  // GENEL İSTATİSTİK3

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


  loaderStyle: {
    alignItems: "center",
    justifyContent:"center",
    marginTop:colors.mainPadingHorizantal
  },


  


});

export default styles;
