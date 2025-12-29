import React, { useRef, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  PanResponder,
  Animated,
  Dimensions
} from 'react-native';
import { styles } from '../styles/CariDetayModalStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';
import { API_ROUTES } from '../utils/constant';
import axios from 'axios';
import Icon from 'react-native-vector-icons/FontAwesome';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';



const { height } = Dimensions.get('window');

const CariDetayModal = ({ visible, onClose, customer, navigation,setCariler }) => {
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




  const handleDelete = async() =>{
    try {
        const response = await axios.put(API_ROUTES.CARI_DELETE.replace('id',customer));
        setCariler(prevCariler => prevCariler.filter(cari => cari.id !== customer));
    } catch (error) {
        // Handle errors
    } finally {
      onClose();
    }

  }

const options = [
  {
    icon: 'pencil-outline',
    text: 'Cari Bilgilerini İncele ve Düzenle',
    onPress: () => {
      navigation.navigate('Cari Duzenle', { customer });
      onClose();
    },
  },
  {
    icon: 'clipboard-list-outline',
    text: 'Cari Hareketler',
    onPress: () => {
      navigation.navigate('Cari Hareketler', { customer });
    },
  },
  {
    icon: 'file-document-outline',
    text: 'Cari Raporunu Paylaş (PDF)',
    onPress: () => {
      navigation.navigate('Cari Paylaş', { customer });
      onClose();
    },
  },
  {
    icon: 'trash-can-outline',
    text: 'Cariyi Sil',
    onPress: () => handleDelete(),
    isDelete: true,
  },
];


  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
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
              <>
                <View style={styles.closeContainer}>
                  <View style={styles.close}></View>
                </View>
                {options.map((option, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.modalOption}
                    onPress={() => {
                      option.onPress();
                      onClose();
                    }}
                  >
                    <MaterialCommunityIcons
                      name={option.icon}
                      size={colors.iconHeight}
                      color={option.isDelete ? colors.deleteIcon : colors.text}
                    />
                    <Text
                      style={[
                        styles.modalOptionText,
                        option.isDelete && styles.deleteOption,
                      ]}
                    >
                      {option.text}
                    </Text>
                  </TouchableOpacity>
                ))}

              </>
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
  
}
export default CariDetayModal;