import React, { useState } from 'react';
import {
    View, Text, TextInput, TouchableOpacity, ScrollView,
    StyleSheet, Dimensions, ActivityIndicator, Keyboard, InteractionManager
} from 'react-native';
import { colors } from '../styles/colors';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { useDispatch } from 'react-redux';
import { showMessage } from '../context/features/message/messageSlice';
import { useNavigation } from '@react-navigation/native';

const { height } = Dimensions.get('window');

const BizeUlasin = () => {
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    const navigation = useNavigation();

const handleSubmit = async () => {
    setLoading(true);
    try {
        await axios.post(API_ROUTES.ILETISIM, { message });

        Keyboard.dismiss();

        InteractionManager.runAfterInteractions(() => {
            setTimeout(() => {
                dispatch(showMessage({
                    message: "Başarıyla gönderildi!",
                    variant: "success",
                }));
                setLoading(false);
                navigation.navigate('Ana Sayfa');
            }, 200); // Hepsi birlikte, senkron şekilde
        });

    } catch (error) {
        
        const status = error.response?.status;
        const isNetworkError = error.message === "Network Error";

        // Eğer interceptor'da zaten işlenmişse burada tekrar mesaj gösterme
        const isHandledGlobally =
        status === 401 || status === 408 || status === 429 || status >= 500 || isNetworkError;

        if (!isHandledGlobally) {
        dispatch(showMessage({
            message: "Bilinmeyen bir hata oluştu. Lütfen tekrar deneyin.",
            variant: "error",
        }));
        }
        setLoading(false);
    }
};



    return (
        <View style={styles.pageContainer}>
            <ScrollView
                style={styles.container}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="always"
            >
                <Text style={styles.title}>BİZE ULAŞIN</Text>
                <View style={styles.messageContainer}>
                    <TextInput
                        style={styles.textArea}
                        placeholder="Mesajınız"
                        onChangeText={(text) => {
                            if (text.length <= 240) setMessage(text);
                        }}
                        value={message}
                        autoCapitalize="none"
                        placeholderTextColor={colors.text}
                        multiline={true}
                        numberOfLines={6}
                        maxLength={240}
                    />
                    <Text style={[
                        styles.charCount,
                        { color: message.length === 240 ? colors.uygulamaRengi : colors.text }
                    ]}>
                        {message.length}/<Text style={{ color: colors.uygulamaRengi }}>240</Text>
                    </Text>
                </View>
            </ScrollView>

            <TouchableOpacity
                style={[
                    styles.submitButton,
                    (!message) && styles.submitButtonDisabled
                ]}
                onPress={handleSubmit}
                disabled={!message || loading}
            >
                {loading ? (
                    <ActivityIndicator size={colors.iconHeight} color="#ffffff" />
                ) : (
                    <Text style={styles.submitButtonText}>Gönder</Text>
                )}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    pageContainer: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
    },
    container: {
        paddingHorizontal: colors.mainPadingHorizantal,
        paddingVertical: colors.mainPadingVertical,
    },
    title: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        marginBottom: colors.mainPadingHorizantal,
        color: colors.ustBaslikRengi,
        textAlign: 'left',
    },
    messageContainer: {
        borderRadius: height * 0.006,
        borderWidth: 1,
        borderColor: colors.border,
        height: height * 0.325,
        padding: colors.mainPadingHorizantal,
        flexDirection: 'column',
        justifyContent: 'space-between',
        marginBottom: colors.mainPadingVertical * 2,
    },
    textArea: {
        width: '100%',
        padding: 0,
        color: colors.text,
        fontSize: colors.fontSizeText,
        height: height * 0.225,
        textAlignVertical: 'top',
        lineHeight: colors.lineHeight,
    },
    charCount: {
        textAlign: 'right',
        fontSize: colors.fontSizeText - 2,
        color: colors.text,
    },
    submitButton: {
        marginHorizontal: colors.mainPadingVertical,
        marginVertical: colors.mainPadingHorizantal,
        backgroundColor: colors.uygulamaRengi,
        height: colors.buttonHeight,
        borderRadius: height * 0.012,
        justifyContent: 'center',
        alignItems: 'center',
    },
    submitButtonDisabled: {
        backgroundColor: colors.uygulamaRengiDisabled,
    },
    submitButtonText: {
        color: colors.secondText,
        fontSize: colors.fontSizeText,
        fontWeight: '600',
    },
});

export default BizeUlasin;

