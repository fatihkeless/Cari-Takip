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
        fontWeight:'bold',
        marginBottom:colors.mainPadingHorizantal
    },
    title2:{
        color:colors.ustBaslikRengi,
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        marginTop:colors.mainPadingHorizantal/2,
        marginBottom:colors.mainPadingHorizantal,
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
    detaylarContainer:{
        backgroundColor: '#fff',
        padding: colors.mainPadingHorizantal,
        borderRadius: height*0.01,
        alignItems: 'center',
    },
    detaylarTitle:{
        fontSize:colors.fontSizeText,
        color:colors.text,
        fontWeight:'bold',
        marginBottom:colors.mainPadingHorizantal/4
    },
    detaylarText:{
        fontSize:colors.fontSizeText,
        color:colors.thirdText,
        marginBottom:colors.mainPadingHorizantal/8
    },
    detaylarTextTutar:{
        fontSize:colors.fontSizeText,
        color:colors.thirdText,
    },




    loaderStyle: {
        alignItems: "center",
        justifyContent:"center",
    },

    noResContainer:{
        justifyContent:'center',
        alignItems:'center',
        gap:colors.mainPadingHorizantal/2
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
    }




})

export default styles;