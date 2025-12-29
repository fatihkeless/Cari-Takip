import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { styles } from '../styles/HareketDuzenleStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { API_ROUTES } from '../utils/constant';
import axios from 'axios';
import HareketUpdateModel from '../components/HareketUpdateModel';
import HareketTurUpdateModel from '../components/HareketTurUpdateModel' 
import AlertModal from '../components/AlertModal';


const HareketDuzenle = ({ navigation, route }) => {
    const { customer } = route.params;
    const [isDatePickerVisible, setDatePickerVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const [updateLoading, setUpdateLoading] = useState(false);
    const [formData, setFormData] = useState({});
    const [modalVisible, setModalVisible] = useState(false);
    const [modalTurVisible, setModalTurVisible] = useState(false);
    const [identity, setIdentity] = useState(null);
    const [identityTur, setIdentityTur] = useState(null);
    const [modalNotChangeVisible, setModalNotChangeVisible] = useState(false);
    const [messgeNotChange,setMessageNotChange] = useState("")
    
    const [message,setMessage] = useState("")
    const [alertVisible, setAlertVisible] = useState(false);

    const { height } = Dimensions.get('window');

    const handleChange = (name) => {
        setIdentity(name);
        setModalVisible(true);
    };

    const handleTurChange = (name) => {
        setIdentityTur(name);
        setModalTurVisible(true);
    };


    const handleNotChange = (type) => {
        if (type==="hareket_turu"){
            setMessageNotChange("Hareket türü güncellenemez.")
        }else{
            setMessageNotChange("Para Birimi güncellenemez.")
        }
        
        setModalNotChangeVisible(true);
    };

    const fetchCustomerDetails = async () => {
        try {
            const response = await axios.get(API_ROUTES.HAREKETLER_DETAY.replace('id', customer));
            const customerData = response.data;
            // console.log("hareketdetay:", customerData);
            setFormData(customerData);
        } catch (error) {
            // console.log('error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomerDetails();
    }, [customer]);

    const handleSubmit = async() => {
        setUpdateLoading(true);
        try {
            const response = await axios.put(API_ROUTES.HAREKETLER_DETAY.replace('id', customer), formData);
            if (response.status === 200) {
                
                const state = navigation.getState();
                const routes = state.routes;
                const previousRoute = routes[routes.length - 2];
                const previousRouteName = previousRoute?.name;

                if (previousRouteName === 'Hareketler') {
                    navigation.pop();
                    navigation.replace('Hareketler');
                } else {
                    navigation.pop();
                    navigation.replace('Cari Hareketler', { customer: response.data.cari });
                }
            }
        }catch (error) {
            if (error.response && error.response.status === 400) {
                const data = error.response.data;

                let errMsg = "Bir hata oluştu.";

                if (typeof data === 'object' && data !== null) {
                // İlk alanın ilk mesajı
                const firstKey = Object.keys(data)[0];
                if (Array.isArray(data[firstKey]) && data[firstKey].length > 0) {
                    errMsg = data[firstKey][0];
                } else if (typeof data[firstKey] === 'string') {
                    errMsg = data[firstKey];
                }
                } else if (typeof data === 'string') {
                errMsg = data;
                }

                setMessage(errMsg);
                setAlertVisible(true);
            } else {
                // console.log("error:",error)
            }
        } finally {
            setUpdateLoading(false);
        }
    };

    const showDatePicker = () => {
        setDatePickerVisible(true);
    };

    const hideDatePicker = () => {
        setDatePickerVisible(false);
    };

    const handleDateConfirm = (date) => {
        const isoDate = date.toISOString(); // Convert to ISO 8601 format
        setFormData({ ...formData, tarih_saat: isoDate });
        hideDatePicker();
    };

    const formatDate = (isoString) => {
        if (!isoString) return '';
        const date = new Date(isoString);
        return date.toLocaleDateString('tr-TR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const islemTuruMapping = {
        dekont: "Dekont",
        pos: "POS",
        cek_senet: "Çek/Senet",
        kredi_karti: "Kredi Kartı",
        fatura: "Fatura",
        nakit: "Nakit"
      };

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
                                <Text style={styles.label}>Hareket No</Text>
                                <View style={styles.longInput}>
                                    <Text style={styles.longInputText}>{formData.hareket_no}</Text>
                                </View>
                            </View>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Hareket türü</Text>
                                <TouchableOpacity style={styles.longInput} onPress={() => { handleNotChange('hareket_turu') }}>
                                    {formData.hareket_turu ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">
                                             {
                                                formData.hareket_turu === 'borc' ? 'Borç' :
                                                formData.hareket_turu === 'alacak' ? 'Alacak' :
                                                formData.hareket_turu === 'tahsilat' ? 'Tahsilat' :
                                                formData.hareket_turu === 'odeme' ? 'Ödeme' :
                                                ''
                                                }
                                        </Text>
                                      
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
                                <Text style={styles.label}>İşlem Türü</Text>
                                <TouchableOpacity style={styles.longInput} onPress={() => { handleTurChange('islem_turu') }}>
                                    {formData.islem_turu ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">
                                            {islemTuruMapping[formData.islem_turu] || ""}
                                        </Text>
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
                                <Text style={styles.label}>Para Birimi</Text>
                                <TouchableOpacity style={styles.longInput} onPress={() => { handleNotChange('para_birimi') }}>
                                    {formData.para_birimi ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">
                                            {formData.para_birimi === 'TRY' ? 'Türk Lirası' : formData.para_birimi === 'USD' ? 'Dolar' : formData.para_birimi === 'EUR' ?  'Euro' : ''}
                                        </Text>
                                      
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
                                <Text style={styles.label}>Tutar</Text>
                                <TouchableOpacity style={styles.longInput} onPress={() => { handleChange('tutar') }}>
                                    {formData.tutar ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">{formData.tutar}</Text>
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
                                <Text style={styles.label}>Tarih Saat</Text>
                                <TouchableOpacity style={styles.longInput} onPress={showDatePicker}>
                                    {formData.tarih_saat ? (
                                        <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">{formatDate(formData.tarih_saat)}</Text>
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
                                <TouchableOpacity style={styles.longInput} onPress={() => { handleChange('explanation') }}>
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

                        <HareketUpdateModel modalVisible={modalVisible} setModalVisible={setModalVisible} formData={formData} setFormData={setFormData}
                            identity={identity} setIdentity={setIdentity} />

                        <HareketTurUpdateModel modalVisible={modalTurVisible} setModalVisible={setModalTurVisible} formData={formData} setFormData={setFormData}
                            identity={identityTur} setIdentity={setIdentityTur} />

                        <DateTimePickerModal
                            isVisible={isDatePickerVisible}
                            mode="datetime"
                            onConfirm={handleDateConfirm}
                            onCancel={hideDatePicker}
                        />

                        <AlertModal
                            isVisible={alertVisible}
                            message={message}
                            title={"Uyarı"}
                            onClose={() => setAlertVisible(false)}
                        />

                        
                        <AlertModal
                            isVisible={modalNotChangeVisible}
                            message={messgeNotChange}
                            title={"Uyarı"}
                            onClose={() => setModalNotChangeVisible(false)}
                        />

                        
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

export default HareketDuzenle;