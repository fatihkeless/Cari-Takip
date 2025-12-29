import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';
const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
        paddingHorizontal:colors.mainPadingHorizantal,
        paddingTop:colors.mainPadingHorizantal
    },
    title:{
        color:colors.ustBaslikRengi,
        fontSize:colors.fontSizeText,
        fontWeight:'bold'
    },
    explanation:{
        fontSize:colors.fontSizeText,
        color:colors.text,
        lineHeight:colors.lineHeight,
        marginVertical:colors.mainPadingHorizantal
    },
    hakContainer:{
        flexDirection:'row',
        gap:colors.mainPadingHorizantal,
        alignItems:'center',
        marginBottom:colors.mainPadingHorizantal
    },
    creditCardContainer:{
        padding:colors.mainPadingHorizantal/1.5,
        backgroundColor: "#E0E9E7",
        borderRadius:height*0.005

    },
    hakTitle:{
        color:colors.text,
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        marginBottom:colors.mainPadingHorizantal/6
    },
    hakText:{
        fontSize:colors.fontSizeText,
        color:colors.thirdText
    },
    satinAlContainer:{

    },
    satinAlCard:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems:'center',

        paddingVertical: colors.mainPadingVertical,
        borderBottomWidth: height * 0.0015,
        borderBottomColor: colors.border,
        
    },
    satinAlCardLeft:{
        gap: colors.mainPadingHorizantal/4,
    },
    satinAlCardBaslik:{
        fontSize:colors.fontSizeText,
        color:colors.text,
        fontWeight:'bold'
    },
    satinAlCardText:{
        fontSize:colors.fontSizeText,
        color:colors.thirdText
    },
    satinAlCardButton:{
        backgroundColor:colors.uygulamaRengi,
        paddingHorizontal:colors.mainPadingHorizantal/1.5,
        paddingVertical:colors.mainPadingHorizantal/4,
        borderRadius:height*0.01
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
    },
    satinAlCardButtonText:{
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        color:'#fff'
    },

    loaderStyle: {
        alignItems: "center",
        justifyContent: "center",
    },

    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: colors.mainPadingHorizantal,
        backgroundColor: colors.MainContainerBackground,
    },

    errorText: {
        color: colors.uygulamaRengi,
        fontSize: colors.fontSizeText,
        textAlign: 'center',
        lineHeight: colors.lineHeight,
        fontWeight: 'bold',
    },

})

export default styles;