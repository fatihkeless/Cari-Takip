import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput, Dimensions } from 'react-native';
import styles from '../styles/HareketUpdateStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';

const HareketEkleModel = ({ modalVisible, setModalVisible, formData, setFormData, identity }) => {
    const [inputText, setInputText] = useState('');
    const { height } = Dimensions.get('window');

    useEffect(() => {
        if (modalVisible && identity) {
            setInputText(formData[identity] ?? ''); // Eğer undefined/null ise boş string ata
        }
    }, [modalVisible, identity]);

    const handleTextChange = (text) => {
        if (identity === 'tutar') {
            // Sadece sayılar ve bir adet ondalık işareti kabul et
            let cleanedText = text.replace(/[^0-9.]/g, '');

            // Birden fazla ondalık işareti varsa, sadece birini tut
            const decimalCount = (cleanedText.match(/\./g) || []).length;
            if (decimalCount > 1) {
                cleanedText = cleanedText.substring(0, cleanedText.lastIndexOf('.'));
            }

            // Tam kısım ve ondalık kısmı ayır
            const [wholePart, decimalPart] = cleanedText.split('.');

            // Tam kısım 9 basamakla sınırlı
            if (wholePart && wholePart.length > 9) {
                cleanedText = wholePart.substring(0, 9);
                if (decimalPart) {
                    cleanedText += `.${decimalPart}`;
                }
            }

            // Ondalık kısım 2 basamakla sınırlı
            if (decimalPart && decimalPart.length > 2) {
                cleanedText = `${wholePart}.${decimalPart.substring(0, 2)}`;
            }

            setInputText(cleanedText);
        } else {
            // Diğer identity değerleri için normal davranış
            setInputText(text);
        }
    };

    const handleClose = () => {
        setModalVisible(false);
    };

    const handleSave = () => {
        let formattedText = inputText;
        if (identity === 'tutar') {
            // Eğer ondalık kısım yoksa, iki sıfır ekle
            if (!formattedText.includes('.')) {
                formattedText += '.00';
            } else if (formattedText.split('.')[1].length === 1) {
                // Eğer ondalık kısım tek basamaksa, bir sıfır daha ekle
                formattedText += '0';
            }
        }
        setModalVisible(false);
        setFormData(prev => ({
            ...prev,
            [identity]: formattedText,
        }));
    };

    const isSaveDisabled = () => {
        if (identity === 'tutar') {
            return inputText === '0' || inputText === '0.0' || inputText === '0.' || inputText === '0.00' || inputText === '';
        }
        return inputText === '';
    };

    const renderCharacterLimit = () => {
        if (identity === 'tutar') {
            const [wholePart, decimalPart] = inputText.split('.');
            return (
                <Text style={styles.characterCount}>
                    <Text style={{ color: wholePart?.length > 0 ? colors.uygulamaRengi : colors.text }}>
                        {wholePart?.length || 0}
                    </Text>
                    <Text style={{ color: colors.text }}>/9</Text>
                    <Text style={{ color: colors.text }}> - </Text>
                    <Text style={{ color: decimalPart?.length > 0 ? colors.uygulamaRengi : colors.text }}>
                        {decimalPart?.length || 0}
                    </Text>
                    <Text style={{ color: colors.text }}>/2</Text>
                </Text>
            );
        } else if (identity === 'explanation') {
            return (
                <Text style={styles.characterCount}>
                    <Text style={{ color: inputText.length > 0 ? colors.uygulamaRengi : colors.text }}>
                        {inputText.length}
                    </Text>
                    <Text style={{ color: colors.text }}>/240</Text>
                </Text>
            );
        }
        return null;
    };

    return (
        <Modal visible={modalVisible} transparent={true} animationType="slide">
            <View style={styles.modalContainer}>
               <SafeAreaView style={styles.safeArea}>
                <View style={styles.popup}>
                    <View style={styles.popupTitleContainer}>
                        <TouchableOpacity style={styles.closeIcon} onPress={handleClose}>
                            <Ionicons name="close" size={colors.iconHeight} color={colors.text} />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.saveButton,
                                {
                                    backgroundColor: isSaveDisabled()
                                        ? colors.uygulamaRengiDisabled
                                        : colors.uygulamaRengi,
                                },
                            ]}
                            onPress={handleSave}
                            disabled={isSaveDisabled()}
                        >
                            <Text style={styles.saveButtonText}>Kaydet</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.inputWrapper}>
                        <View style={styles.inputContainer}>
                            <View style={styles.titleContainer}>
                                <Text style={styles.identityLabel}>
                                    {identity === 'tutar' ? 'Tutar' :
                                    identity === 'explanation' ? 'Açıklama' : ''}
                                </Text>
                                {renderCharacterLimit()}
                            </View>

                            <TextInput
                                style={[
                                    styles.input,
                                    { height: ['tutar'].includes(identity) ? height * 0.1 : height * 0.27 }
                                ]}
                                placeholder={
                                    identity === 'tutar' ? '0.00' :
                                    identity === 'explanation' ? 'Açıklama girin...' :
                                    'Bir şeyler yazın...'
                                }
                                value={inputText}
                                onChangeText={handleTextChange}
                                keyboardType={identity === 'tutar' ? 'numeric' : 'default'} // Sadece tutar için sayısal klavye
                                multiline={identity !== 'tutar'} // Sadece tutar dışında çok satırlı
                                maxLength={identity === 'tutar' ? undefined : 240} // Sadece tutar dışında 240 karakter sınırı
                            />
                        </View>
                    </View>
                </View>
                 </SafeAreaView>
            </View>
        </Modal>
    );
};

export default HareketEkleModel;