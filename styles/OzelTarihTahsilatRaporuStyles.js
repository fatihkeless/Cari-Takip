import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';
const { height } = Dimensions.get('window');
const screenWidth = Dimensions.get("window").width;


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
        marginBottom:colors.mainPadingHorizantal,
        marginTop:colors.mainPadingHorizantal
    },
    title2:{
        color:colors.ustBaslikRengi,
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        marginTop:colors.mainPadingHorizantal/2,
    },
    valueContainer:{

        backgroundColor:colors.uygulamaRengi,
        borderRadius: height*0.02,
        padding:colors.mainPadingHorizantal,
        marginBottom:colors.mainPadingHorizantal
    },
    valueTitle:{
        fontSize:colors.fontSizeText,
        color:"#fff",
    },
    valueText:{
        fontSize:colors.fontSizeText*2,
        color:"#fff",
        fontWeight:'bold'
    },

    
    movementContainer: {
        // backgroundColor: 'white',
        // borderRadius: height*0.02,
        // borderWidth: colors.borderWidth,
        // borderColor: colors.border,
        // padding: colors.mainPadingVertical,
        // marginBottom: colors.mainPadingVertical / 2,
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

    loaderStyle: {
        alignItems: "center",
        justifyContent:"center",
        marginTop:colors.mainPadingHorizantal
    },

    noResContainer:{
        justifyContent:'center',
        alignItems:'center',
        gap:colors.mainPadingHorizantal/2,
        marginTop:colors.mainPadingHorizantal
    },

    resTitle:{
        fontSize:colors.fontSizeText,
        color:colors.text,
        fontWeight:'bold',
        textAlign:'center'
    },
    resDescription:{
        fontSize:colors.fontSizeText,
        color:colors.thirdText,
        textAlign:'center',
        lineHeight:colors.lineHeight
    },
    
    istatistikContainer:{
        gap:colors.mainPadingHorizantal/2,
        flexDirection:"row",
        flexWrap: "wrap", 
        flex:1,
        marginBottom:colors.mainPadingHorizantal/2,
    },
    istatistikContainer2:{
        gap:colors.mainPadingHorizantal/2,
        flexDirection:"row",
        flexWrap: "wrap", 
        flex:1,
        marginBottom:colors.mainPadingHorizantal,
    },
    istatistikContextContainer:{
        borderWidth:colors.borderWidth,
        borderColor:colors.border,
        padding:colors.mainPadingHorizantal,
        borderRadius: height*0.02,
        flex:1
    },
    icon: {
        marginBottom: colors.mainPadingHorizantal/2,
    },
    istatistikTitle:{
        fontSize:colors.fontSizeText,
        color:colors.thirdText,

    },
    istatistikText:{
        fontSize:colors.fontSizeText*2,
        color:colors.text,
        fontWeight:'bold'
    }



})

export default styles;