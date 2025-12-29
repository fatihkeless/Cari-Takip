import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    ScrollView,
    Dimensions,
    ActivityIndicator
} from 'react-native';
import styles from '../styles/HareketTurUpdateModelStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../styles/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';


const HareketTurEkleModel = ({ modalVisible, setModalVisible, formData, setFormData }) => {
    const [selectedItem, setSelectedItem] = useState({});
    const [datas, setDatas] = useState([]);
    const [fetchLoading, setFetchLoading] = useState(false);
    const { height } = Dimensions.get('window');
    const navigation = useNavigation();

    const fetch = async () => {
        try {
            setFetchLoading(true);
            const res = await axios.get(API_ROUTES.CARILER_LIST);
            setDatas(res.data);
        } catch (error) {
            console.error('Fetch error:', error);
        } finally {
            setFetchLoading(false);
        }
    };

    useEffect(() => {
        if (modalVisible) {
            fetch();
        }
        if (formData.cari) {
            const data = { cari: formData.cari, cari_name: formData.cari_name };
            setSelectedItem(data);
        }
    }, [modalVisible]);

    const handleClose = () => {
        setModalVisible(false);
    };

    const handleSelect = (selectedItem) => {
        setSelectedItem(selectedItem);
    };

    const handleSave = () => {
        setModalVisible(false);
        setFormData(prev => ({
            ...prev,
            "cari": selectedItem.cari,
            "cari_name": selectedItem.cari_name
        }));
    };

    return (
        <Modal visible={modalVisible} transparent={true} animationType="slide">
            <View style={styles.modalContainer}>
                <SafeAreaView style={styles.safeArea}>
                <View style={styles.popup}>
                    <View style={styles.popupTitleContainer}>
                        <TouchableOpacity style={styles.closeIcon} onPress={handleClose}>
                            <MaterialCommunityIcons name="close" size={colors.iconHeight} color={colors.text} />
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.saveButton,
                                {
                                    backgroundColor: selectedItem?.cari
                                        ? colors.uygulamaRengi
                                        : colors.uygulamaRengiDisabled,
                                },
                            ]}
                            onPress={handleSave}
                            disabled={!selectedItem?.cari}
                        >
                            <Text style={styles.saveButtonText}>Seç</Text>
                        </TouchableOpacity>
                    </View>

                    {fetchLoading ? (
                        <View style={{ alignItems: 'center', justifyContent: 'center', height: height * 0.5 }}>
                            <ActivityIndicator size="large" color={colors.uygulamaRengi} />
                        </View>
                    ) : datas.length === 0 ? (
                        <View style={styles.res}>
                            <Text style={styles.resText}>
                                Kayıtlı bir cari hesap bulunmamaktadır. Hareket oluşturabilmek için önce bir cari hesap tanımlamalısınız.
                            </Text>
                            <TouchableOpacity
                                style={styles.resButton}
                                onPress={() => {
                                    setModalVisible(false);
                                    navigation.navigate('Cari Ekle');
                                }}
                            >
                                <Text style={styles.resButtonText}>Cari Hesap Oluştur</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <ScrollView style={styles.selectedContainer} showsVerticalScrollIndicator={false}>
                            {datas.map((data, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={[
                                        styles.textContainer,
                                        selectedItem?.cari === data.id ? styles.selectedItem : null
                                    ]}
                                    onPress={() => handleSelect({ cari: data.id, cari_name: data.name })}
                                >
                                    <View style={styles.leftContainer}>
                                        <MaterialCommunityIcons
                                            name="account-circle-outline"
                                            size={height*0.04}
                                            color={selectedItem?.cari === data.id ? colors.uygulamaRengi : colors.text}
                                            style={styles.icon}
                                        />
                                        <Text
                                            style={[
                                                styles.text,
                                                selectedItem?.cari === data.id ? styles.selectedText : null
                                            ]}
                                        >
                                            {data.name}
                                        </Text>
                                    </View>
                                    {selectedItem?.cari === data.id && (
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={colors.iconHeight}
                                            color={colors.uygulamaRengi}
                                            style={{ marginLeft: 'auto' }}
                                        />
                                    )}
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    )}
                </View>
                </SafeAreaView>
            </View>
        </Modal>
    );
};

export default HareketTurEkleModel;
