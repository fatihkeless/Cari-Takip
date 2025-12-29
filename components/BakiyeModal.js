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
  TouchableOpacity
} from 'react-native';
import { styles } from '../styles/BakiyeModalStyles';
import { colors } from '../styles/colors';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';

const { height } = Dimensions.get('window');

const BakiyeModal = ({ visible, onClose, selectedBakiye }) => {
  const translateY = useRef(new Animated.Value(height)).current;
  const [activeTab, setActiveTab] = useState(1);
  const [bakiyeLoading, setBakiyeLoading] = useState(true);
  const [istatistikTry, setIstatistikTry] = useState(null);
  const [istatistikUsd, setIstatistikUsd] = useState(null);
  const [istatistikEur, setIstatistikEur] = useState(null);

  useEffect(() => {
    const istatistikHandle = async () => {
      if (!selectedBakiye?.id) return;
      try {
        setBakiyeLoading(true);
        const response = await axios.get(API_ROUTES.BAKIYELER.replace("id", selectedBakiye?.id));
        setIstatistikTry(response.data.TRY);
        setIstatistikUsd(response.data.USD);
        setIstatistikEur(response.data.EUR);
        setActiveTab(1)
      } catch (error) {
        // console.error("İstatistik verileri alınırken hata oluştu:", error);
      } finally {
        setBakiyeLoading(false);
      }
    };
    istatistikHandle();
  }, [selectedBakiye?.id]);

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

  const getSelectedStats = () => {
    switch (activeTab) {
      case 1:
        return { data: istatistikTry, currency: 'TRY' };
      case 2:
        return { data: istatistikUsd, currency: 'USD' };
      case 3:
        return { data: istatistikEur, currency: 'EUR' };
      default:
        return { data: null, currency: '' };
    }
  };

  const { data: selectedStats, currency } = getSelectedStats();


  if(!selectedBakiye?.id){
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

            {bakiyeLoading ? (
              <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color={colors.uygulamaRengi} />
              </View>
            ) : (
              <View style={styles.hakkindaContainer}>
     
                <View style={styles.cariBilgiContainer}>
                  <Text style={styles.cariBilgiTitle}>Cari Bilgileri</Text>
                  <View style={styles.kolonContainer}>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Cari No</Text>
                      <Text style={styles.cariBilgileriText}>{selectedBakiye?.cari_no}</Text>
                    </View>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Ad Soyad</Text>
                      <Text style={styles.cariBilgileriText}>{selectedBakiye?.name}</Text>
                    </View>
                    <View style={styles.kolonSon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Firma Adı</Text>
                      <Text style={styles.cariBilgileriText}>{selectedBakiye?.company_name}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.bakiyelerContainer}>
                  <Text style={styles.bakiyelerTitle}>Bakiyeler</Text>
                  <View style={styles.tabContainer}>
                    {[1, 2, 3].map((tab) => (
                      <TouchableOpacity key={tab} onPress={() => setActiveTab(tab)} style={[styles.tab, activeTab === tab && { backgroundColor: colors.uygulamaRengi }]}>
                        <Text style={[styles.tabText, activeTab === tab && { color: '#fff' }]}>
                          {tab === 1 ? 'Türk Lirası' : tab === 2 ? 'Dolar' : 'Euro'}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>

                  <View style={styles.kolonContainer}>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Bakiye</Text>
                      <Text style={styles.BakiyeOzelText}>
                        {`${getCurrencySymbol(currency)}${selectedStats?.bakiye} ${selectedStats?.bakiye_tur || ''}`}
                      </Text>
                    </View>
                    <View style={styles.kolon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Bekleyen Alacak</Text>
                      <Text style={styles.cariBilgileriText}>
                        {`${getCurrencySymbol(currency)}${selectedStats?.bekleyen_alacak}`}
                      </Text>
                    </View>
                    <View style={styles.kolonSon}>
                      <Text style={styles.cariBilgileriTextBaslik}>Bekleyen Borç</Text>
                      <Text style={styles.cariBilgileriText}>
                        {`${getCurrencySymbol(currency)}${selectedStats?.bekleyen_borc}`}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            )}
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default BakiyeModal;
