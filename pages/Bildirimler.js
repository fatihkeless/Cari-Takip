import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity,Dimensions } from 'react-native';
import styles from '../styles/BildirimlerStyles';
import { API_ROUTES } from '../utils/constant';
import axios from 'axios';
import { colors } from '../styles/colors';
import NoNotifications from '../components/NoNotifications';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import AlertModal from '../components/AlertModal';
import AsyncStorage from '@react-native-async-storage/async-storage';

function Bildirimler() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1); // Current page
  const [hasMore, setHasMore] = useState(true); // Flag to check if more data is available

  const userMail = useSelector((state) => state.user.email);
  const [notificationsLoading, setNotificationsLoading] = useState(true)

  const { height } = Dimensions.get('window');



  useEffect(() => {
    const hanlePastNotifications = async () => {
      setNotificationsLoading(true); // Yükleme başladı
      // console.log("pastnotificationscheckk")

      try {
        const notificationsString = await AsyncStorage.getItem('notifications');
        // console.log("notificationsString:",notificationsString)

        if (notificationsString) {
          const notificationsList = JSON.parse(notificationsString);
          const currentTime = new Date().getTime();
          // console.log("currentTime:",currentTime)

          const pastNotifications = notificationsList.filter(notification => {
            const notificationTime = new Date(notification.tarih + ' ' + notification.saat).getTime();
            // console.log("notificationTime:",notificationTime)
            const timeBuffer = 3000; // 1 saniye tolerans
            return (notificationTime - timeBuffer <= currentTime) && (notification.email.toLowerCase() === userMail.toLowerCase());
          });

          // console.log("pastNotifications:",pastNotifications)

          if (pastNotifications.length > 0) {
            try {
              await axios.post(API_ROUTES.NOTIFICATIONS_CREATE, { bildirim_list: pastNotifications });
              // console.log("kaydı attı:",pastNotifications)

              const updatedNotificationsList = notificationsList.filter(notification =>
                !pastNotifications.some(pastNotification => pastNotification.id === notification.id)
              );
              await AsyncStorage.setItem('notifications', JSON.stringify(updatedNotificationsList));

            } catch (error) {
              // console.error('API\'ye gönderirken hata oluştu:', error);
            }
            
          }
        }
      } catch (err) {
        // console.error("Bildirimler alınırken hata:", err);
      }

      setNotificationsLoading(false); // Yükleme tamamlandı
    };

    hanlePastNotifications();
  }, []);



  useEffect(() => {
    if (!notificationsLoading){
      fetchNotifications();
    }
    
  }, [page,notificationsLoading]); 
  
  const fetchNotifications = async () => {
    if (!hasMore) return; // Exit if there's no more data to fetch

    setLoading(true); // Start loading
    if(error){
      setError(false);
    }
    try {
      const response = await axios.get(`${API_ROUTES.NOTIFICATIONS_USER_LIST}?page=${page}`);
      const newNotifications = response.data.results;

      // Update state with new notifications
      setNotifications(prevNotifications => [...prevNotifications, ...newNotifications]);
      setHasMore(response.data.next !== null);
      
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false); // Stop loading
    }
  };

  const handleEndReached = () => {
    // Handle end reached event only if loading is false and there are more notifications
    if (!loading && hasMore && notifications.length > 0) {
      setPage(prevPage => prevPage + 1); // Load the next page
    }
  };



  const renderNotification = ({ item }) => {
    // notificationMessage'ı parçalıyoruz
    const explanations = item.explanations
  
    // Saat ve tarihi formatlıyoruz
    const formattedTime = item.saat.split(':').slice(0, 2).join(':');
    const formattedDate = item.tarih.split('-').reverse().join('.');

  
    return (
      <View key={item.id} style={styles.notificationCard}>
        <View style={styles.notificationContent}>
          <Text style={styles.description}>{item.hareket_no} için Hatırlatma</Text>
          <Text style={styles.descriptionSecond}>{explanations}</Text>
          <Text style={styles.date}>{formattedDate} - {formattedTime}</Text> 
        </View>
      </View>
    );
  };

  const renderLoader = () => {
    return (
      loading ?
        <View style={styles.loaderStyle}>
          <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
        </View> : null
    );
  };



  return (
    <View style={styles.pageContainer}>
      <View style={styles.container}>
        {notifications.length>0 && 
        <Text style={styles.title}>BİLDİRİMLER</Text>
        }
      <FlatList
        data={notifications}
        renderItem={renderNotification}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ paddingBottom: height * 0.075 }}
        showsVerticalScrollIndicator={false}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.2}
        ListEmptyComponent={!loading && !error ? <NoNotifications /> : null}
        ListFooterComponent={renderLoader}
      />

      </View>

    </View>
  );
}

export default Bildirimler;
