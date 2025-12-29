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
        paddingTop:0,
        minHeight:"85%"
    },
    modalContentMin: {
        backgroundColor: "#ffff",
        borderTopLeftRadius: height*0.025,
        borderTopRightRadius: height*0.025,
        padding: colors.mainPadingHorizantal,
        paddingTop:0,
        minHeight:"45%"
    },

    closeContainer:{
        display:"flex",
        justifyContent:'center',
        alignItems:'center',
        paddingVertical:colors.mainPadingHorizantal,
    },
    close : {
        backgroundColor:colors.text,
        height:height * 0.006,
        width:height * 0.06,
        borderRadius:height * 0.015,
    },
    hakkindaContainer:{
        // backgroundColor:"red"
    },
    titleContainer: {
        marginBottom: colors.mainPadingHorizantal,
        borderColor: "#E0E0E8",
        borderBottomWidth: colors.borderWidth,
        marginTop:colors.mainPadingHorizantal
        
    },
    titleContainerVersion2: {
        marginBottom: colors.mainPadingHorizantal,
        borderColor: "#E0E0E8",
        borderBottomWidth: colors.borderWidth,
        justifyContent:'space-between',
        flexDirection:'row',
        marginTop:colors.mainPadingHorizantal
    },

    title: {
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        color:colors.text,
        marginBottom: colors.mainPadingHorizantal/2,
        
    },

    cariBilgiContainer:{
        marginBottom:colors.mainPadingHorizantal
    },

    cariBilgiTitle:{
        color:colors.text,
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        marginBottom:colors.mainPadingHorizantal/2
    },

    cariBilgileriTextBaslik:{
        color:colors.text,
        fontSize:colors.fontSizeText,
    },

    cariBilgileriText:{
        color:colors.thirdText,
        fontSize:colors.fontSizeText,
    },
    BakiyeOzelText:{
        color:colors.uygulamaRengi,
        fontSize:colors.fontSizeText,
    },

    kolonContainer:{
        borderColor: "#E0E0E8",
        borderWidth: colors.borderWidth,
        padding:colors.mainPadingHorizantal,
        borderRadius:height*0.015
    },

    kolon:{
        // flexDirection:'row',
        justifyContent:'space-between',
        borderColor: "#E0E0E8",
        // borderBottomWidth: height * 0.0015,
        // paddingVertical:colors.mainPadingHorizantal/2
        marginBottom:colors.mainPadingHorizantal/2
    },
    kolonSon:{
        justifyContent:'space-between',
        borderColor: "#E0E0E8",
    },
    

    bakiyelerContainer:{

    },

    bakiyelerTitle:{
        color:colors.text,
        fontSize:colors.fontSizeText,
        fontWeight:'bold',
        marginBottom:colors.mainPadingHorizantal/2
    },

    tabContainer:{
        flexDirection:'row',
        gap:colors.mainPadingHorizantal/2,
        marginBottom:colors.mainPadingHorizantal/2,
    },

    tab:{
        backgroundColor: '#F1F1F5',
        paddingHorizontal:colors.mainPadingHorizantal/2,
        paddingVertical:colors.mainPadingHorizantal/4,
        borderRadius:height*0.005
    },

    tabText:{
        color:colors.text,
        fontSize:colors.fontSizeText,
        
    },

    loaderContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical:colors.mainPadingHorizantal,
    },
    
    hatirlaticiButton: {
        backgroundColor: colors.uygulamaRengi,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: height * 0.012,
        alignItems: 'center',
        width: '100%',
        position: 'sicky',
        marginVertical: height * 0.012,
        height:colors.buttonHeight,
    },

    hatirlaticiText: {
    fontSize: colors.fontSizeText,
    color: '#fff',
    fontWeight:'bold'
    },



});