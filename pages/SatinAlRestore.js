import React, { useState, useEffect } from 'react';
import { Text, TouchableOpacity, View, ActivityIndicator, ScrollView, Dimensions, NativeModules, Platform } from 'react-native';
import { colors } from '../styles/colors';
import styles from '../styles/SatinAlStyle';
import AlertModal from '../components/AlertModal';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { setUser } from '../context/features/user/userSlice';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { IAPManager } = NativeModules;

const SatinAl = () => {
  const { height } = Dimensions.get('window');
  const productIds = [
    'cari.n.g.100',
    'cari.n.g.250',
    'cari.n.g.500',
    'cari.n.g.1000',
    'cari.n.g.5000'
  ];

  const [products, setProducts] = useState([]);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertTitle, setAlertTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);

        if (Platform.OS !== 'ios') {
          setError('Bu özellik yalnızca iOS cihazlarda çalışmaktadır.');
          return;
        }

        if (!IAPManager) {
          setError('StoreKit modülü bulunamadı. Lütfen native modül yapılandırmasını kontrol edin.');
          return;
        }

        const fetchedProducts = await IAPManager.fetchProducts(productIds);

        // Ürünleri sıralama
        const siralama = ['cari.n.g.100', 'cari.n.g.250', 'cari.n.g.500', 'cari.n.g.1000', 'cari.n.g.5000'];
        const siralanmisUrunler = fetchedProducts
          .filter(item => siralama.includes(item.id))
          .sort((a, b) => siralama.indexOf(a.id) - siralama.indexOf(b.id));

        setProducts(siralanmisUrunler);
      } catch (err) {
        console.log('Ürünleri alırken hata:', err);
        setError('Paketler şu anda yüklenemiyor. Lütfen internet bağlantınızı kontrol edin. Sorun devam ederse daha sonra tekrar deneyin.');
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  const handlePurchase = async (productId, creditValue) => {
    try {
      const result = await IAPManager.purchaseProduct(productId);
      console.log('Purchase success:', result);

      if (result && result.transactionId) {
        // Backend'e kredi güncelleme isteği
        const res = await axios.put(API_ROUTES.UPDATE_CREDIT.replace("id", user.id), { credit: creditValue });
        dispatch(setUser({ credit: res.data.credit }));

        setAlertTitle("Başarılı");
        setAlertMessage("Satın alma tamamlandı ve cari hesap hakkı tanımlandı.");
        setAlertVisible(true);
      }
    } catch (err) {
      console.log('Satın alma hatası:', err);

      let title = "Hata";
      let message = "Satın alma işlemi sırasında bir sorun oluştu.";

      if (err?.message?.includes('cancelled') || err?.message?.includes('canceled')) {
        title = "İptal Edildi";
        message = "Satın alma işlemi kullanıcı tarafından iptal edildi.";
      } else if (err?.message?.includes('network') || err?.message?.includes('connection')) {
        title = "Hizmete Erişilemedi";
        message = "İşlem sırasında bağlantı kurulamadı. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.";
      }

      setAlertTitle(title);
      setAlertMessage(message);
      setAlertVisible(true);
    }
  };

  // Ürün fiyatından kredi miktarını çıkar (örn: "100 Credit" → 100)
  const extractCreditValue = (title) => {
    const match = title?.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.loaderStyle}>
          <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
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
              <MaterialCommunityIcons name="credit-card-outline" size={height * 0.04} color="#000" />
            </View>
            <View>
              <Text style={styles.hakTitle}>Mevcut Cari Hesap Hakkı</Text>
              <Text style={styles.hakText}>{user.credit} cari hesap hakkınız kaldı.</Text>
            </View>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: height * 0.075 }}
            style={styles.satinAlContainer}
          >
            {products.map((product, index) => {
              const creditValue = extractCreditValue(product.title);
              return (
                <View key={product.id || index} style={styles.satinAlCard}>
                  <View style={styles.satinAlCardLeft}>
                    <Text style={styles.satinAlCardBaslik}>
                      {product.title?.split('(')[0].trim() || 'Ürün Adı'}
                    </Text>
                    <Text style={styles.satinAlCardText}>
                      {product.price || 'Fiyat Bilgisi Yok'}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.satinAlCardButton}
                    onPress={() => handlePurchase(product.id, creditValue)}
                  >
                    <Text style={styles.satinAlCardButtonText}>Satın Al</Text>
                  </TouchableOpacity>
                </View>
              );
            })}
          </ScrollView>

          <AlertModal
            isVisible={alertVisible}
            message={alertMessage}
            title={alertTitle}
            onClose={() => setAlertVisible(false)}
          />
        </View>
      )}
    </View>
  );
};

export default SatinAl;