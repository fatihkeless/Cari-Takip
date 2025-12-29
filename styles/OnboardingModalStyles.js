import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { width, height } = Dimensions.get('window');

// Responsive değerler
const responsiveWidth = (percentage) => (width * percentage) / 100;
const responsiveHeight = (percentage) => (height * percentage) / 100;
const responsiveFontSize = (percentage) => (height * percentage) / 100;

export const styles = StyleSheet.create({
  safeArea: {
        backgroundColor: colors.background,
  },
  safeAreaContainer: {
     flex: 1,
        backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer:{
    flex: 1,
    backgroundColor: colors.background,
    justifyContent:'center'
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  stepContainer: {
    flex: 1,
    paddingHorizontal: colors.mainPadingHorizantal,
    paddingVertical: colors.mainPadingVertical,
    justifyContent: 'space-between',
    minHeight: height,
  },
  header: {
    alignItems: 'left',
    marginBottom: colors.mainPadingHorizantal*2,
  },

  stepTitle: {
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'left',
    marginBottom: colors.mainPadingHorizantal/2,

    
  },
  stepSubtitle: {
    fontSize: colors.fontSizeText,
    color: colors.textLight,
    textAlign: 'left',
    lineHeight: colors.lineHeight,

  },
  featuresContainer: {
      flex: 1,
      gap:colors.mainPadingHorizantal,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',

    borderRadius: responsiveWidth(3),
    
   
  },
  featureIconContainer: {
    width:height*0.06,
    height:height*0.06,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor: "#E0E9E7",
    borderRadius:height*0.005,
  },
  featureText: {
    fontSize: colors.fontSizeText,
    color: colors.thirdText,
    marginLeft: colors.mainPadingHorizantal,
    flex: 1,
    lineHeight: colors.lineHeight,
  },
  progressContainer: {
    marginBottom:colors.mainPadingHorizantal*2,
  },
  progressBar: {
    width: "100%",
    height: responsiveHeight(0.8),
    backgroundColor: colors.borderColor,
    borderRadius: responsiveHeight(0.4),
    marginTop: responsiveHeight(1),
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.uygulamaRengi,
    borderRadius: responsiveHeight(0.4),
  },
  progressText: {
    fontSize: colors.fontSizeTextMini,
    color: colors.textLight,
  },
  nextButton: {
    backgroundColor: colors.uygulamaRengi,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: height * 0.012,
    marginTop: height * 0.0125,
    height:colors.buttonHeight,
  },
  nextButtonText: {
      color: colors.secondText,
      fontWeight: 'bold',
      fontSize: colors.fontSizeText,
  },
  questionText: {
    fontSize: colors.fontSizeTextLarge,
    color: colors.text,
    textAlign: 'left',
    marginTop: colors.mainPadingVertical/2,
    lineHeight: colors.lineHeight,
  },
  optionsContainer: {
    flex: 1,
  },
  optionButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: responsiveHeight(2.5),
    paddingHorizontal: colors.mainPadingHorizantal,
    marginVertical: responsiveHeight(1),
    borderRadius: responsiveWidth(3),
    borderWidth: colors.borderWidth,
    borderColor: colors.borderColor,
   
  },
  optionText: {
    fontSize: colors.fontSizeText,
    color: colors.text,
    flex: 1,
    lineHeight: colors.lineHeight,
  },
  optionButtonSelected: {
    borderWidth: colors.borderWidth,
    borderColor: colors.uygulamaRengi,
  },
  optionTextSelected: {
    ontSize: colors.fontSizeText,
    color: colors.text,
    flex: 1,
    lineHeight: colors.lineHeight,
  },
  radioButton: {
    width: responsiveWidth(6),
    height: responsiveWidth(6),
    borderRadius: responsiveWidth(3),
    borderWidth: colors.borderWidth * 2,
    borderColor: colors.borderColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: colors.uygulamaRengi,
  },
  radioButtonInner: {
    width: responsiveWidth(2),
    height: responsiveWidth(2),
    borderRadius: responsiveWidth(1),
    backgroundColor: colors.uygulamaRengi,
  },
  nextButtonDisabled: {
    backgroundColor: colors.borderColor,
    opacity: 0.6,
  },
  nextButtonTextDisabled: {
    color: colors.textLight,
  },
  giftInfoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: colors.mainPadingHorizantal,
  },
  giftInfoTitle: {
    fontSize: colors.fontSizeTextLarge,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginTop: responsiveHeight(4),
    marginBottom: responsiveHeight(2),
    paddingHorizontal: colors.mainPadingHorizantal,
    lineHeight: colors.lineHeight,
  },
  giftInfoSubtitle: {
    fontSize: colors.fontSizeText,
    marginBottom: responsiveHeight(2),
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: colors.lineHeight,
    paddingHorizontal: colors.mainPadingHorizantal,
  },
  closeButton: {
    position:'absolute',
    top:colors.mainPadingHorizantal,
    right:colors.mainPadingHorizantal,
    alignSelf: 'flex-end',
    width: responsiveWidth(10),
    height: responsiveWidth(10),
    borderRadius: responsiveWidth(6),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)'
  },
  commentInput: {
    backgroundColor: colors.white,
    borderRadius: responsiveWidth(3),
    padding: colors.mainPadingHorizantal,
    fontSize: colors.fontSizeText,
    color: colors.text,
    textAlignVertical: 'top',
    minHeight: responsiveHeight(15),
    marginVertical: colors.mainPadingVertical,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    lineHeight: colors.lineHeight,
  },
  ratingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: responsiveHeight(5),
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: responsiveWidth(4),
  },
  button: {
    flex: 1,
    height:colors.buttonHeight,
    borderRadius: height * 0.012,
    alignItems: 'center',
    justifyContent:'center'
  },
  buttonPrimary: {
    backgroundColor: colors.uygulamaRengi,
  },
  buttonSecondary: {
    backgroundColor: colors.white,
    borderWidth: colors.borderWidth,
    borderColor: colors.borderColor,
  },
  buttonPrimaryText: {
    color: colors.white,
    fontSize: colors.fontSizeText,
    fontWeight: 'bold',
  },
  buttonSecondaryText: {
    color: colors.text,
    fontSize: colors.fontSizeText,
    fontWeight: '600',
  },
  giftAnimationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: colors.mainPadingHorizantal,
  },
  giftAnimationBox: {
    width: responsiveWidth(40),
    height: responsiveWidth(40),
    borderRadius: responsiveWidth(20),
    backgroundColor: colors.uygulamaRengi,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsiveHeight(4),
    shadowColor: colors.uygulamaRengi,
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  giftAnimationTitle: {
    fontSize: responsiveFontSize(3.5),
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: responsiveHeight(2),
  },
  giftAnimationSubtitle: {
    fontSize: colors.fontSizeTextLarge,
    fontWeight: '600',
    color: colors.uygulamaRengi,
    textAlign: 'center',
    marginBottom: responsiveHeight(2),
  },
  giftAnimationDescription: {
    fontSize: colors.fontSizeText,
    color: colors.textLight,
    textAlign: 'center',
    lineHeight: colors.lineHeight,
    paddingHorizontal: colors.mainPadingHorizantal,
  },
  paywallHeader: {
    alignItems: "left",
    marginBottom: colors.mainPadingHorizantal,
    marginTop:colors.mainPadingHorizantal,
  },

  paywallHaederContainer:{
    paddingHorizontal:colors.mainPadingHorizantal,
    justifyContent:'center',
    marginBottom:colors.mainPadingHorizantal,
    paddingVertical:colors.mainPadingHorizantal*2.5,
    gap:colors.mainPadingVertical,
    backgroundColor:colors.uygulamaRengi,
    borderBottomRightRadius:height*0.05,
    borderBottomLeftRadius:height*0.05,
  },
  
  paywallTitle: {
    fontSize: responsiveFontSize(3),
    fontWeight: 'bold',
    color: '#ffff',
    textAlign: 'left',
  },
  paywallSubtitle: {
    fontSize: colors.fontSizeText,
    color: '#ffff',
    textAlign: 'left',
    lineHeight: colors.lineHeight,
  },

  paywallOrderPackage:{
    gap: colors.mainPadingHorizantal,
  },


  paywallBadgeCenter: {
    position: "absolute",
    top: -height*0.012,
    alignSelf: "center",
    zIndex: 10,
    backgroundColor: colors.uygulamaRengi,
    paddingHorizontal: colors.mainPadingHorizantal/1.8,
    paddingVertical: colors.mainPadingHorizantal/6,
    borderRadius: colors.mainPadingHorizantal/2,
  },

  paywallBadgeText: {
    color: "#fff",
    fontSize: colors.fontSizeTextMini,
    fontWeight: "700",
  },
  packageCard: {
    borderRadius: height*0.02,
    padding: colors.mainPadingHorizantal,
    borderWidth: colors.borderWidth ,
    borderColor:colors.borderColor
  },
  packageHeaderContainer:{
    gap:colors.mainPadingHorizantal
  },
  packageHeader: {
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center'

  },

  packageInfoHeader:{
    gap:colors.mainPadingVertical/12,
  },
  packageName: {
    fontSize: colors.fontSizeTextLarge,
    fontWeight: 'bold',
    color:colors.text
  },

  packageDescription:{
    color:colors.thirdText,
    fontSize:colors.fontSizeTextMini
  },
  packageText:{
    fontSize:colors.fontSizeText,
    color:colors.thirdText
  },
  discountContainer: {
    justifyContent: 'center',
  },
    discountBadge: {
      backgroundColor: '#FF4444',
      paddingHorizontal: responsiveWidth(2),
      paddingVertical: responsiveHeight(0.5),
      borderRadius: responsiveWidth(3),
      alignSelf: 'flex-start', 
    },
  discountText: {
    color: colors.white,
    fontSize: colors.fontSizeTextMini,
    fontWeight: 'bold',
  },
  priceContainer: {
    flexDirection: 'row',
    gap:colors.mainPadingHorizantal/2,
    alignItems: 'center',
  },
  selectedContainer: {
    flexDirection: 'row',
    gap:colors.mainPadingHorizantal,
    alignItems: 'center',
  },

  packagePriceHeader:{
    gap:colors.mainPadingVertical/12,
    alignItems:'flex-end'
  },
  originalPrice: {
    fontSize: colors.fontSizeTextMini,
    color: colors.textLight,
    textDecorationLine: 'line-through',
  },
  currentPrice: {
    fontSize: colors.fontSizeTextLarge,
    fontWeight: 'bold',
    color:colors.uygulamaRengi
  },

  checkbox: {
    width: responsiveWidth(6),
    height: responsiveWidth(6),
    borderRadius: responsiveWidth(3),
    borderWidth: colors.borderWidth * 2,
    borderColor: colors.borderColor,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkmark: {
        width: responsiveWidth(2),
    height: responsiveWidth(2),
    borderRadius: responsiveWidth(1),
    backgroundColor: colors.uygulamaRengi,
  },



  packageFeatureText: {
    fontSize: colors.fontSizeTextMini,
    color: colors.text,
    marginLeft: responsiveWidth(2),
    lineHeight: colors.lineHeight,
  },
  campaignText: {
    fontSize: colors.fontSizeText,
    fontWeight: '600',
    color: '#FF4444',
    textAlign: 'center',
    marginTop: responsiveHeight(2),
    paddingHorizontal: colors.mainPadingHorizantal,
  },

  
  // Paywall özel stilleri
  paywallContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  paywallScrollView: {
    flexGrow: 1,
  },
  paywallScrollContent: {
    paddingHorizontal: colors.mainPadingHorizantal,
    paddingBottom: colors.mainPadingHorizantal,
  },
    paywallButtonContainer: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal:colors.mainPadingHorizantal,
      paddingTop:colors.mainPadingHorizantal/1.5,
      paddingBottom:colors.mainPadingHorizantal,
      gap:colors.mainPadingHorizantal/1.5,
    },
    
    paywallButton: {
        backgroundColor: colors.uygulamaRengi,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: height * 0.012,
        alignItems: 'center',
        width: '100%',
        position: 'sicky',
        height:colors.buttonHeight/1.2,
    },
    paywallButtonText: {
        color: colors.secondText,
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
    },

    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: colors.mainPadingHorizantal,
        backgroundColor: colors.MainContainerBackground,
    },

    errorText: {
        color: colors.text,
        fontSize: colors.fontSizeText,
        textAlign: 'center',
        lineHeight: colors.lineHeight,
        fontWeight: 'bold',
    },




  packageFeaturesContainer: {
    marginVertical: responsiveHeight(1.5),
  },
  packageFeatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: responsiveHeight(0.8),
  },
   geriButton:{
        backgroundColor:colors.uygulamaRengi,
        paddingHorizontal:colors.mainPadingHorizantal,
        paddingVertical:colors.mainPadingHorizantal/2,
        borderRadius:height*0.01,
        marginTop: colors.mainPadingHorizantal,
    },
    geriButtonText:{
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        color:'#fff'
    }
}); 