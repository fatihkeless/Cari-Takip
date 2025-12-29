import React, { useState,useEffect } from 'react';
import { View, Text, TouchableOpacity, Modal, Image,Dimensions,ScrollView,ActivityIndicator } from 'react-native';
import { styles } from '../styles/CikisStyles';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';
import { submitLogout } from '../context/features/auth/loginSlice';
import {useDispatch,useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee from '@notifee/react-native';


const Cikis = ({ navigation }) => {
    const [isLoading, setIsLoading] = useState(false);
    const userMail = useSelector((state) => state.user.email);
    const loginStatus = useSelector((state) => state.login.success);
    const loginLoading = useSelector((state) => state.login.loading)

    const dispatch = useDispatch();



    const reminderDelete = async () => {  // async ekledik
        const notificationsString = await AsyncStorage.getItem('notifications');
    
        if (notificationsString) {
            const notificationsList = JSON.parse(notificationsString);
            const currentTime = new Date().getTime(); // Şu anki zaman
    
            // şeuan ve Gelecekteki bildirimleri filtrele
            const futureNotifications = notificationsList.filter(notification => {
                const notificationTime = new Date(notification.tarih + ' ' + notification.saat).getTime();
                return notificationTime >= currentTime && notification.email === userMail;
            });
    
            if (futureNotifications.length > 0) {  
                await notifee.cancelTriggerNotifications();

                // console.log("Mevcut Bildirimler:", displayedNotifications);
            } else {
                // console.log("Silinecek bir bildirim bulunamadı.");
            }
            
            
        }
    };
    

    const confirmLogout = async () => {
        setIsLoading(true);
        try {
            reminderDelete()
            dispatch(submitLogout());
        } catch (error) {
            // Hata durumunda custom alert eklenebilir
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!loginStatus) {
            navigation.reset({
                index: 0,
                routes: [{ name: "FirstPage" }],
            });
        }
      }, [loginStatus, navigation]);


    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false} >
                    <View style={styles.infoContainer}>
                        <View style={styles.infoHeader}>
                            <Text style={styles.infoTitle}>OTURUMU KAPAT</Text>
                        </View>
                        <View style={styles.infoBody}>
                        <Text style={styles.infoText}>
                            Çıkış yaptıktan sonra verileriniz güvende kalacak ve giriş yaptığınızda erişilebilir olacaktır.{"\n"}
                            Hatırlatıcılarınız çıkışla birlikte geçici olarak durdurulacak, yeniden girişte otomatik olarak aktif hale gelecektir.
                        </Text>
                        </View>
                    </View>

                    <View style={styles.featuresContainer}>
                        {[
                            { icon: 'lock-closed-outline', text: 'Verileriniz güvende kalır.' },
                            { icon: 'sync-outline', text: 'Tekrar giriş yapabilirsiniz.' },
                            { icon: 'shield-checkmark-outline', text: 'Hesabınız korunur.' },
                            { icon: 'notifications-off-outline', text: 'Hatırlatıcılarınız durdurulur.' }
                        ].map((feature, index) => (
                            <View key={index} style={styles.featureItem}>
                            <Icon name={feature.icon} size={colors.iconHeight} color={colors.uygulamaRengi} />
                            <Text style={styles.featureText}>{feature.text}</Text>
                            </View>
                        ))}
                    </View>

                </ScrollView>

                


                <View style={styles.buttonContainer}>
                    <TouchableOpacity 
                        style={styles.cancelButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Icon 
                            name="arrow-back-outline" 
                            size={colors.iconHeight} 
                            color={colors.uygulamaRengi} 
                        />
                        <Text style={styles.cancelButtonText}>Geri Dön</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[
                            styles.logoutButton,
                        ]}
                        onPress={confirmLogout}
                        disabled={loginLoading || isLoading}
                    >
                        {loginLoading || isLoading ? (
                            <>
                                <ActivityIndicator size="small" color={colors.secondText} />
                            </>
                        ) : (
                            <>
                                <Icon 
                                    name="log-out-outline" 
                                    size={colors.iconHeight} 
                                    color={colors.secondText} 
                                />
                                <Text style={styles.logoutButtonText}>Çıkış Yap</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>
            </View>

        </View>
    );
};

export default Cikis; 