import React, { useRef, useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableWithoutFeedback,
  PanResponder,
  Animated,
  Dimensions,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { styles } from '../styles/BakiyeModalStyles';
import { colors } from '../styles/colors';
import VektorIcons from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';


const { height } = Dimensions.get('window');

const HareketHakkindaModel = ({ visible, onClose, selectedHareket }) => {
  const translateY = useRef(new Animated.Value(height)).current;
  const navigation = useNavigation();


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

  const getCurrencySymbol = (currency) => {
        switch (currency) {
          case 'EUR':
            return '€';
          case 'USD':
            return '$';
          case 'TRY':
            return '₺';
          default:
            return '';
        }
    };


    const formatDate = (isoString) => {
      if (!isoString) return '';

      const date = new Date(isoString);

      return date.toLocaleString('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    };


    const hatirlaticiOlustur = () =>{
        onClose()
        navigation.navigate('Hatırlatıcı Oluştur', {
            name: selectedHareket?.hareket_no,
            id: selectedHareket?.id
        });
    }

   

  if(!selectedHareket?.id){
    return
  }
  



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
            style={[styles.modalContent, { transform: [{ translateY }] }]}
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
                      <Text style={styles.cariBilgileriText}>{selectedHareket.cari.cari_no}</Text>
                    </View>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Ad Soyad</Text>
                      <Text style={styles.cariBilgileriText}>{selectedHareket.cari.name}</Text>
                    </View>
                    <View style={styles.kolonSon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Firma Adı</Text>
                      <Text style={styles.cariBilgileriText}>{selectedHareket.cari.company_name}</Text>
                    </View>
                  </View>
                </View>


                <View style={styles.cariBilgiContainer}>
                  <Text style={styles.cariBilgiTitle}>Hareket Bilgileri</Text>
                  <View style={styles.kolonContainer}>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Hareket No</Text>
                      <Text style={styles.cariBilgileriText}>{selectedHareket.hareket_no}</Text>
                    </View>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Tutar</Text>
                      <Text style={styles.cariBilgileriText}>{getCurrencySymbol(selectedHareket.para_birimi)}{selectedHareket.tutar}</Text>
                    </View>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Hareket Türü</Text>
                      <Text style={styles.cariBilgileriText}>
                        {selectedHareket.hareket_turu === 'borc'
                            ? 'Borç'
                            : selectedHareket.hareket_turu === 'alacak'
                            ? 'Alacak'
                            : selectedHareket.hareket_turu === 'tahsilat'
                            ? 'Tahsilat'
                            : selectedHareket.hareket_turu === 'odeme'
                            ? 'Ödeme'
                            : ''
                          }
                      </Text>
                    </View>
                    <View style={styles.kolonSon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Tarih</Text>
                      <Text style={styles.cariBilgileriText}>{formatDate(selectedHareket.tarih_saat)}</Text>
                    </View>
                  </View>
                </View>
                <TouchableOpacity onPress={hatirlaticiOlustur} style={styles.hatirlaticiButton}>
                    <Text style={styles.hatirlaticiText}>Hatırlatıcı Oluştur</Text>
                </TouchableOpacity>
              </View>
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default HareketHakkindaModel;