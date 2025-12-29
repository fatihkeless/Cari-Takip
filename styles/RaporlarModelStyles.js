import { StyleSheet,Dimensions } from 'react-native';
import { colors } from './colors';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: "#ffff",
        borderTopLeftRadius: height*0.025,
        borderTopRightRadius: height*0.025,
        paddingHorizontal: colors.mainPadingHorizantal,
        paddingBottom: colors.mainPadingVertical,
       

    },
    modalOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: colors.mainPadingVertical,
        borderBottomWidth: height * 0.0015,
        borderBottomColor: "#E0E0E8",
        // backgroundColor:'red'
        
    },
    modalOptionText: {
        marginLeft: colors.mainPadingHorizantal,
        fontSize: colors.fontSizeText,
        color: colors.text,
        flex:1,
        lineHeight: colors.lineHeight,
    },
    deleteOption: {
        color: colors.deleteIcon,
    },
    closeContainer:{
        display:"flex",
        justifyContent:'center',
        alignItems:'center',
        paddingVertical:colors.mainPadingHorizantal
    },
    close : {
        backgroundColor:colors.text,
        height:height * 0.006,
        width:height * 0.06,
        borderRadius:height * 0.015,

    },

    textContainer:{
        gap:colors.mainPadingHorizantal/2,
        marginBottom:colors.mainPadingHorizantal
    },

    modalTitle:{
        color:colors.text,
        fontSize:colors.fontSizeText,
        lineHeight:colors.lineHeight
    },
    modalSubtitle:{
        color:colors.thirdText,
        fontSize:colors.fontSizeText,
        lineHeight:colors.lineHeight,
    },
}); 