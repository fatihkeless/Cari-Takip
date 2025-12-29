import React, { useRef, useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableWithoutFeedback,
  PanResponder,
  Animated,
  Dimensions,
} from 'react-native';
import { styles } from '../styles/BakiyeModalStyles';

const { height } = Dimensions.get('window');

const CariDetayModel = ({ visible, onClose,customer }) => {
  const translateY = useRef(new Animated.Value(height)).current;




  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => Math.abs(gestureState.dy) > 10,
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
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.modalContainer}>
          <Animated.View
            style={[styles.modalContentMin, { transform: [{ translateY }] }]}
            {...panResponder.panHandlers}
          >
            <View style={styles.closeContainer}>
              <View style={styles.close}></View>
            </View>

              <View style={styles.hakkindaContainer}>

                <View style={styles.cariBilgiContainer}>
                  <Text style={styles.cariBilgiTitle}>Cari Bilgileri</Text>
                  <View style={styles.kolonContainer}>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Cari No</Text>
                      <Text style={styles.cariBilgileriText}>{customer?.cari_no}</Text>
                    </View>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Ad Soyad</Text>
                      <Text style={styles.cariBilgileriText}>{customer?.name}</Text>
                    </View>
                    <View style={styles.kolonSon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Firma Adı</Text>
                      <Text style={styles.cariBilgileriText}>{customer?.company_name}</Text>
                    </View>
                  </View>
                </View>

              </View>

          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default CariDetayModel;
