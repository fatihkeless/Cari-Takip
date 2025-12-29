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

    selectedContainer:{
        flexDirection:'row',
        gap:colors.mainPadingHorizantal,
        alignItems:'center',
        marginBottom:colors.mainPadingHorizantal
    },
    selectedCardContainer:{
        padding:colors.mainPadingHorizantal/1.5,
        backgroundColor: "#E0E9E7",
        borderRadius:height*0.005,
    },
    selectedTitle:{
        color:colors.text,
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        marginBottom:colors.mainPadingHorizantal/6
    },
    selectedText:{
        fontSize:colors.fontSizeText,
        color:colors.thirdText,
        flexShrink: 1,
        flexWrap: 'wrap',
        lineHeight:colors.lineHeight
    },


})

export default styles;