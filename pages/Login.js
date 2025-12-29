import React, { useState, useEffect } from 'react';
import { Text, TextInput, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import { submitLogin } from '../context/features/auth/loginSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/LoginStyles';
import { colors } from '../styles/colors'; // Adjust the import path as necessary
import Icon from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import notifee, { EventType, TriggerType} from '@notifee/react-native';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';


const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false); // State for password visibility

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const loading = useSelector((state) => state.login.loading);
  const loginStatus = useSelector((state) => state.login.success);
  const userMail = useSelector((state) => state.user.email);



  const handleLogin = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email gerekli!';
    if (!password) newErrors.password = 'Şifre gerekli!';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    dispatch(submitLogin(email, password));
  };




  useFocusEffect(
    useCallback(() => {
      if (loginStatus) {
        checkNotificationsOnAppStart();
        navigation.reset({
          index: 0,
          routes: [{ name: "Ana Sayfa" }],
        });
      }
    }, [loginStatus, navigation])
  );



  const checkNotificationsOnAppStart = async () => {
    try {
      // console.log("loginnotificationscheckkk")
      const notificationsString = await AsyncStorage.getItem('notifications');
  
      if (notificationsString) {
        const notificationsList = JSON.parse(notificationsString);
        const currentTime = new Date().getTime(); // Şu anki zaman

        // gelecek bildirimleri filtrele
        const futureNotifications = notificationsList.filter(notification => {
          const notificationTime = new Date(notification.tarih + ' ' + notification.saat).getTime(); // Tarih ve saat bilgisini birleştir

  

          return notificationTime > currentTime && notification.email === userMail;
        })

        // console.log("futureNotifications:",futureNotifications)

        if (futureNotifications.length > 0) {
          

          const displayedNotifications = await notifee.getDisplayedNotifications();
          // console.log("Mevcut Bildirimler:", displayedNotifications);
    
          // Eğer Notifee'de geleceğe dair hiç bildirim yoksa
          if (displayedNotifications.length === 0) {
            // console.log("Notifee'de hiçbir bildirim bulunmuyor, yeni bildirimler kaydediliyor...");
            for (const notification of futureNotifications) {
                // Bildirimi tekrar kaydet
                try {
                    const notificationId = await notifee.createTriggerNotification(
                        {
                            title: `Hareket Hatırlatması: ${notification.title}`,
                            body: `Cari hareketiniz için belirlediğiniz hatırlatıcı zamanı geldi. Lütfen işleminizi gözden geçirin.`,
                            android: {
                                channelId: 'reminder',
                                smallIcon: 'ic_launcher',
                                sound: 'arriving',
                                pressAction: {
                                    id: 'default',
                                },
                            },
                            data: {
                                hatirlatici_id: notification.hatirlatici_id,
                                explanations: notification.explanations,
                                saat: notification.saat,
                                tarih: notification.tarih,
                                notificationId: notification.id,
                                email: notification.email,
                                screen: 'Bildirimler',
                            },
                        },
                        {
                            type: TriggerType.TIMESTAMP,
                            timestamp: moment(notification.tarih + ' ' + notification.saat, 'YYYY-MM-DD HH:mm').valueOf(),
                        }
                    );
                    // console.log(`Bildirim başarıyla kaydedildi: ${notification.id}`);
                    // console.log("Kaydedilen Bildirim ID:", notificationId);  
                } catch (error) {
                    // console.error(`Bildirim kaydedilirken hata oluştu: ${error}`);
                }
          }
        } else {
            // console.log("Gelecek bildirim bulunamadı.");
        }
        
      }

      }

    } catch (error) {
      // console.error('Error checking notifications on app start:', error);
    }
  };
  

  return (
    <View style={styles.pageContainer}>
      {/* <LoginHeader /> */}
      <View style={styles.container}>
        <Text style={styles.title}>GİRİŞ YAP</Text>

        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="Email"
          onChangeText={(text) => {
            setEmail(text);
            if (text) setErrors((prev) => ({ ...prev, email: '' }));
          }}
          value={email}
          autoCapitalize="none"
          placeholderTextColor={colors.text}
          keyboardType="email-address"
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        <View style={[styles.passwordContainer, errors.password && styles.inputError]}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Şifre"
            onChangeText={(text) => {
              setPassword(text);
              if (text) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            value={password}
            secureTextEntry={!showPassword}
            placeholderTextColor={colors.text}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Icon
              name={showPassword ? 'eye' : 'eye-slash'}
              size={colors.iconHeight}
              color={colors.uygulamaRengi}
            />
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
        
        {loading ? (
          <TouchableOpacity style={styles.button} disabled={true}>
            <ActivityIndicator size="small" color={colors.loadingColor} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Giriş</Text>
          </TouchableOpacity>
        )}

        
        <TouchableOpacity style={styles.registerContainer} onPress={() => navigation.navigate('Sıfırlama')}>
          <Text style={styles.forgotPasswordText}>Şifremi unuttum</Text>
        </TouchableOpacity>
        <View style={styles.registerContainerVersion2}>
          <Text style={styles.registerText}>Hesabınız yok mu?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Kayıt Ol')}>
            <Text style={styles.registerLink}>Kayıt ol</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default Login;
