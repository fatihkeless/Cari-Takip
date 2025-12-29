import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { styles } from '../styles/HareketDuzenleStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { API_ROUTES } from '../utils/constant';
import axios from 'axios';
import HareketEkleModel from '../components/HareketEkleModel';
import HareketTurEkleModel from '../components/HareketTurEkleModel' 
import HareketCariEkleModel from '../components/HareketeCariEkleModel';
import AlertModal from '../components/AlertModal';


const HareketEkle = ({ navigation, route }) => {
    const { selectedCustomer } = route.params || '';
    // console.log("customerselected:",selectedCustomer)
    const [isDatePickerVisible, setDatePickerVisible] = useState(false);
    const [loading, setLoading] = useState(true);
    const [updateLoading, setUpdateLoading] = useState(false);
    const [formData, setFormData] = useState({});
    const [modalVisible, setModalVisible] = useState(false);
    const [modalTurVisible, setModalTurVisible] = useState(false);
    const [modalCariEkleVisible, setModalCariEkleVisible] = useState(false);
    const [identity, setIdentity] = useState(null);
    const [identityTur, setIdentityTur] = useState(null);

    const [message,setMessage] = useState("")
    const [alertVisible, setAlertVisible] = useState(false);

    const { height } = Dimensions.get('window');

    const isFormValid = formData.cari && formData.hareket_turu && formData.para_birimi && formData.tutar && formData.tarih_saat;

    // console.log("formData:",formData)


    const fetchCustomerDetails = async () => {
        try {
            const response = await axios.get(API_ROUTES.CARI_DETAY.replace('id', selectedCustomer));
            const customerData = response.data;
            setFormData(prev => ({
                ...prev,
                "cari_name": customerData.name, // String olarak kullan
                "cari": customerData.id, 
            }));
        } catch (error) {
            // console.log('error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(()=>{
        if(selectedCustomer){
            fetchCustomerDetails()
        }else{
            setLoading(false)
        }
    },[])

    const handleChange = (name) => {
        setIdentity(name);
        setModalVisible(true);
    };

    const handleTurChange = (name) => {
        if(name==="islem_turu"){
            if(formData.hareket_turu){
                setIdentityTur(name);
                setModalTurVisible(true);
            }else{
                setMessage("İşlem türü seçimi, yalnızca belirlenen hareket türüyle uyumlu seçenekler arasından yapılabilmektedir. Lütfen önce hareket türünü belirleyiniz.");
                setAlertVisible(true)
            }
        }else{
            setIdentityTur(name);
            setModalTurVisible(true);
        }
    };

    const handleCariEkleChange = () => {
        setModalCariEkleVisible(true);
    };


    const handleSubmit = async() => {
        setUpdateLoading(true);
        setMessage("")
        try {
            const response = await axios.post(API_ROUTES.HAREKETLER, formData);
            if (response.status === 201) {
                navigation.pop();
                if(selectedCustomer){
                    navigation.replace('Cari Hareketler', { customer:response.data.cari });
                }else{
                    navigation.replace('Hareketler');
                }
                
            }
        } catch (error) {
            if (error.response && error.response.status === 400) {
                const data = error.response.data;
                // Mesaj bir dizi olarak gelmiş olabilir
                const errMsg =
                    Array.isArray(data) && data.length > 0 ? data[0] :
                    typeof data === 'string' ? data :
                    "Bir hata oluştu.";
                setMessage(errMsg);
                setAlertVisible(true)
            } else {
                setMessage("Beklenmeyen bir hata oluştu.");
            }
        }finally {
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
        console.log(isoDate)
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

    const islemTuruUyari=()=>{
        setMessage("Seçilen hareket türü değiştirildiği için işlem türü sıfırlanmıştır. Lütfen yeni hareket türüne uygun bir işlem türü seçiniz.");
        
        setTimeout(() => {
            setAlertVisible(true)
        }, 350);
    }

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
                            {selectedCustomer ? (
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Cari</Text>
                                    <View style={styles.longInput} numberOfLines={1} ellipsizeMode="tail">
                                        <Text style={styles.longInputText}>{formData.cari_name}</Text>
                                    </View>
                                </View>
                            ):(
                                <View style={styles.inputContainer}>
                                    <Text style={styles.label}>Cari</Text>
                                    <TouchableOpacity style={styles.longInput} onPress={handleCariEkleChange}>
                                        {formData.cari_name ? (
                                            <Text style={styles.longInputText} numberOfLines={1} ellipsizeMode="tail">
                                                {formData.cari_name}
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
                            )}
                            

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Hareket türü</Text>
                                <TouchableOpacity style={styles.longInput} onPress={() => { handleTurChange('hareket_turu') }}>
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
                                <TouchableOpacity style={styles.longInput} onPress={() => { handleTurChange('para_birimi') }}>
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

                        <HareketEkleModel modalVisible={modalVisible} setModalVisible={setModalVisible} formData={formData} setFormData={setFormData}
                            identity={identity} setIdentity={setIdentity} />

                        <HareketTurEkleModel modalVisible={modalTurVisible} setModalVisible={setModalTurVisible} formData={formData} setFormData={setFormData}
                            identity={identityTur} setIdentity={setIdentityTur} islemTuruUyari={islemTuruUyari} />

                        <HareketCariEkleModel modalVisible={modalCariEkleVisible} setModalVisible={setModalCariEkleVisible} formData={formData} setFormData={setFormData}
                            identity={identityTur}/> 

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
                    </ScrollView>

                    <TouchableOpacity
                        style={[
                            styles.submitButton, 
                            !isFormValid && styles.submitButtonDisabled
                        ]}
                        onPress={handleSubmit}
                        disabled={!isFormValid} // Buton sadece form geçerliyse aktif olur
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

export default HareketEkle;