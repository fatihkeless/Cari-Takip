import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, TextInput, Alert } from 'react-native';
import styles from '../styles/ExplanationStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';

const Explanation = ({ modalVisible, setModalVisible, aciklama, setAciklama }) => {
    const [inputText, setInputText] = useState('');
    const maxLength = 240;

    useEffect(() => {
        if (modalVisible) {
            setInputText(aciklama);
        }
    }, [modalVisible]);

    const handleSave = () => {
        if (inputText.length > maxLength) {
            Alert.alert('Uyarı', 'Açıklama 240 karakteri aşamaz.');
            return;
        }
        setAciklama(inputText);
        setModalVisible(false);
    };

    const close = () => {
        setModalVisible(false);
        setInputText('');
    };

    const handleTextChange = (text) => {
        if (text.length <= maxLength) {
            setInputText(text);
        } else {
            Alert.alert('Uyarı', 'Açıklama 240 karakteri aşamaz.');
        }
    };


        const renderCharacterLimit = () => {

            return (
                <Text style={styles.characterCount}>
                    <Text style={{ color: inputText.length > 0 ? colors.uygulamaRengi : colors.text }}>
                        {inputText.length}
                    </Text>
                    <Text style={{ color: colors.text }}>/240</Text>
                </Text>
            );
        }



    return (
        <Modal visible={modalVisible} transparent={true} animationType="slide">
            <View style={styles.modalContainer}>
                <SafeAreaView style={styles.safeArea}>
                <View style={styles.popup}>
                    <View style={styles.popupTitleContainer}>
                        <TouchableOpacity style={styles.closeIcon} onPress={close}>
                            <Ionicons name="close" size={colors.iconHeight} color={colors.text} />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.saveButton,
                                {
                                    backgroundColor: inputText
                                        ? colors.uygulamaRengi
                                        : colors.uygulamaRengiDisabled,
                                },
                            ]}
                            onPress={handleSave}
                            disabled={!inputText}
                        >
                            <Text style={styles.saveButtonText}>Kaydet</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.inputWrapper}>
                        <View style={styles.inputContainer}>
                            <View style={styles.titleContainer}>
                                <Text style={styles.identityLabel}>
                                    Açıklama
                                </Text>
                                {renderCharacterLimit()}
                            </View>

                            <TextInput
                                style={
                                    styles.input
                                }
                                placeholder={
                                   'Açıklama girin...' 
                                }
                                value={inputText}
                                onChangeText={handleTextChange}
                                multiline={true} // Sadece tutar dışında çok satırlı
                                maxLength={240} // Sadece tutar dışında 240 karakter sınırı
                            />
                        </View>
                    </View>
                </View>
                </SafeAreaView>
            </View>
        </Modal>
    );
};

export default Explanation;