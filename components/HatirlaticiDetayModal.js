import React, { useState, useEffect,useRef } from 'react';
import { Modal, View, Text, TouchableOpacity, TouchableWithoutFeedback, ActivityIndicator,Dimensions, Animated,PanResponder} from 'react-native';
import { styles } from '../styles/HareketDetayModalStyles';
import { colors } from '../styles/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from 'axios';
import notifee from '@notifee/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_ROUTES } from '../utils/constant';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { height } = Dimensions.get('window');


const HareketDetayModal = ({ visible, onClose, selectedReminder, setSelectedReminder, setReminders }) => {

    const [loading, setLoading] = useState(false);
    const [loadingPause, setLoadingPause] = useState(false);
    
    const handleDeleteReminder = async (id) => {
        try {
            setLoading(true);
            await axios.patch(`${API_ROUTES.REMINDERS}${id}/`, { is_removed: true });
            setReminders(prevReminders => prevReminders.filter(reminder => reminder.id !== id));
            const notifications = await notifee.getTriggerNotifications();
            for (let notification of notifications) {
                if (notification.notification.data.hatirlatici_id === id) {
                    await notifee.cancelTriggerNotification(notification.notification.id);
                    await removeNotificationFromStorage(notification.notification.data.notificationId);
                }
            }
        } catch (error) {
            console.error("Error deleting reminder:", error);
        } finally {
            onClose();
            setSelectedReminder(null);
            setLoading(false);
        }
    };

    const handlePauseReminder = async (id) => {
        try {
            setLoadingPause(true);
            const now = new Date();
            const localDate = now.getFullYear() + '-' +
                  String(now.getMonth() + 1).padStart(2, '0') + '-' +
                  String(now.getDate()).padStart(2, '0');
            await axios.put(API_ROUTES.REMINDER_STOPED.replace('data', id), {
                bitis_tarihi: localDate
            });
            setReminders(prevReminders =>
                prevReminders.map(reminder =>
                    reminder.id === id ? { ...reminder, is_stopped: true } : reminder
                )
            );
            const notifications = await notifee.getTriggerNotifications();
            for (let notification of notifications) {
                if (notification.notification.data.hatirlatici_id === id) {
                    await notifee.cancelTriggerNotification(notification.notification.id);
                    await removeNotificationFromStorage(notification.notification.data.notificationId);
                }
            }
        } catch (error) {
            console.error("Error pausing reminder:", error);
        } finally {
            onClose();
            setSelectedReminder(null);
            setLoadingPause(false);
        }
    };

    const removeNotificationFromStorage = async (notificationId) => {
        try {
            const existingNotificationsString = await AsyncStorage.getItem('notifications');
            if (!existingNotificationsString) return;
    
            let notificationsList = JSON.parse(existingNotificationsString);
            notificationsList = notificationsList.filter(notification => notification.id !== notificationId);
    
            await AsyncStorage.setItem('notifications', JSON.stringify(notificationsList));
        } catch (error) {
            console.error('Error removing notification from storage:', error);
        }
    };

    const isCompleted = () => {
        const today = new Date();
        const endDate = new Date(selectedReminder?.bitis_tarihi);
        endDate.setHours(today.getHours(), today.getMinutes(), today.getSeconds(), today.getMilliseconds());

        if (endDate < today) return true;

        if (endDate.toDateString() === today.toDateString()) {
            const latestTime = selectedReminder?.hatirlatici_saat.reduce((latest, { saat }) => {
                const [hour, minute, second] = saat.split(":");
                const reminderTime = new Date();
                reminderTime.setHours(hour, minute, second);
                return reminderTime > latest ? reminderTime : latest;
            }, new Date(0));

            return latestTime < today;
        }
        return false;
    };

    const statusOption = selectedReminder?.is_stopped
        ? { icon: 'pause-circle-outline', text: 'Durduruldu', color: colors.uygulamaRengi }
        : isCompleted()
        ? { icon: 'checkbox-marked-circle-outline', text: 'Tamamlandı', color: colors.uygulamaRengi }
        : null;

    const options = [
        statusOption,
        {
            icon: 'trash-can-outline',
            text: 'Hatırlatıcıyı Sil',
            onPress: () => handleDeleteReminder(selectedReminder?.id),
            color: colors.deleteIcon
        },
        !selectedReminder?.is_stopped && !isCompleted() && {
            icon: 'pause',
            text: 'Hatırlatıcıyı Durdur',
            onPress: () => handlePauseReminder(selectedReminder?.id)
        },

    ].filter(Boolean);



    const translateY = useRef(new Animated.Value(height)).current;
    
    const panResponder = useRef(
    PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dy) > 10;
        },
        onPanResponderMove: (_, gestureState) => {
        if (gestureState.dy > 0) {
            translateY.setValue(gestureState.dy);
        }
        },
        onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dy > height * 0.1) {
            Animated.timing(translateY, {
            toValue: height,
            duration: 300,
            useNativeDriver: true,
            }).start(() => onClose());
        } else {
            // Replace spring with timing to prevent overshoot
            Animated.timing(translateY, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
            }).start();
        }
        },
    })
    ).current;

    useEffect(() => {
    if (visible) {
        Animated.timing(translateY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
        }).start();
    } else {
        translateY.setValue(height);
    }
    }, [visible]);

    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.modalContainer}>
                    <Animated.View
                                style={[
                                  styles.modalContent,
                                  {
                                    transform: [{ translateY }], // Modalın kaydırma animasyonunu uygula
                                  },
                                ]}
                                {...panResponder.panHandlers}
                              >

                            {loading || loadingPause ? (
                                <View style={styles.loaderContainer}>
                                    <ActivityIndicator size="large" color={colors.uygulamaRengi} />
                                </View>
                            ) : (
                                <View>
                                    <View style={styles.closeContainer}>
                                        <View style={styles.close}></View>
                                    </View>
                                        {options.map((option, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            style={styles.modalOption}
                                            onPress={option.onPress}
                                            disabled={option.text === 'Durduruldu' || option.text === 'Tamamlandı'}
                                        >
                                            <MaterialCommunityIcons name={option.icon} size={colors.iconHeight} color={option.color || colors.text} />
                                            <Text
                                                style={[
                                                    styles.modalOptionText,
                                                    option.color && { color: option.color },
                                                    option.text === 'Tamamlandı' && { fontWeight: 'bold' }
                                                ]}
                                                >
                                                {option.text}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            )}

                    </Animated.View>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

export default HareketDetayModal;
