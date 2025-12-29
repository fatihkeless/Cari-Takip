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
import { styles } from '../styles/RaporlarModelStyles';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { height } = Dimensions.get('window');

const RaporlarModel = ({ visible, onClose, resultHandle }) => {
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


const options = [
  {
    icon: 'currency-try', // 💡 Para ikonu
    text: 'Türk Lirası',
    onPress: () => {
      resultHandle("TRY");
      onClose();
    },
  },
  {
    icon: 'currency-usd', // 💡 Dolar için özel logo
    text: 'Dolar',
    onPress: () => {
      resultHandle("USD");
      onClose();
    },
  },
  {
    icon: 'currency-eur', // 💡 Euro için özel logo
    text: 'Euro',
    onPress: () => {
      resultHandle("EUR");
      onClose();
    },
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
                <View style={styles.textContainer}>
                    <Text style={styles.modalTitle}>
                        Raporu hangi para birimi üzerinden almak istersiniz?
                    </Text>
                    <Text style={styles.modalSubtitle}>
                        Seçilen para birimine göre yalnızca o para birimindeki işlemler dikkate alınacaktır. Farklı para birimleri bir araya getirilmez.
                    </Text>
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
                      style={styles.modalOptionText}>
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
export default RaporlarModel;