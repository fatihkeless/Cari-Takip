import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, Dimensions } from 'react-native';
import styles from '../styles/HareketTurUpdateModelStyles';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { colors } from '../styles/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';


const HareketTurEkleModel = ({ modalVisible, setModalVisible, formData, setFormData, identity, islemTuruUyari}) => {
    const [selectedItem, setSelectedItem] = useState('');
    const [datas, setDatas] = useState([]);

    const { height } = Dimensions.get('window');

    const islemTurleri = [
    { name: 'Dekont', icon: 'file-document-outline', backend_name: 'dekont' },        
    { name: 'Pos', icon: 'credit-card-outline', backend_name: 'pos' },             
    { name: 'Çek-Senet', icon: 'pencil-outline', backend_name: 'cek_senet' },  
    { name: 'Kredi Kartı', icon: 'credit-card-chip-outline', backend_name: 'kredi_karti' },
    { name: 'Fatura', icon: 'file-document-outline', backend_name: 'fatura' },    
    { name: 'Nakit', icon: 'cash', backend_name: 'nakit' }                 
    ];


    const hareketTurleri = [
        { name: 'Alacak', icon: 'arrow-top-right-thin-circle-outline', backend_name: 'alacak' },
        { name: 'Borç', icon: 'arrow-bottom-left-thin-circle-outline', backend_name: 'borc' },
        { name: 'Tahsilat', icon: 'bank-transfer-in', backend_name: 'tahsilat' }, 
        { name: 'Ödeme', icon: 'bank-transfer-out', backend_name: 'odeme' }, 
    ];

    const hareketToIslemMap = {
    alacak: ['dekont', 'cek_senet', 'nakit'],                // Alacakta dekont, çek-senet, nakit kesin kullanılır
    borc: ['dekont', 'fatura', 'cek_senet', 'nakit'],         // Borçta fatura, dekont, çek-senet, nakit kesin kullanılır
    tahsilat: ['pos', 'cek_senet', 'kredi_karti', 'nakit'],   // Tahsilatta kesin pos, çek-senet, kredi kartı, nakit olur
    odeme: ['pos', 'cek_senet', 'kredi_karti', 'fatura', 'nakit'],  // Ödemede bunların hepsi kesinlikle olur
    };

    
    const paraBirimleri = [
        { name: 'Türk Lirası', icon: 'currency-try' ,backend_name:'TRY'},
        { name: 'Dolar', icon: 'currency-usd',backend_name:'USD' },
        { name: 'Euro', icon: 'currency-eur' ,backend_name:'EUR'}
    ];

    useEffect(() => {
        if (modalVisible && identity) {
            if (identity === 'islem_turu') {
                // hareket_turu yoksa tüm işlem türlerini göster (veya boş liste)
                const hareketTuru = formData.hareket_turu;
                if (hareketTuru && hareketToIslemMap[hareketTuru]) {
                    const uygunIslemTurleri = islemTurleri.filter(islem =>
                        hareketToIslemMap[hareketTuru].includes(islem.backend_name)
                    );
                    setDatas(uygunIslemTurleri);
                } else {
                    // hareket türü seçilmediyse işlem türü listesini boş yapabiliriz
                    setDatas([]);
                }
            } else if (identity === 'hareket_turu') {
                setDatas(hareketTurleri);
            } else if (identity === 'para_birimi') {
                setDatas(paraBirimleri);
            }
        }
        if (identity) {
            setSelectedItem(formData[identity])
        }
    }, [modalVisible, identity, formData.hareket_turu]);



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
            [identity]: selectedItem,
        }));
        if (identity==="hareket_turu"){
            if( formData[identity] && formData[identity]!=selectedItem && formData.islem_turu ){
                islemTuruUyari()
                setFormData(prev => ({
                    ...prev,
                    islem_turu: ""
                }));
            }
        }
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
                                    backgroundColor: selectedItem
                                        ? colors.uygulamaRengi
                                        : colors.uygulamaRengiDisabled,
                                },
                            ]}
                            onPress={handleSave}
                            disabled={!selectedItem}
                        >
                            <Text style={styles.saveButtonText}>Seç</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.selectedContainer} showsVerticalScrollIndicator={false}>
                        {datas.map((data, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[
                                    styles.textContainer,
                                    selectedItem === data.backend_name ? styles.selectedItem : null
                                ]}
                                onPress={() => handleSelect(data.backend_name)}
                            >   
                            <View style={styles.leftContainer}>
                                <MaterialCommunityIcons
                                    name={data.icon}
                                    size={height*0.04} 
                                    color={selectedItem === data.backend_name ? colors.uygulamaRengi : colors.text}
                                    style={styles.icon}
                                />
                                <Text
                                    style={[
                                        styles.text,
                                        selectedItem === data.backend_name ? styles.selectedText : null
                                    ]}
                                >
                                    {data.name}
                                </Text>
                            </View>
                                {selectedItem === data.backend_name ? (
                                    <Ionicons
                                    name="checkmark-circle"
                                    size={colors.iconHeight}
                                    color={colors.uygulamaRengi}
                                    style={{ marginLeft: 'auto' }} // Sağ tarafa itmek için
                                />
                         
                                ):null}
                                        
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>
                </SafeAreaView>
            </View>
        </Modal>
    );
};

export default HareketTurEkleModel;