import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView, Keyboard,Dimensions } from 'react-native';
import { styles } from '../styles/CariEkleStyles';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { colors } from '../styles/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CariUpdateModel from '../components/CariUpdateModel';
import { setUser } from '../context/features/user/userSlice';
import { useDispatch, useSelector } from 'react-redux';
import CariHakAlertModel from '../components/CariHakAlertModal'


const CariEkle = ({ navigation }) => {
    const [formData, setFormData] = useState({});
    const [updateLoading, setUpdateLoading] = useState(false);
    const [modalVisible,setModalVisible] = useState(false)
    const [identity,setIdentity] = useState(null)
    const [errorMessage, setErrorMessage] = useState('');
    const [alertVisible, setAlertVisible] = useState(false);

    const { height } = Dimensions.get('window');

    const user = useSelector((state) => state.user);
    const dispatch=useDispatch()

    // Form alanlarını güncelleme fonksiyonu
    const handleChange = (name, value) => {
        setIdentity(name)
        setModalVisible(true)
    };


    const handleSubmit = async () => {
        setUpdateLoading(true);
        setErrorMessage("")
        try {
            const response = await axios.post(API_ROUTES.CARI, formData);
            if (response.status === 201) {
                dispatch(setUser({credit:user.credit-1}))
                navigation.replace('Cari Liste');
            }
        } catch (error) {
            if (error.response && error.response.data) {
                // Backend’den dönen hata mesajı burada olur
                const backendError = error.response.data.credit || error.response.data.detail || 'Bilinmeyen hata';
                setErrorMessage(backendError);
                setAlertVisible(true)
                // console.log(backendError)
            } else {
                setErrorMessage('İstek gönderilirken hata oluştu.');
            }
        } finally {
            setUpdateLoading(false);
        }
    };

    // keyboardShouldPersistTaps="always" sayesınde klavye acıkken baska butona tıklayıp tepkı alıyorsun ılk anda  
    return (
        <View style={styles.container}>
                <>
                    <ScrollView style={styles.form} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="always"> 
                        <Text style={styles.title}>TEMEL BİLGİLER</Text>
                        <View style={styles.infoContainer}>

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
                        style={[
                            styles.submitButton,
                            (!formData.name || !formData.company_name) && styles.submitButtonDisabled
                        ]}
                        onPress={handleSubmit}
                        disabled={!formData.name || !formData.company_name}
                    >
                        {updateLoading ? (
                            <ActivityIndicator size={colors.iconHeight} color="#ffffff" />
                        ) : (
                            <Text style={styles.submitButtonText}>Kaydet</Text>
                        )}
                    </TouchableOpacity>
                </>

                <CariHakAlertModel
                    isVisible={alertVisible}
                    message={errorMessage}
                    title={"Kayıt Başarısız"}
                    onClose={() => setAlertVisible(false)}
                    onPurchase={() => navigation.navigate('Satın Al')}
                />
        </View>
    );
};

export default CariEkle;