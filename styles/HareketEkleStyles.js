import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
    },
    form: {
        padding: colors.mainPadingHorizantal,
    },
    inputContainer: {
        marginBottom: colors.mainPadingVertical,
    },
    label: {
        fontSize: colors.fontSizeText,
        color: colors.text,
        fontWeight: '600',
        marginBottom: 4,
    },
    input: {
        backgroundColor: 'transparent',
        height: colors.inputHeight * 0.5,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        fontSize: colors.fontSizeText,
        color: colors.text,
        padding: 0,
    },
    selectInput: {
        height: colors.inputHeight * 0.5,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    selectText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
    },
    submitButton: {
        position: 'absolute',
        bottom: colors.mainPadingVertical,
        left: colors.mainPadingHorizantal,
        right: colors.mainPadingHorizantal,
        backgroundColor: colors.uygulamaRengi,
        height: colors.buttonHeight * 0.85,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    submitButtonText: {
        color: colors.secondText,
        fontSize: colors.fontSizeText,
        fontWeight: '600',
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
    modalOption: {
        paddingVertical: colors.mainPadingVertical,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    modalOptionText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
    },
}); 