import { StyleSheet,Dimensions } from 'react-native';
import { colors } from './colors';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
        paddingHorizontal: colors.mainPadingHorizantal,
        paddingVertical: colors.mainPadingVertical,
    },

    containerTitle:{
        color:colors.ustBaslikRengi,
        fontSize:colors.fontSizeText,
        marginBottom:colors.mainPadingHorizantal,
        fontWeight:'bold'
    },
    header: {
        padding: colors.mainPadingVertical,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        marginHorizontal: -colors.mainPadingHorizantal,
        marginTop: -colors.mainPadingVertical,
    },
    headerText: {
        fontSize: colors.fontSizeTextLarge,
        textAlign: 'center',
        color: colors.text,
    },
    searchInput: {
        backgroundColor: '#fff',
        height: colors.searchHeight,
        borderRadius: height * 0.005,
        paddingHorizontal: colors.mainPadingVertical,
        borderWidth: 1,
        borderColor: colors.border,
        color: colors.text,
        fontSize:colors.fontSizeText,
        marginBottom:colors.mainPadingHorizantal/4
    },
    tabContainer: {
        flexDirection: 'row',
        marginBottom: colors.mainPadingVertical,
    },
    tab: {
        flex: 1,
        paddingVertical: 8,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: colors.uygulamaRengi,
    },
    tabText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
    },
    activeTabText: {
        color: colors.uygulamaRengi,
        fontWeight: '600',
    },
    bakiyelerContainer: {
        flex: 1,
    },
    bakiyeItem: {
        width: '100%',
        paddingVertical: colors.mainPadingHorizantal,
        borderBottomWidth: 1,
        borderColor: colors.border,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    firstContainer: {
        width: "100%"
    },
    bakiyeContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    bakiyeDetails: {
        flex: 1,
    },
    bakiyeIsim: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        color: colors.text,
    },
    bakiyeFirma: {
        fontSize: colors.fontSizeTextMini,
        color: colors.thirdText,
        marginTop: 4,
    },
    bakiyeMiktar: {
        fontSize: colors.fontSizeTextMini,
        fontWeight: '500',
    },
    borcText: {
        color: colors.red,
    },
    alacakText: {
        color: colors.green,
    },

    arrowContainer: {
        position: 'absolute',
        right: height * 0.015,
        top: '50%',
    },
    
    loaderStyle: {
        marginTop:height * 0.01,
        alignItems: "center",
        justifyContent:"center",
    },

}); 