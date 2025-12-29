import React, { useState, useRef,useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Dimensions,
  BackHandler,
  Animated,
  Easing,
  ActivityIndicator,
  Alert,
  NativeModules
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
import { showMessage } from '../context/features/message/messageSlice';
import { Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';

const { width, height } = Dimensions.get('window');

import LottieView from 'lottie-react-native';

const { IAPManager } = NativeModules;
   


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
  businessQuestions: [
    {
      id: 'accountCount',
      question: 'Kaç adet cari hesabınız var?',
      type: 'multiple',
      options: [
        { label: '0-100 cari', value: '1-100', recommended: 'starter' },
        { label: '101-250 cari', value: '101-250', recommended: 'professional' },
        { label: '251-500 cari', value: '251-500', recommended: 'business' },
        { label: '501-1000 cari', value: '501-1000', recommended: 'enterprise' },
        { label: '1001-5000 cari', value: '1001-5000', recommended: 'top' }
      ]
    },
    {
      id: 'businessSize',
      question: 'İşletmenizin büyüklüğü nedir?',
      type: 'multiple',
      options: [
        { label: 'Bireysel/Serbest Meslek', value: 'individual', recommended: 'starter' },
        { label: 'Küçük İşletme (1-10 kişi)', value: 'small', recommended: 'professional' },
        { label: 'Orta İşletme (11-50 kişi)', value: 'medium', recommended: 'business' },
        { label: 'Büyük İşletme (50+ kişi)', value: 'large', recommended: 'enterprise' }
      ]
    },
    {
      id: 'monthlyTransactions',
      question: 'Aylık ortalama işlem sayınız nedir?',
      type: 'multiple',
      options: [
        { label: '1-50 işlem', value: '1-50', recommended: 'starter' },
        { label: '51-200 işlem', value: '51-200', recommended: 'professional' },
        { label: '201-1000 işlem', value: '201-1000', recommended: 'business' },
        { label: '1000+ işlem', value: '1000+', recommended: 'enterprise' }
      ]
    }
  ]
};


const OnboardingFlow = () => {
  const navigation = useNavigation();
  const [currentStep, setCurrentStep] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [businessAnswers, setBusinessAnswers] = useState({});
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [userComment, setUserComment] = useState('');
  const [showGiftAnimation, setShowGiftAnimation] = useState(false);
  const [recommendedPackage, setRecommendedPackage] = useState('starter');
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false); // 👈 eksik olan kısım buydu

const [purchaseLoading, setPurchaseLoading] = useState(false);

  // paketler
  const paketlerIds = [
    'cari.n.p.g.100',
    'cari.n.p.g.250',
    'cari.n.p.g.500',
    'cari.n.p.g.1000',
    'cari.n.p.g.5000'
  ];
  const indirimliPaketlerIds = [
    'cari.n.p.i.100',
    'cari.n.p.i.250',
    'cari.n.p.i.500',
    'cari.n.p.i.1000',
    'cari.n.p.i.5000'
  ];



  const [error, setError] = useState(null);

  const [paketler,setPaketler] = useState([])
  const [indirimliPaketler,setIndirimliPaketler] = useState([])
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertTitle, setAlertTitle] = useState('');


  // Animasyon referansları
  const giftScale = useRef(new Animated.Value(0)).current;
  const giftRotation = useRef(new Animated.Value(0)).current;


 
  // Adım kontrolü
  const isAdvantageStep = currentStep >= 0 && currentStep <= 3;
  const isQuestionStep = currentStep >= 4 && currentStep <= 6;
  const isGiftInfoStep = currentStep === 7;
  const isGiftAnimationStep = currentStep === 8;
  const isEvaluationStep = currentStep === 9;
  const isPaywallStep = currentStep === 10;


  const [selectedPackage, setSelectedPackage] = useState(null);
  const user = useSelector((state) => state.user);
  const dispatch=useDispatch()

   const handlePackageSelect = (packageId, price) => {
  setSelectedPackage({ packageId, price });
};

  // paketler
  useEffect(() => {
  const init = async () => {
    try {
      setLoading(true);

      if (!IAPManager) {
        setError('StoreKit modülü bulunamadı.');
        return;
      }

      const allProductIds = [...paketlerIds, ...indirimliPaketlerIds];
   //   console.log('📦 Yüklenecek ürünler:', allProductIds);

      const fetchedProducts = await IAPManager.fetchProducts(allProductIds);
    //  console.log('✅ Yüklenen ürünler:', fetchedProducts);

      if (!Array.isArray(fetchedProducts) || fetchedProducts.length === 0) {
        setError('Paketler yüklenemiyor.');
        return;
      }

      // Sıralı şekilde paketleri ayır (id'ye göre)
      const siraliPaketler = paketlerIds
        .map(id => fetchedProducts.find(item => item.id === id))
        .filter(Boolean);

      const siraliIndirimliPaketler = indirimliPaketlerIds
        .map(id => fetchedProducts.find(item => item.id === id))
        .filter(Boolean);

      console.log('Normal paketler:', siraliPaketler.map(p => p.id));
      console.log('İndirimli paketler:', siraliIndirimliPaketler.map(p => p.id));

      setPaketler(siraliPaketler);
      setIndirimliPaketler(siraliIndirimliPaketler);
    } catch (err) {
      console.log('❌ Hata:', err);
      setError('Paketler yüklenemiyor.');
    } finally {
      setLoading(false);
    }
  };

  init();
}, []);





  // Onboarding'i tamamla ve ana sayfaya git
  const handleOnboardingComplete = () => {
    navigation.replace('Ana Sayfa');
  };

  const handleAllPackages = () => {
    navigation.replace('Ana Sayfa');
    setTimeout(() => {
      navigation.navigate('Satın Al');
    }, 100);
  };

  

  // Avantaj sayfası navigasyonu
  const handleAdvantageNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(4); // Sorulara geç
    }
  };

  // Seçenek seçme
  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
  };

  // Sonraki soruya geçme
  const handleQuestionNext = () => {
    if (!selectedAnswer) return;

    // Sadece ilk sorudaysa businessAnswers'a ekle
    if (questionIndex === 0) {
      const currentQuestion = onboardingData.businessQuestions[questionIndex];
      setBusinessAnswers({
        [currentQuestion.id]: selectedAnswer
      });
    }

    // Seçimi temizle
    setSelectedAnswer(null);

    // Sonraki soruya geç veya hesapla
    if (questionIndex < onboardingData.businessQuestions.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setCurrentStep(currentStep + 1);
    } else {
      // Diğer sorular kaydedilmeyecek, sadece 1.ye göre hesapla
      calculateRecommendedPackage();
      setCurrentStep(7);
      startGiftAnimation();
    }
  };


  // Paket önerisi hesaplama
   const calculateRecommendedPackage = () => {
    const answers = Object.values(businessAnswers);
    const label = answers[0]?.label;

    const paketEsleme = {
    '0-100 cari': { normal: 'cari.n.p.g.100', indirimli: 'cari.n.p.i.100' },
    '101-250 cari': { normal: 'cari.n.p.g.250', indirimli: 'cari.n.p.i.250' },
    '251-500 cari': { normal: 'cari.n.p.g.500', indirimli: 'cari.n.p.i.500' },
    '501-1000 cari': { normal: 'cari.n.p.g.1000', indirimli: 'cari.n.p.i.1000' },
    '1001-5000 cari': { normal: 'cari.n.p.g.5000', indirimli: 'cari.n.p.i.5000' },
  };


    const eslesme = paketEsleme[label];

    if (eslesme) {
      const secilecekPaket = indirimliPaketler.find(item => item.id === eslesme.indirimli);
      // console.log(secilecekPaket)
      
      if (secilecekPaket) {
        handlePackageSelect(secilecekPaket.id,secilecekPaket.price);
        setPaketler(prev => prev.filter(item => item.id !== eslesme.normal));
        setIndirimliPaketler([secilecekPaket]); // zaten bildiğimiz paketi tek başına atıyoruz
      }
    }
  };

  // Hediye animasyonu başlat
  const startGiftAnimation = () => {
    setShowGiftAnimation(true);
    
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

  
  // satın alma
  // OnboardingFlow.js içindeki handlePurchase fonksiyonunu düzeltin:

const handlePurchase = async (productId, creditValue) => {
   if (purchaseLoading) return; // Çift tıklama engelle
  try {
    setPurchaseLoading(true);
   // console.log('🛒 Satın alma başlatılıyor, ID:', productId);

    const result = await IAPManager.purchaseProduct(productId);
   // console.log('✅ Satın alma başarılı:', result);

    if (result && result.transactionId) {
      try {
        await IAPManager.finishTransaction(result.transactionId);
      } catch (finishErr) {
   //     console.log('Transaction finish hatası:', finishErr);
      }

      try {
        const res = await axios.put(
          API_ROUTES.UPDATE_CREDIT.replace("id", user.id),
          { credit: creditValue }
        );
        dispatch(setUser({ credit: res.data.credit }));

        setAlertTitle("Başarılı");
        setAlertMessage("Satın alma tamamlandı ve cari hesap hakkı tanımlandı.");
        setAlertVisible(true);

         // Navigation timeout ile
        setTimeout(() => {
          setPurchaseLoading(false);
          navigation.reset({
            index: 0,
            routes: [{ name: "Ana Sayfa" }],
          });
        }, 2000);

        setTimeout(() => {
          navigation.reset({
            index: 0,
            routes: [{ name: "Ana Sayfa" }],
          });
        }, 2000);
      } catch (apiErr) {
        console.log('API hatası:', apiErr);
        setAlertTitle("Uyarı");
        setAlertMessage("Satın alma tamamlandı ancak hesabınıza yansıtılırken sorun oluştu.");
        setAlertVisible(true);
      }
    }
  } catch (err) {
    console.log('❌ Satın alma hatası:', err);
     setPurchaseLoading(false);

    let title = "Hata";
    let message = "Satın alma işlemi sırasında bir sorun oluştu.";

    if (err?.message?.includes('cancelled') || err?.message?.includes('canceled')) {
      title = "İptal Edildi";
      message = "Satın alma işlemi kullanıcı tarafından iptal edildi.";
    } else if (err?.message?.includes('network') || err?.message?.includes('connection')) {
      title = "Hizmete Erişilemedi";
      message = "İnternet bağlantınızı kontrol edip tekrar deneyin.";
    }

    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  }
};

// Ürün ID'sinden kredi miktarını çıkar (daha güvenilir)
const extractCreditValue = (productId) => {
  // 'cari.n.p.g.100' → 100
  const match = productId?.match(/(\d+)$/);
  return match ? parseInt(match[1], 10) : 0;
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

  // Soru sayfası render
  const renderQuestionStep = () => {
    const question = onboardingData.businessQuestions[questionIndex];
    
    return (
      <View style={styles.stepContainer}>
         <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>{questionIndex + 1} / 3</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${((questionIndex + 1) / 3) * 100}%` }]} />
          </View>
        </View>

        <View style={styles.header}>
          <Text style={styles.stepTitle}>İşletmenizi Tanıyalım</Text>
          <Text style={styles.questionText}>{question.question}</Text>
        </View>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionButton,
                selectedAnswer?.value === option.value && styles.optionButtonSelected
              ]}
              onPress={() => handleAnswerSelect(option)}
            >
              <Text style={[
                styles.optionText,
                selectedAnswer?.value === option.value && styles.optionTextSelected
              ]}>
                {option.label}
              </Text>
              <View style={[
                styles.radioButton,
                selectedAnswer?.value === option.value && styles.radioButtonSelected
              ]}>
                {selectedAnswer?.value === option.value && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={[
            styles.nextButton,
            !selectedAnswer && styles.nextButtonDisabled
          ]} 
          onPress={handleQuestionNext}
          disabled={!selectedAnswer}
        >
          <Text style={[
            styles.nextButtonText,
            !selectedAnswer && styles.nextButtonTextDisabled
          ]}>
            Devam Et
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
          <Text style={styles.giftInfoSubtitle}>
            Cevaplarınıza göre işletmeniz için en uygun paketi hazırlamaya başladık.
            Ancak bu yolculuğa küçük bir sürprizle başlamak istedik!
          </Text>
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
            20 Cari Hesap Hediyesi Tanımlandı!
          </Text>
          
          <Text style={styles.giftAnimationDescription}>
            Artık 20 cari hesaba kadar ücretsiz kullanabilirsiniz. 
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
    const noPackages = (!indirimliPaketler || indirimliPaketler.length === 0) && (!paketler || paketler.length === 0);
    return (
      (error || noPackages) ? (
         <SafeAreaView style={styles.safeAreaContainer}>
        <View style={styles.errorContainer}>
          <TouchableOpacity 
            style={styles.closeButton}
            onPress={() => {navigation.reset({
              index: 0,
              routes: [{ name: "Ana Sayfa" }],
            })}}
          >
            <Icon name="times" size={20} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.errorText}>Yakın zamanda ödeme seçenekleri açılacak.</Text>
          <TouchableOpacity style={styles.geriButton} onPress={() => {navigation.reset({
              index: 0,
              routes: [{ name: "Ana Sayfa" }],
            })}}
          >
                                <Text style={styles.geriButtonText}>Ana sayfa</Text>
                        </TouchableOpacity>
      
        </View>
        </SafeAreaView>
      ) : (
        <View style={styles.paywallContainer}>
        {/* <TouchableOpacity 
          style={styles.closeButton}
          onPress={() => { navigation.navigate('Ana Sayfa') }}
        >
          <Icon name="times" size={20} color={colors.text} />
        </TouchableOpacity> */}
        <SafeAreaView style={styles.safeAreaContainer}>
        <ScrollView 
          style={styles.paywallScrollView}
          contentContainerStyle={styles.paywallScrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.paywallHeader}>
            <Text style={styles.paywallTitle}>SİZE ÖZEL PAKET</Text>
            <Text style={styles.paywallSubtitle}>
              İşletmenizin ihtiyaçlarına göre en uygun paketi seçtik.Şimdi satın alarak %25 indirim avantajından yararlanabilirsiniz.
            </Text>
          
          {indirimliPaketler.map((paket, index) => {
          const creditValue = extractCreditValue(paket.id);

          return (
            <TouchableOpacity
              key={`discounted-${paket.id || index}`}
              onPress={() => handlePackageSelect(paket.id, creditValue)}
              style={[
                styles.packageCard,
                selectedPackage?.packageId === paket.id && {
                  borderColor: colors.uygulamaRengi,
                  backgroundColor: "#E6F0FF"
                },
              ]}
            >
              <View style={styles.packageHeaderContainer}>
                <View style={styles.packageHeader}>
                  <Text style={styles.packageName}>
                    {paket.title?.split('(')[0].trim()}
                  </Text>
                  <View style={styles.priceContainer}>
                    <Text style={styles.currentPrice}>
                      {paket.price}
                    </Text>
                    <Text style={styles.originalPrice}>
                      {parseFloat(paket.price.replace('$', '')) > 20
                        ? `$${(parseFloat(paket.price.replace('$', '')) * 1.333).toFixed(2)}`
                        : ''}
                    </Text>
                  </View>
                </View>

                <View style={styles.discountContainer}>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>%25 İNDİRİM</Text>
                  </View>
                </View>

                <View style={styles.selectedContainer}>
                  <View
                    style={[
                      styles.checkbox,
                      selectedPackage?.packageId === paket.id && {
                        borderColor: colors.uygulamaRengi,
                      },
                    ]}
                  >
                    {selectedPackage?.packageId === paket.id && (
                      <View style={styles.radioButtonInner} />
                    )}
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
        
        </View>

 
        <Text style={styles.paywallTitle}>DİĞER PAKETLER</Text>

        <View style={styles.paywallOrderPackage}>

         {paketler.map((paket, index) => {
  const creditValue = extractCreditValue(paket.id);

  return (
    <TouchableOpacity
      key={paket.id || index}
      onPress={() => handlePackageSelect(paket.id, creditValue)}
      style={[
        styles.packageCard,
        selectedPackage?.packageId === paket.id && {
          borderColor: colors.uygulamaRengi,
          backgroundColor: "#E6F0FF"
        },
      ]}
    >
      <View style={styles.packageHeaderContainer}>
        <View style={styles.packageHeader}>
          <Text style={styles.packageName}>
            {paket.title?.split('(')[0].trim()}
          </Text>
          <Text style={styles.currentPrice}>
            {paket.price}
          </Text>
        </View>

        <View style={styles.priceContainer}>
          <View
            style={[
              styles.checkbox,
              selectedPackage?.packageId === paket.id && {
                borderColor: colors.uygulamaRengi,
              },
            ]}
          >
            {selectedPackage?.packageId === paket.id && (
              <View style={styles.radioButtonInner} />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
})}

        </View>

        </ScrollView>

        <View style={styles.paywallButtonContainer}>
          <TouchableOpacity 
            style={[styles.paywallButton,  { backgroundColor: "#ffff",borderColor:colors.borderColor,borderWidth:colors.borderWidth }]}
            onPress={() => {navigation.reset({
              index: 0,
              routes: [{ name: "Ana Sayfa" }],
            })}}
          >
            <Text style={[styles.paywallButtonText,  { color: colors.text }]}>20 Hediye Cari Hesapla Başla</Text>
          </TouchableOpacity>
          
        <TouchableOpacity
          style={[
            styles.paywallButton,
            { backgroundColor: colors.uygulamaRengi },
            (!selectedPackage || purchaseLoading) && { opacity: 0.5 }
          ]}
          onPress={() => {
            if (selectedPackage && !purchaseLoading) {
              handlePurchase(selectedPackage.packageId, selectedPackage.price);
            }
          }}
          disabled={!selectedPackage || purchaseLoading}
        >
          <Text style={styles.paywallButtonText}>
            {purchaseLoading ? 'İşlem yapılıyor...' : 'Satın Al'}
          </Text>
          {purchaseLoading && (
            <ActivityIndicator
              color="#fff"
              style={{ marginLeft: 8 }}
            />
          )}
        </TouchableOpacity>
        </View>

        <AlertModal
            isVisible={alertVisible}
            message={alertMessage}
            title={alertTitle}
            onClose={() => setAlertVisible(false)}
        />
  </SafeAreaView>
      </View>
    ))
  };

  // Ana render fonksiyonu
  const renderCurrentStep = () => {
    if (isAdvantageStep) return renderAdvantagesStep();
    if (isQuestionStep) return renderQuestionStep();
    if (isGiftInfoStep) return renderGiftInfoStep();
    if (isEvaluationStep) return renderEvaluationStep();
    if (isGiftAnimationStep) return renderGiftAnimationStep();
    if (isPaywallStep) return renderPaywallStep();
  };



  return (
    <View style={styles.container}>
        {renderCurrentStep()}
    </View>
  );
};

export default OnboardingFlow;