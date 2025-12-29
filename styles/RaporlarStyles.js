import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
        paddingHorizontal: colors.mainPadingHorizantal,
        // paddingVertical: colors.mainPadingVertical,
        paddingTop:colors.mainPadingHorizantal
    },

    title: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        color: colors.ustBaslikRengi,
        textAlign: 'left',
        marginBottom:colors.mainPadingHorizantal/4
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
        borderRadius: 25,
        paddingHorizontal: 15,
        marginVertical: colors.mainPadingVertical,
        borderWidth: 1,
        borderColor: colors.border,
    },
    raporItem: {
        width: '100%',
        padding: colors.mainPadingHorizantal,
        borderWidth: colors.borderWidth,
        borderColor: colors.border,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop:colors.mainPadingHorizantal,
        borderRadius: height * 0.013,
        
    },

    firstContainer: {
        width: "95%"
    },
    raporContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    raporText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
        flex: 1,
        marginRight: colors.mainPadingHorizantal,
        lineHeight:colors.lineHeight
    },
    iconContainer: {
    },
    divider: {
        height: 1,
        backgroundColor: colors.border,
        marginVertical: 4,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: colors.MainContainerBackground,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        padding: colors.mainPadingHorizantal,
    },
    modalTitle: {
        fontSize: colors.fontSizeTextLarge,
        fontWeight: '600',
        color: colors.text,
        marginBottom: 10,
        textAlign: 'center',
    },
    modalSubtitle: {
        fontSize: colors.fontSizeText,
        color: colors.thirdText,
        marginBottom: 20,
        lineHeight: 20,
        textAlign: 'center',
    },
    currencyItem: {
        paddingVertical: 15,
        paddingHorizontal: colors.mainPadingHorizantal,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    selectedCurrency: {
        backgroundColor: colors.MainContainerBackground,
    },
    currencyText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
    },
    modalOption: {
        paddingVertical: 15,
        paddingHorizontal: colors.mainPadingHorizantal,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    modalOptionText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
        textAlign: 'center',
    }
}); 