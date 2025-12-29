import React, { useState,useEffect } from 'react';
import {Text, TouchableOpacity, View, ActivityIndicator, ScrollView,Dimensions } from 'react-native';
import { colors } from '../styles/colors';
import styles from '../styles/SatinAlStyle';
import * as RNIap from 'react-native-iap';
import { Alert } from 'react-native';
import AlertModal from '../components/AlertModal';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { setUser } from '../context/features/user/userSlice';
import { Platform } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import IapService from '../context/IapService';
   
    

const SatinAl = () => {
    const { height } = Dimensions.get('window');
    const productIds = ['cari_n_20','cari_n_50','cari_n_100','cari_n_500'];
    const navigation = useNavigation(); // Initialize navigation
    const [products, setProducts] = useState([]);

    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [alertTitle, setAlertTitle] = useState('');
    const [loading,setLoading]=useState(true)
    const [error, setError] = useState(null);

    const [purchaseInProgress, setPurchaseInProgress] = useState(false);

    const user = useSelector((state) => state.user);
    const dispatch=useDispatch()
    // console.log(userCredit)
    const CREDITS = {
        'cari_n_20': 20,
        'cari_n_50': 50,
        'cari_n_100': 100,
        'cari_n_500': 500,
    };

  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        setLoading(true);

        await RNIap.initConnection();
        await RNIap.flushFailedPurchasesCachedAsPendingAndroid();

        const items = await RNIap.getProducts({ skus: productIds });

        const order = ['cari_n_20','cari_n_50','cari_n_100','cari_n_500'];
        const sorted = items
          .filter(i => order.includes(i.productId))
          .sort(
            (a, b) => order.indexOf(a.productId) - order.indexOf(b.productId)
          );

        if (mounted) setProducts(sorted);
      } catch (e) {
        console.log('IAP INIT ERROR:', e);
        if (mounted) {
          setError(
            'Paketler şu anda yüklenemiyor. Lütfen daha sonra tekrar deneyin.'
          );
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    init();

    /* ================= GLOBAL LISTENER ================= */
    const onSuccess = async purchase => {
      try {
        if (!purchase.transactionReceipt) return;

        await RNIap.finishTransaction({
          purchase,
          isConsumable: true,
        });

        const creditsToAdd = CREDITS[purchase.productId] || 0;

        const res = await axios.put(
          API_ROUTES.UPDATE_CREDIT.replace('id', user.id),
          { credit: creditsToAdd }
        );

        dispatch(setUser({ credit: res.data.credit }));

        setAlertTitle('Başarılı');
        setAlertMessage(
          'Satın alma tamamlandı ve cari hesap hakkı tanımlandı.'
        );
        setAlertVisible(true);
      } catch (err) {
        console.log('PURCHASE HANDLE ERROR:', err);
      } finally {
        setPurchaseInProgress(false);
      }
    };

    const onError = error => {
      console.log('PURCHASE ERROR:', error);

      let title = 'Hata';
      let message = 'Satın alma işlemi sırasında bir sorun oluştu.';

      if (error.code === 'E_USER_CANCELLED') {
        title = 'İptal Edildi';
        message = 'Satın alma işlemi iptal edildi.';
      } else if (
        error.code === 'E_NETWORK_ERROR' ||
        error.code === 'E_SERVICE_ERROR' ||
        error.code === 'E_SERVICE_UNAVAILABLE'
      ) {
        title = 'Bağlantı Hatası';
        message =
          'Google Play ödeme servisine ulaşılamıyor. İnternet bağlantınızı kontrol edin.';
      }

      setAlertTitle(title);
      setAlertMessage(message);
      setAlertVisible(true);
      setPurchaseInProgress(false);
    };

    IapService.registerCallbacks({ success: onSuccess, error: onError });

    return () => {
      mounted = false;
      IapService.registerCallbacks({ success: null, error: null });
    };
  }, []);

  /* ================= PURCHASE ================= */
  const handlePurchase = async productId => {
    try {
      setPurchaseInProgress(true);
      await RNIap.requestPurchase({ skus: [productId] });
    } catch (err) {
      setAlertTitle('Hata');
      setAlertMessage('Satın alma başlatılamadı.');
      setAlertVisible(true);
      setPurchaseInProgress(false);
    }
  };



  
    return(
                <View style={styles.container}>
                    {loading ? (
                <View style={styles.loaderStyle}>
                    <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
                </View>
                ) : error ? (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>Yakın zamanda ödeme seçenekleri açılacak.</Text>
                        <TouchableOpacity onPress={()=>navigation.goBack()} style={styles.geriButton}>
                                <Text style={styles.geriButtonText}>Geri Dön</Text>
                        </TouchableOpacity>

                    </View>
                ) : (products.length === 0 ? (
                    <View style={styles.errorContainer}>
                        <Text style={styles.errorText}>Yakın zamanda ödeme seçenekleri açılacak.</Text>
                        <TouchableOpacity onPress={()=>navigation.goBack()} style={styles.geriButton}>
                                <Text style={styles.geriButtonText}>Geri Dön</Text>
                         </TouchableOpacity>
                    </View>
                ) : (

                <View style={{ flex: 1 }}>
                   <Text style={styles.title}>CARİ HESAP HAKKI SATIN AL</Text>
                    <Text style={styles.explanation}>
                        İhtiyacınıza göre cari hesap kapasitenizi artırın.
                        Seçtiğiniz paket kapsamında tanımlanan ek cari hesap oluşturma hakları anında aktif edilir.
                    </Text>
                    <View style={styles.hakContainer}>
                        <View style={styles.creditCardContainer}>
                            <MaterialCommunityIcons name="credit-card-outline" size={height*0.04} color="#000" />
                        </View>
                        
                        <View>
                            <Text style={styles.hakTitle}>Mevcut Cari Hesap Hakkı</Text>
                            <Text style={styles.hakText} >{user.credit} cari hesap hakkınız kaldı.</Text>
                        </View>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: height * 0.075 }} style={styles.satinAlContainer}>
                        {products.map((product, index) => (
                            <View key={product.productId || index} style={styles.satinAlCard}>
                                <View style={styles.satinAlCardLeft}>
                                <Text style={styles.satinAlCardBaslik}>
                                    {product.title?.split('(')[0].trim() || 'Ürün Adı'}
                                </Text>
                                <Text style={styles.satinAlCardText}>
                                    {product.localizedPrice || `${product.price} ${product.currency}`}
                                </Text>
                                </View>
                                <TouchableOpacity
                                    style={styles.satinAlCardButton}
                                    onPress={() => handlePurchase(product.productId)}
                                    disabled={purchaseInProgress}
                                >
                                <Text style={styles.satinAlCardButtonText}>Satın Al</Text>
                                </TouchableOpacity>
                            </View>
                        ))}


                    </ScrollView>

                    <AlertModal
                        isVisible={alertVisible}
                        message={alertMessage}
                        title={alertTitle}
                        onClose={() => setAlertVisible(false)}
                    />
                
                
                </View>

            ))}
            

        </View>
    )
}

export default  SatinAl