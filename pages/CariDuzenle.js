import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView, Keyboard,Dimensions } from 'react-native';
import { styles } from '../styles/CariDuzenleStyles';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { colors } from '../styles/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CariUpdateModel from '../components/CariUpdateModel';

const CariDuzenle = ({ navigation, route }) => {
    const { customer } = route.params; // Müşteri ID'si veya bilgileri
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(true);
    const [updateLoading, setUpdateLoading] = useState(false);
    const [modalVisible,setModalVisible] = useState(false)
    const [identity,setIdentity] = useState(null)

    const { height } = Dimensions.get('window');

    // Form alanlarını güncelleme fonksiyonu
    const handleChange = (name, value) => {
        setIdentity(name)
        setModalVisible(true)

        // setFormData(prev => ({
        //     ...prev,
        //     [name]: value
        // }));
    };

    // Kaydet butonu için submit fonksiyonu
    const handleSubmit = async () => {
        setUpdateLoading(true);
        try {
            const response = await axios.put(API_ROUTES.CARI_DETAY.replace('id', customer), formData);
            if (response.status === 200) {
                navigation.replace('Cari Liste');
            }
        } catch (error) {
            // Handle errors
        } finally {
            setUpdateLoading(false);
        }
    };

    // API'den müşteri detaylarını çekme fonksiyonu
    const fetchCustomerDetails = async () => {
        try {
            const response = await axios.get(API_ROUTES.CARI_DETAY.replace('id', customer));
            const customerData = response.data;
            setFormData(customerData);
        } catch (error) {
            // Handle errors
        } finally {
            setLoading(false);
        }
    };

    // Component mount edildiğinde müşteri detaylarını çek
    useEffect(() => {
        fetchCustomerDetails();
    }, [customer]);

    return (
        <View style={styles.container}>
            {loading ? (
                <View style={styles.loaderStyle}>
                    <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
                </View>
            ) : (
                <>
                    <ScrollView style={styles.form} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="always">
                        <Text style={styles.title}>TEMEL BİLGİLER</Text>
                        <View style={styles.infoContainer}>
                            <View style={styles.inputContainer}>
                            <Text style={styles.label}>Cari No</Text>
                                <View style={styles.longInput}>
                                    <Text style={styles.longInputText}>{formData.cari_no}</Text>
                                </View>     
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Ad Soyad</Text>
                                <TouchableOpacity style={styles.longInput} onPress={()=>{handleChange('name')}}>
                                    {formData.name ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail" >{formData.name}</Text>
                                    ) : (
                                        <Text style={styles.Tree}>-</Text>
                                    )}
                                    <Ionicons 
                                        name="chevron-forward-outline" 
                                        size={height * 0.0225} 
                                        color={colors.thirdText} 
                                        style={styles.iconStyle} 
                                    />
                                </TouchableOpacity>      
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Firma Adı</Text>
                                <TouchableOpacity style={styles.longInput} onPress={()=>{handleChange('company_name')}}>
                                    {formData.company_name ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail" >{formData.company_name} </Text>
                                    ) : (
                                        <Text style={styles.Tree}>-</Text>
                                    )}
                                    <Ionicons 
                                        name="chevron-forward-outline" 
                                        size={height * 0.0225} 
                                        color={colors.thirdText} 
                                        style={styles.iconStyle} 
                                    />
                                </TouchableOpacity>      
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Telefon</Text>
                                <TouchableOpacity style={styles.longInput} onPress={()=>{handleChange('telefon')}} >
                                    {formData.telefon ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">{formData.telefon}</Text>
                                    ) : (
                                        <Text style={styles.Tree}>-</Text>
                                    )}
                                    <Ionicons 
                                        name="chevron-forward-outline" 
                                        size={height * 0.0225} 
                                        color={colors.thirdText} 
                                        style={styles.iconStyle} 
                                    />
                                </TouchableOpacity>      
                            </View>
                        </View>
                        <Text style={styles.titleSecond}>DETAYLAR</Text>
                        
                        <View style={styles.infoContainer}>
                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Adres</Text>
                                <TouchableOpacity style={styles.longInput} onPress={()=>{handleChange('adres')}}>
                                    {formData.adres ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">{formData.adres}</Text>
                                    ) : (
                                        <Text style={styles.Tree}>-</Text>
                                    )}
                                    <Ionicons 
                                        name="chevron-forward-outline" 
                                        size={height * 0.0225} 
                                        color={colors.thirdText} 
                                        style={styles.iconStyle} 
                                    />
                                </TouchableOpacity>      
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Açıklama</Text>
                                <TouchableOpacity style={styles.longInput} onPress={()=>{handleChange('explanation')}}>
                                    {formData.explanation ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">{formData.explanation}</Text>
                                    ) : (
                                        <Text style={styles.Tree}>-</Text>
                                    )}
                                    <Ionicons 
                                        name="chevron-forward-outline" 
                                        size={height * 0.0225} 
                                        color={colors.thirdText} 
                                        style={styles.iconStyle} 
                                    />
                                </TouchableOpacity>      
                            </View>
                        </View>

                        <CariUpdateModel modalVisible={modalVisible} setModalVisible={setModalVisible} formData={formData} setFormData={setFormData} 
                        identity={identity} setIdentity={setIdentity}/>

                    </ScrollView>



                    <TouchableOpacity
                        style={styles.submitButton}
                        onPress={handleSubmit}
                    >
                        {updateLoading ? (
                            <ActivityIndicator size={colors.iconHeight} color="#ffffff" />
                        ) : (
                            <Text style={styles.submitButtonText}>Kaydet</Text>
                        )}
                    </TouchableOpacity>
                </>
            )}
        </View>
    );
};

export default CariDuzenle;