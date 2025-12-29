import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput,Dimensions } from 'react-native';
import styles from '../styles/CariUpdateStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';

const CariUpdateModel = ({ modalVisible, setModalVisible, formData, setFormData, identity }) => {
    const [inputText, setInputText] = useState('');
    const [maxLength, setMaxLength] = useState(30);

    const { height } = Dimensions.get('window');

    useEffect(() => {
        if (identity) {
            if (identity === 'company_name') {
                setMaxLength(40);
            } else if (['name', 'telefon'].includes(identity)) {
                setMaxLength(30);
            } else {
                setMaxLength(240);
            }
        }
    }, [identity]);


    useEffect(() => {
        if (modalVisible && identity) {
            setInputText(formData[identity] || ''); // formData içindeki mevcut değeri al
        }
    }, [modalVisible, identity]);

    const handleTextChange = (text) => {
        setInputText(text);
    };

    const handleClose = () => {
        setModalVisible(false);
    };

    const handleSave = () => {
        setModalVisible(false);
        setFormData(prev => ({
            ...prev,
            [identity]: inputText,
        }));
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
                                    {identity === 'telefon' ? 'Telefon' :
                                    identity === 'name' ? 'Ad Soyad' :
                                    identity === 'company_name' ? 'Firma Adı' :
                                    identity === 'adres' ? 'Adres' :
                                    identity === 'explanation' ? 'Açıklama' : ''}
                                </Text>

                                <Text style={styles.characterCount}>
                                    <Text style={{ 
                                        color: inputText.length > 0 ? colors.uygulamaRengi : colors.text 
                                    }}>
                                        {inputText.length}
                                    </Text>
                                    <Text style={{ 
                                        color: inputText.length === maxLength ? colors.uygulamaRengi : colors.text 
                                    }}>
                                        /{maxLength}
                                    </Text>
                                </Text>
                            </View>

                            <TextInput
                                style={[
                                    styles.input,
                                    { height: ['telefon', 'name', 'company_name'].includes(identity) ? height * 0.1 : height * 0.27 }
                                ]}
                                placeholder={
                                    identity === 'telefon' ? 'Telefon numarasını girin...' :
                                    identity === 'name' ? 'Adını ve soyadını girin...' :
                                    identity === 'company_name' ? 'Firma adını girin...' :
                                    identity === 'adres' ? 'Adresi girin...' :
                                    identity === 'explanation' ? 'Açıklama girin...' :
                                    'Bir şeyler yazın...'
                                }
                                multiline={true}
                                value={inputText}
                                onChangeText={handleTextChange}
                                maxLength={maxLength}
                                keyboardType={identity === 'telefon' ? 'numeric' : 'default'}
                            />

                        </View>
                    </View>

                </View>
                </SafeAreaView>
            </View>
        </Modal>
    );
};

export default CariUpdateModel;

