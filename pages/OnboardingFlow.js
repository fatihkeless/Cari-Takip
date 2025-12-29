import React, { useState, useRef,useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Animated,
  Easing,
  ActivityIndicator,
  Alert
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import InAppReview from 'react-native-in-app-review';
import StarRating from 'react-native-star-rating-widget';
import { colors } from '../styles/colors';
import { styles } from '../styles/OnboardingModalStyles';
import IconFearher from 'react-native-vector-icons/Feather';
import { useNavigation } from '@react-navigation/native';
import * as RNIap from 'react-native-iap';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { setUser } from '../context/features/user/userSlice';
import AlertModal from '../components/AlertModal';
import { SafeAreaView } from 'react-native-safe-area-context';
import IapService from "../context/IapService";
import LottieView from 'lottie-react-native';
import BaslaModal from '../components/BaslaModal';
import Ionicons from "react-native-vector-icons/Ionicons";


const {height } = Dimensions.get('window');


// Onboarding veri yapısı
const onboardingData = {
  advantages: [
    {
      title: "Kolay Cari Takip",
      subtitle: "Borç, alacak, tahsilat ve ödeme işlemlerinizi kolayca yönetin.",
      features: [
        { text: "Hızlı cari hesap oluşturma", icon: "user-plus" },
        { text: "Çoklu para birimi desteği", icon: "dollar-sign" },
        { text: "Tüm cari hareketler tek ekranda", icon: "list" }
      ],
      icon: "users"
    },
    {
      title: "Finansal Analiz ve Raporlama", 
      subtitle: "Genel raporlar ve dönemsel grafiklerle cari hareketlerinizi detaylı şekilde analiz edin.",
      features: [
        { text: "Tahsilat ve ödeme raporları", icon: "pie-chart" },
        { text: "Dönemsel grafik analizler", icon: "bar-chart-2" },
        { text: "Genel finansal durum takibi", icon: "trending-up" }
      ],
      icon: "bar-chart"
    },
    {
      title: "Ekstre Paylaşımı ve Bildirim Sistemi",
      subtitle: "Cari ekstre paylaşımı ve hareketlere özel hatırlatıcılarla süreçleri kolay takip edin.",
      features: [
        { text: "PDF formatında ekstre oluşturma", icon: "file-text" },
        { text: "E-posta ile kolay paylaşım", icon: "mail" },
        { text: "Hatırlatıcı bildirim sistemi", icon: "bell" }
      ],
      icon: "file-text"
    },
    {
      title: "Veri Güvenliği ve Erişilebilirlik",
      subtitle: "Verileriniz asla kaybolmaz, hesabınıza farklı cihazlardan dilediğiniz zaman güvenle erişebilirsiniz.",
      features: [
        { text: "Veri kaybına karşı güvenli veritabanı", icon: "database" },
        { text: "Çoklu cihaz desteği", icon: "log-in" },
        { text: "Senkrone oturumlar", icon: "refresh-ccw" }
      ],
      icon: "lock"
    }
  ],
};


const OnboardingFlow = () => {
  const navigation = useNavigation();
  const [currentStep, setCurrentStep] = useState(0);
  const [rating, setRating] = useState(0);

  const productIds = ['cari_n_20','cari_i_50','cari_n_100'];
  const [purchaseInProgress, setPurchaseInProgress] = useState(false);
  const [baslaVisible, setBaslaVisible] = useState(false);

  const CREDITS = {
      'cari_n_20': 20,
      'cari_i_50': 50,
      'cari_n_100': 100
  };


  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertTitle, setAlertTitle] = useState('');


  // Animasyon referansları
  const giftScale = useRef(new Animated.Value(0)).current;
  const giftRotation = useRef(new Animated.Value(0)).current;


 
  // Adım kontrolü
  const isAdvantageStep = currentStep >= 0 && currentStep <= 3;
  const isGiftInfoStep = currentStep === 7;
  const isGiftAnimationStep = currentStep === 8;
  const isEvaluationStep = currentStep === 9;
  const isPaywallStep = currentStep === 10;


  const user = useSelector((state) => state.user);
  const dispatch=useDispatch()




  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        setLoading(true);

        const items = await RNIap.getProducts({ skus: productIds });

        if (!mounted) return;

        const order = ['cari_n_20','cari_i_50','cari_n_100'];
        const sorted = items
          .filter(i => order.includes(i.productId))
          .sort(
            (a, b) => order.indexOf(a.productId) - order.indexOf(b.productId)
          );

        setProducts(sorted);
      } catch (e) {
        if (mounted)
          setError('Paketler şu anda yüklenemiyor. Lütfen daha sonra tekrar deneyin.');
      } finally {
        if (mounted) setLoading(false);
      }
    };

    init();

    // 🔥 Global listenerlar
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

        setBaslaVisible(true); // UI güncelle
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
      setPurchaseInProgress(true); // butonları disable et
      await RNIap.requestPurchase({ skus: [productId] });
    } catch (err) {
      setAlertTitle('Hata');
      setAlertMessage('Satın alma başlatılamadı.');
      setAlertVisible(true);
      setPurchaseInProgress(false); // hata durumunda da aktif et
    }
  };



  const parsePrice = (price) =>
    Number(price.replace(/[^\d,]/g, "").replace(",", "."));

  const calculateOldPrice = (localizedPrice) => {
    const current = parsePrice(localizedPrice);
    if (!current) return null;
    return (current / 0.75).toFixed(2);
  };

  const getCurrency = (price) =>
    price.replace(/[\d\s,.-]/g, "");





  // Avantaj sayfası navigasyonu
  const handleAdvantageNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(7);
      startGiftAnimation();
    }
  };



  // Hediye animasyonu başlat
  const startGiftAnimation = () => {
    
    // Ölçek animasyonu
    Animated.sequence([
      Animated.timing(giftScale, {
        toValue: 1.2,
        duration: 600,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(giftScale, {
        toValue: 1,
        duration: 400,
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();

    // Döndürme animasyonu
    Animated.loop(
      Animated.timing(giftRotation, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  };

  // Değerlendirme işle
  const handleEvaluationSubmit = () => {
    if (rating >= 4) {
      if (InAppReview.isAvailable()) {
        // console.log("InAppReview Available:", InAppReview.isAvailable());
        InAppReview.RequestInAppReview()
          .then(() => {
            setCurrentStep(10); // Paywall sayfasına geç
          })
          .catch((err) => {
            // console.log('InAppReview failed:', err);
            setCurrentStep(10); // Hata olsa da geç
          });
      } else {
        Alert.alert("Teşekkürler!", "Yorumunuzu paylaşmak için mağazayı ziyaret edebilirsiniz.");
        setCurrentStep(10);
      }
    } else {
      // Düşük puan için sadece geç
      setCurrentStep(10);
    }
  };

  // Değerlendirmeden çık
  const handleEvaluationSkip = () => {
    setCurrentStep(10); // Paywall sayfasına geç
  };


 

  // Avantaj sayfası render
  const renderAdvantagesStep = () => {
    const advantage = onboardingData.advantages[currentStep];
    
    return (
      
      <View style={styles.stepContainer}>
      <SafeAreaView style={styles.safeAreaContainer}>
     
        <View style={styles.header}>
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>{currentStep + 1} / 4</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${((currentStep + 1) / 4) * 100}%` }]} />
            </View>
          </View>

          <Text style={styles.stepTitle}>{advantage.title}</Text>
          <Text style={styles.stepSubtitle}>{advantage.subtitle}</Text>
        </View>

        <View style={styles.featuresContainer}>
          {advantage.features.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <View style={styles.featureIconContainer}>
                <IconFearher name={feature.icon} size={height*0.035} color="#000" />
              </View>
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>


        <TouchableOpacity style={styles.nextButton} onPress={handleAdvantageNext}>
          <Text style={styles.nextButtonText}>
            {currentStep < 3 ? 'Devam Et' : 'Başlayalım'}
          </Text>
        </TouchableOpacity>
       </SafeAreaView>
      </View>
    );
  };

 
  // Hediye bilgi sayfası
  const renderGiftInfoStep = () => {
    const spin = giftRotation.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg']
    });

    return (
      <View style={styles.stepContainer}>
          <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.giftAnimationContainer}>
          <Animated.View 
            style={[
              styles.giftAnimationBox,
              {
                transform: [
                  { scale: giftScale },
                  { rotate: spin }
                ]
              }
            ]}
          >
            <Icon name="gift" size={100} color={colors.white} />
          </Animated.View>
        <Text style={styles.giftInfoTitle}>🎁  Sürprizle Başlıyoruz!</Text>
          <Text style={styles.giftInfoSubtitle}>Sizi bekletmeden, ilk adımda yüzünüzü gülümsetecek bir hediyeyle karşınızdayız.
            Paketiniz hazırlanırken bu sürprizin keyfini çıkarın!</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.nextButton} 
        onPress={() => setCurrentStep(8)}
      >
        <Text style={styles.nextButtonText}>Hediyemi Göster</Text>
      </TouchableOpacity>
      </SafeAreaView>
    </View>
    );
  };

  // Değerlendirme sayfası
  const renderEvaluationStep = () => (
    <View style={styles.stepContainer}>
       <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.header}>
        <Text style={styles.stepTitle}>Bize yardımcı olur musunuz?</Text>
        <Text style={styles.stepSubtitle}>
          Deneyiminizi paylaşmanız bizim için çok değerli! Kısa bir değerlendirme yaparak uygulamamızın daha görünür olmasına katkıda bulunabilirsiniz.
        </Text>
      </View>


      <View style={styles.ratingContainer}>
        <StarRating
          rating={rating}
          onChange={setRating}
          starSize={40}
          color={colors.uygulamaRengi}
          emptyColor={colors.textLight}
          enableHalfStar={false}
        />
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity 
          style={[styles.button, styles.buttonSecondary]}
          onPress={handleEvaluationSkip}
        >
          <Text style={styles.buttonSecondaryText}>Daha Sonra</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.buttonPrimary]}
          onPress={handleEvaluationSubmit}
        >
          <Text style={styles.buttonPrimaryText}>Gönder</Text>
        </TouchableOpacity>
      </View>
      </SafeAreaView>
    </View>
  );

  // Hediye animasyon sayfası
  const renderGiftAnimationStep = () => {
    const spin = giftRotation.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '360deg']
    });

    return (
      <View style={styles.stepContainer}>
        <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.giftAnimationContainer}>
             <LottieView
              source={require('../assets/animations/gift2.json')} 
              autoPlay 
              loop 
              style={{ width: 250, height: 250 }}
            />
          
          <Text style={styles.giftAnimationTitle}>🎉 Tebrikler! 🎉</Text>
          
          <Text style={styles.giftAnimationSubtitle}>
            5 Cari Hesap Hediyesi Tanımlandı!
          </Text>
          
          <Text style={styles.giftAnimationDescription}>
            Artık 5 cari hesaba kadar ücretsiz kullanabilirsiniz. 
            İhtiyacınız olduğunda paketinizi yükseltebilirsiniz.
          </Text>
        </View>
          
        <TouchableOpacity 
          style={styles.nextButton}
          onPress={() => setCurrentStep(9)}
        >
          <Text style={styles.nextButtonText}>Devam Et</Text>
        </TouchableOpacity>
      </SafeAreaView>
      </View>
    );
  };

  // Paywall sayfası
const renderPaywallStep = () => {
  const noPackages = (!products || products.length === 0);

  // --- 1) ERROR VARSA ---
  if (error) {
    return (
      <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity
            style={styles.geriButton}
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: "Ana Sayfa" }],
              })
            }
          >
            <Text style={styles.geriButtonText}>Ana sayfa</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // --- 2) ERROR YOKSA & PAKET YOKSA ---
  if (noPackages) {
    return (
      <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            Yakında ödeme seçenekleri açılacak.
          </Text>

          <TouchableOpacity
            style={styles.geriButton}
            onPress={() =>
              navigation.reset({
                index: 0,
                routes: [{ name: "Ana Sayfa" }],
              })
            }
          >
            <Text style={styles.geriButtonText}>Ana sayfa</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // --- 3) ERROR YOK, PAKET VAR → NORMAL EKRAN ---
  return (
    <View style={styles.paywallContainer}>
      <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.paywallHaederContainer}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.reset({
                index: 0,
                routes: [{ name: "Ana Sayfa" }],
              })
            }
          >
          <Ionicons
            name="close"
            size={26}
            color='#ffff'
          />
          </TouchableOpacity>
          <View>
            <Text style={styles.paywallTitle}>
              Daha Fazla{'\n'}
              Cari Hesap Eklemek İçin{'\n'}
              Paket Seçin
            </Text>

            <Text style={styles.paywallSubtitle}>Ücretsiz kullanım sınırına ulaştığınızda durmayın, işinizi büyütmeye devam edin.</Text>
          </View>
        </View>

        <ScrollView
          style={styles.paywallScrollView}
          contentContainerStyle={styles.paywallScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.paywallOrderPackage}>
            {products.map((paket, index) => {
              const isDiscounted = paket.productId === "cari_i_50";
              const oldPrice = isDiscounted
                ? calculateOldPrice(paket.localizedPrice)
                : null;
              const currency = getCurrency(paket.localizedPrice);

              return (
                <View
                  key={paket.productId || index}
                  style={styles.packageCard}
                >
                  {isDiscounted && (
                    <View style={styles.paywallBadgeCenter}>
                      <Text style={styles.paywallBadgeText}>%25 İndirim</Text>
                    </View>
                  )}

                  <View style={styles.packageHeaderContainer}>
                    <View style={styles.packageHeader}>
                      <View style={styles.packageInfoHeader}>
                        <Text style={styles.packageName}>
                          {paket.title?.split("(")[0].trim()}
                        </Text>
                        <Text style={styles.packageDescription}>
                          {paket.description}
                        </Text>
                      </View>

                      <View style={styles.packagePriceHeader}>
                        {oldPrice && (
                          <Text style={styles.originalPrice}>
                            {currency}
                            {oldPrice}
                          </Text>
                        )}
                        <Text style={styles.currentPrice}>
                          {paket.localizedPrice || `${paket.price} `}
                        </Text>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.paywallButton}
                      onPress={() => handlePurchase(paket.productId)}
                      disabled={purchaseInProgress}
                    >
                      <Text style={styles.paywallButtonText}>Satın Al</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        </ScrollView>

        <AlertModal
          isVisible={alertVisible}
          message={alertMessage}
          title={alertTitle}
          onClose={() => setAlertVisible(false)}
        />

        <BaslaModal
          isVisible={baslaVisible}
          onClose={() => setBaslaVisible(false)}
        />
      </SafeAreaView>
    </View>
  );
};


  // Ana render fonksiyonu
  const renderCurrentStep = () => {
    if (isAdvantageStep) return renderAdvantagesStep();
    if (isGiftInfoStep) return renderGiftInfoStep();
    if (isEvaluationStep) return renderEvaluationStep();
    if (isGiftAnimationStep) return renderGiftAnimationStep();
    if (isPaywallStep) return renderPaywallStep();
  };



  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color={colors.uygulamaRengi}
        />
      </View>
    );
  }



  return (
    <View style={styles.container}>
        {renderCurrentStep()}
    </View>
  );
};

export default OnboardingFlow;