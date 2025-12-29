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
        padding: colors.mainPadingHorizantal,
        paddingTop:0
    },
    loaderContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        // height: height * 0.08,
        paddingTop: colors.mainPadingVertical ,
    },
    modalOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: colors.mainPadingVertical,
        borderBottomWidth: height * 0.0015,
        borderBottomColor: "#E0E0E8",
    },
    modalOptionText: {
        marginLeft: colors.mainPadingHorizantal,
        fontSize: colors.fontSizeText,
        color: colors.text,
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
    loaderContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        // height: height * 0.08,
        paddingTop: colors.mainPadingVertical ,
    },
});
