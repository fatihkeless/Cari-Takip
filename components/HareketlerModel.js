import React, { useRef, useEffect,useState } from 'react';
import { Modal, View, Text, TouchableOpacity, TouchableWithoutFeedback, PanResponder, Animated, Dimensions, ActivityIndicator} from 'react-native';
import { styles } from '../styles/HareketDetayModalStyles';
import { colors } from '../styles/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { API_ROUTES } from '../utils/constant';
import axios from 'axios';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';


const HareketDetayModal = ({ visible, onClose, selectedHareket, setSelectedHareket,setHareketler,navigation,hakkindaOnClose, openAlert,setMessage }) => {
    const { height } = Dimensions.get('window');
    const translateY = useRef(new Animated.Value(height)).current;
    const [detayLoading,setDetayLoading] = useState(false)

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
        console.log('Hareketler Model açıldı'); // Debug için
    } else {
        translateY.setValue(height);
    }
    }, [visible]);

    // Eğer selectedHareket yoksa return null, ancak hook'lar burada çalışmaya devam etmeli
    if (!selectedHareket) {
        return null;
    }



    const handleDelete = async () => {
        try {
            setDetayLoading(true)
            const response = await axios.put(
                API_ROUTES.HAREKET_SIL.replace('id', selectedHareket.id)
            );
            setHareketler(prevHareketler => prevHareketler.filter(hareket => hareket.id !== selectedHareket.id));
            
        } catch (error) {
            if (error.response && error.response.status === 400) {
                const data = error.response.data;

                let errMsg = "Bir hata oluştu.";

                if (typeof data === 'string') {
                    errMsg = data;
                } else if (Array.isArray(data) && data.length > 0) {
                    errMsg = typeof data[0] === 'string' ? data[0] : JSON.stringify(data[0]);
                } else if (data.detail) {
                    errMsg = typeof data.detail === 'string' ? data.detail : JSON.stringify(data.detail);
                } else {
                    errMsg = JSON.stringify(data);
                }

                setMessage(errMsg);
                setTimeout(() => {
                    openAlert();
                }, 350);
            } else {
                // setMessage("Beklenmeyen bir hata oluştu.");
            }
        }finally{
            setDetayLoading(false)
            onClose();
            hakkindaOnClose()
            setSelectedHareket(null)
        }
    };
    

    const options = [
        {
            icon: 'pencil-outline',
            text: 'Hareketi İncele ve Düzenle',
            onPress: () => {
                onClose();
                hakkindaOnClose();
                setTimeout(() => {
                    navigation.navigate('Hareket Duzenle', {
                        customer: selectedHareket.id
                    });
                }, 300);
            },
        },
        {
            icon: 'bell-outline',
            text: 'Hareket için Hatırlatıcı Oluştur',
            onPress: () => {
                onClose();
                hakkindaOnClose();
                setTimeout(() => {
                    navigation.navigate('Hatırlatıcı Oluştur', {
                        name: selectedHareket.hareket_no,
                        id: selectedHareket.id
                    });
                }, 300);
            },
        },
        {
            icon: 'file-document-outline',
            text: 'Hareket Raporunu Paylaş (PDF)',
            onPress: () => {
                onClose();
                hakkindaOnClose();
                setTimeout(() => {
                    navigation.navigate('Hareket Paylaş', {
                        id: selectedHareket.id
                    });
                }, 300);
            },
        },
        {
            icon: 'trash-can-outline',
            text: 'Hareketi Sil',
            onPress: () => {
                handleDelete()
            },
            isDelete: true,
        },
    ];

    return (
        <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.modalContainer}>
                    <Animated.View
                        style={[
                            styles.modalContent,
                            {
                                transform: [{ translateY }],
                            },
                        ]}
                        {...panResponder.panHandlers}
                    >
                        {detayLoading  ? (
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
                                        onPress={() => {
                                            option.onPress();
                                        }}
                                    >
                                        <MaterialCommunityIcons
                                            name={option.icon}
                                            size={colors.iconHeight}
                                            color={option.isDelete ? colors.deleteIcon : colors.text}
                                        />
                                        <Text style={[styles.modalOptionText, option.isDelete && styles.deleteOption]}>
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
