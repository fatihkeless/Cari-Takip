import React, { useEffect, useState, useRef, useCallback } from "react";
import { Text, View, TouchableOpacity, Image, BackHandler, Dimensions, FlatList, Animated } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from '../styles/FirstPageStyles';
import { Platform } from 'react-native';

const { height, width } = Dimensions.get('window');

const onboardingData = [
  {
    id: '1',
    backgroundImage: require('../assets/image/6.jpg'),
    image: Platform.select({ios: require('../assets/image/sadeler/ios-carihesapyonetimi-portrait.png'),
      android:require('../assets/image/sadeler/carihesapyonetimi-portrait.png')
    }),
    title: 'Cari hesap yönetimi',
    description: 'Tüm borç, alacak, tahsilat ve ödeme işlemlerinizi kolayca yönetin.',
  },
  {
    id: '2',
    backgroundImage: require('../assets/image/5.jpg'),
    image: Platform.select({ios: require('../assets/image/sadeler/ios-cokluparabirimi1-portrait.png'),
      android:require('../assets/image/sadeler/cokluparabirimi1-portrait.png')
    }),
    title: 'Çoklu para birimi yönetimi',
    description: 'TL, Dolar, Euro işlemleri ayrı ayrı takip edin.',
  },

  
  {
    id: '3',
    backgroundImage: require('../assets/image/4.jpg'),
    image: Platform.select({ios: require('../assets/image/sadeler/ios-hatirlatici-portrait.png'),
      android:require('../assets/image/sadeler/hatirlatici-portrait.png')
    }),
    title: 'Hatırlatıcı bildirimler',
    description: 'Tahsilat ve ödemeleri hatırlatan bildirimler alın',
  },

  {
    id: '4',
    backgroundImage: require('../assets/image/3.jpg'),
    image: Platform.select({ios: require('../assets/image/sadeler/ios-raporlar-portrait.png'),
      android:require('../assets/image/sadeler/raporlar-portrait.png')
    }),
    title: 'Gelişmiş Raporlama',
    description: 'Tahsilat, ödeme ve genel durum rapaorlarıyla analiz yapın.',
  },

  {
    id: '5',
    backgroundImage: require('../assets/image/2.jpg'),
    image: Platform.select({ios: require('../assets/image/sadeler/ios-ekstre-portrait.png'),
      android:require('../assets/image/sadeler/ekstre-portrait.png')
    }),
    title: 'PDF Ekstre Oluşturma',
    description: 'Cari eksteleri PDF olarak oluşturun ve paylaşın.',
  },

  {
    id: '6',
    backgroundImage: require('../assets/image/1.jpg'),
     image: Platform.select({ios: require('../assets/image/sadeler/ios-veriler-portrait.png'),
      android:require('../assets/image/sadeler/veriler-portrait.png')
    }),
    title: 'Veri Güvenliği',
    description: 'Verileriniz güvenli alanlarda saklanır, hiçbir zaman kaybolmaz.',
  },
  {
    id: '7',
    backgroundImage: require('../assets/image/6.jpg'),
    image: Platform.select({ios: require('../assets/image/sadeler/ios-hesap-portrait.png'),
      android:require('../assets/image/sadeler/hesap-portrait.png')
    }),
    title: 'Çoklu Cihaz Erişimi',
    description: 'Tek hesapla tüm cihazlarınızdan erişim sağlayın.',
  },

  {
    id: '8',
    backgroundImage: require('../assets/image/5.jpg'),
    image: Platform.select({ios: require('../assets/image/sadeler/ios-anasayfa-portrait.png'),
      android:require('../assets/image/sadeler/anasayfa-portrait.png')
    }),
    title: 'Cüzdan + Defter + Muhasebe',
    description: 'TÜm finansal ihtiyaçlarınız tek uygulamada birleşiyor!',
  },

 
];

const FirstPage = () => {
  const navigation = useNavigation();
  const [page, setPage] = useState(0);
  const flatListRef = useRef(null);
  const autoSlideTimer = useRef(null);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const isScrolling = useRef(false);
  const progressAnimationRef = useRef(null);

  // Timer'ı temizle
  const clearTimer = useCallback(() => {
    if (autoSlideTimer.current) {
      clearInterval(autoSlideTimer.current);
      autoSlideTimer.current = null;
    }
  }, []);

  // Progress animasyonunu temizle
  const clearProgressAnimation = useCallback(() => {
    if (progressAnimationRef.current) {
      progressAnimationRef.current.stop();
      progressAnimationRef.current = null;
    }
  }, []);

  // Progress animasyonu başlat
  const startProgressAnimation = useCallback(() => {
    clearProgressAnimation();
    progressAnim.setValue(0);
    
    progressAnimationRef.current = Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    });
    
    progressAnimationRef.current.start();
  }, [progressAnim, clearProgressAnimation]);

  // Sayfa değiştir fonksiyonu
  const changePage = useCallback((newPage, animated = true) => {
    if (newPage !== page && !isScrolling.current) {
      setPage(newPage);
      if (flatListRef.current && animated) {
        flatListRef.current.scrollToIndex({
          index: newPage,
          animated: true,
        });
      }
    }
  }, [page]);

  // Otomatik slider geçişi
  const startAutoSlide = useCallback(() => {
    clearTimer();
    clearProgressAnimation();
    
    // Küçük bir gecikme ile başlat
    setTimeout(() => {
      startProgressAnimation();
      
      autoSlideTimer.current = setInterval(() => {
        if (!isScrolling.current) {
          setPage(prevPage => {
            const nextPage = prevPage < onboardingData.length - 1 ? prevPage + 1 : 0;
            if (flatListRef.current) {
              flatListRef.current.scrollToIndex({
                index: nextPage,
                animated: true,
              });
            }
            return nextPage;
          });
        }
      }, 3000);
    }, 50);
  }, [clearTimer, clearProgressAnimation, startProgressAnimation]);

  // Manuel değişiklik sonrası timer'ı yeniden başlat
  const resetAutoSlide = useCallback(() => {
    clearTimer();
    clearProgressAnimation();
    
    // Scroll bitene kadar bekle
    setTimeout(() => {
      if (!isScrolling.current) {
        startAutoSlide();
      }
    }, 300);
  }, [clearTimer, clearProgressAnimation, startAutoSlide]);

  // İlk yüklenme
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      startAutoSlide();
    }, 100);
    
    return () => {
      clearTimeout(timeoutId);
      clearTimer();
      clearProgressAnimation();
    };
  }, []);

  // Sayfa değiştiğinde animasyonu başlat (sadece otomatik geçişlerde)
  useEffect(() => {
    if (!isScrolling.current && autoSlideTimer.current) {
      startProgressAnimation();
    }
  }, [page, startProgressAnimation]);




  const handleNext = useCallback(() => {
    clearTimer();
    clearProgressAnimation();
    
    if (page < onboardingData.length - 1) {
      const newPage = page + 1;
      changePage(newPage);
      resetAutoSlide();
    } else {
      navigation.navigate('Kayıt Ol');
    }
  }, [page, clearTimer, clearProgressAnimation, changePage, resetAutoSlide, navigation]);

  const handleSkip =  () => {
    navigation.navigate('Kayıt Ol');
  };

  const handleLogin = useCallback(() => {
    navigation.navigate('Giriş Yap');
  }, [navigation]);

  const handleIndicatorPress = useCallback((index) => {
    clearTimer();
    clearProgressAnimation();
    changePage(index);
    resetAutoSlide();
  }, [clearTimer, clearProgressAnimation, changePage, resetAutoSlide]);

  const handleScrollBeginDrag = useCallback(() => {
    isScrolling.current = true;
    clearTimer();
    clearProgressAnimation();
  }, [clearTimer, clearProgressAnimation]);

  const handleScrollEndDrag = useCallback(() => {
    setTimeout(() => {
      isScrolling.current = false;
      resetAutoSlide();
    }, 100);
  }, [resetAutoSlide]);

  const handleMomentumScrollEnd = useCallback((event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const currentPage = Math.round(scrollPosition / width);
    
    if (currentPage !== page) {
      setPage(currentPage);
    }
    
    setTimeout(() => {
      isScrolling.current = false;
      resetAutoSlide();
    }, 100);
  }, [page, resetAutoSlide]);

  const renderSlide = useCallback(({ item }) => (
    <View style={[styles.slideContainer, { width }]}>
      <View style={styles.topYellowContainer}>
        <Image source={item.backgroundImage} style={styles.backgroundImage} />
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.sliderImage} />
        </View>
      </View>
    </View>
  ), []);

  const renderIndicator = useCallback((_, index) => {
    const isActive = page === index;

    return (
      <TouchableOpacity
        key={index}
        onPress={() => handleIndicatorPress(index)}
        style={styles.indicatorTouchable}
        activeOpacity={0.7}
      >
        <View style={[styles.indicatorDot, isActive && styles.indicatorDotActive]}>
          {isActive && (
            <Animated.View
              style={[
                styles.indicatorDotProgress,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0%', '100%'],
                    extrapolate: 'clamp',
                  }),
                },
              ]}
            />
          )}
        </View>
      </TouchableOpacity>
    );
  }, [page, handleIndicatorPress, progressAnim]);

  const currentData = onboardingData[page];

  return (
    <View style={styles.mainContainer}>
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        onScrollBeginDrag={handleScrollBeginDrag}
        onScrollEndDrag={handleScrollEndDrag}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        decelerationRate="fast"
        snapToInterval={width}
        snapToAlignment="center"
        removeClippedSubviews={false}
        initialNumToRender={3}
        maxToRenderPerBatch={3}
        windowSize={3}
      />
      
      <View style={styles.bottomWhiteContainer}>
        <View style={styles.contentContainer}>
          <Text style={styles.title}>{currentData.title}</Text>
          <Text style={styles.description}>{currentData.description}</Text>
        </View>
        
        <View style={styles.controlsContainer}>
          <View style={styles.indicatorWrapper}>
            {onboardingData.map(renderIndicator)}
          </View>
            
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.button} 
              onPress={handleSkip}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                Başlayın
              </Text>
            </TouchableOpacity>
            
            <Text style={styles.bottomText}>
              Zaten bir hesabınız var mı?{' '}
              <Text style={styles.linkText} onPress={handleLogin}>Giriş yap</Text>
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FirstPage;