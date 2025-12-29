import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, Animated, ActivityIndicator,Dimensions,ScrollView } from 'react-native';
import { styles } from '../styles/CariHareketlerStyles';
import { colors } from '../styles/colors';
import HareketDetayModal from '../components/HareketDetayModal';
import AnimatedFloatingButton from '../components/AnimatedFloatingButton';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import Icon from 'react-native-vector-icons/FontAwesome';
import NoCariHareket from '../components/NoCariHareket';
import VektorIcons from 'react-native-vector-icons/Ionicons';
import AlertModal from '../components/AlertModal';

const CariHareketler = ({ navigation, route }) => {
    const { customer } = route.params; // Müşteri ID'si veya bilgileri
    const [selectedHareket, setSelectedHareket] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isScrolledToEnd, setIsScrolledToEnd] = useState(false);

    const [loading, setLoading] = useState(true);

    const [istatistikTry,setIstatistikTry] = useState(null)
    const [istatistikUsd,setIstatistikUsd] = useState(null)
    const [istatistikEur,setIstatistikEur] = useState(null)

    const [hareketler, setHareketler] = useState([]);
    const [hareketLoading, setHareketLoading] = useState(true);
    const [error, setError] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const { height } = Dimensions.get('window');

    const [profileData,setProfileData] = useState(null)
    const [profileLoading,setProfileLoading] = useState(true)
    const extractedData = profileData?.cari_no.replace(/.*C/, 'C')

    const [message,setMessage] = useState("")
    const [alertVisible, setAlertVisible] = useState(false);


    useEffect(()=>{
      const profileHandle = async () => {
          try {
            setProfileLoading(true);
            const res = await axios.get(API_ROUTES.CARI_PROFILE.replace("id",customer))
            setProfileData(res.data)
            // console.log("proile:",res.data)
          } catch (error) {
            // console.error("İstatistik verileri alınırken hata oluştu:", error);
          } finally {
            setProfileLoading(false);  // Yükleme tamamlandı
          }
      }

      profileHandle()
    },[])

    


    useEffect(() => {
        const istatistikHandle = async () => {
          try {
            setLoading(true);  // Yükleme başlıyor
    
            const response = await axios.get(API_ROUTES.CARI_ISTATISTIK.replace("id",customer));
            setIstatistikTry(response.data.TRY);
            // console.log(response.data)
            setIstatistikUsd(response.data.USD);
            setIstatistikEur(response.data.EUR);
    
          } catch (error) {
            // console.error("İstatistik verileri alınırken hata oluştu:", error);
          } finally {
            setLoading(false);  // Yükleme tamamlandı
          }
        };
    
        istatistikHandle();
    }, []);



    useEffect(() => {
        const fetchData = async () => {
            if (hasMore) {
                setHareketLoading(true);
                if (error) {
                    setError(false);
                }
                try {
                    const response = await axios.get(API_ROUTES.CARI_HAREKETLER.replace('id', customer), {
                        params: {
                            page: page
                        }
                    });
                    // console.log("cariler:", response.data.results);
                    setHareketler((prevReminders) => [...prevReminders, ...response.data.results]);
                    setHasMore(response.data.next !== null);
                } catch (error) {
                    console.error("Error fetching reminders:", error);
                    setError(true);
                } finally {
                    setHareketLoading(false);
                }
            }
        };

        fetchData();

    }, [page]);

    const handleEndReached = () => {
        if (hasMore && !hareketLoading && hareketler.length > 0) {
            setPage((prevPage) => prevPage + 1);
        }
    };

    const renderLoader = () => {
        return hareketLoading ? (
            <View style={styles.loaderStyle}>
                <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
            </View>
        ) : null;
    };

    if (loading || profileLoading) {
        // İlk yüklemede tüm ekran için spinner
        return (
            <View style={styles.loaderStyle}>
                <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
            </View>
        );
    }
    

    const handleHareketPress = (hareket) => {
        setSelectedHareket(hareket);
        setModalVisible(true);
    };

    const handleScroll = (event) => {
        const currentScrollY = event.nativeEvent.contentOffset.y;
        const isScrollingUp = currentScrollY < lastScrollY;
        setLastScrollY(currentScrollY);

        if (isScrollingUp) {
            setIsScrolledToEnd(false);
        } else if (currentScrollY > 10) {
            setIsScrolledToEnd(true);
        }
    };

      
    
      // Function to get the currency symbol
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


    // Hareketleri render eden fonksiyon
    const renderHareket = ({ item }) => (
        <TouchableOpacity onPress={() => handleHareketPress(item)}>
          <View style={styles.movementContainer}>
            <View key={item.id} style={styles.movementCard}>
              <View style={styles.movementHeader}>
                <Text style={styles.movementName} numberOfLines={1} ellipsizeMode="tail">
                  {item.hareket_no}
                </Text>
                <Text style={styles.movementAmount}>
                  {getCurrencySymbol(item.para_birimi)}
                  {item.tutar}
                </Text>
              </View>
              <View style={styles.movementHeaderAlt}>
                <Text style={styles.movementCompany}>
                  {formatDate(item.tarih_saat)}
                </Text>
                <Text style={styles.movementCompany}>
                 {item.hareket_turu === 'borc'
                    ? 'Borç'
                    : item.hareket_turu === 'alacak'
                    ? 'Alacak'
                    : item.hareket_turu === 'tahsilat'
                    ? 'Tahsilat'
                    : item.hareket_turu === 'odeme'
                    ? 'Ödeme'
                    : ''
                  }

                </Text>

              </View>
            </View>
          </View>
        </TouchableOpacity>
    );


    const renderHeader = () => (
        <View>
          {/* CARİ İSTATİSTİK BAŞLIĞI */}
          <View style={styles.section}>

             <View style={styles.profileContainer}>

              <View style={styles.profileRound}>
                <Text style={styles.profileNo}>{extractedData}</Text>
              </View>

              <View style={styles.profileInfoContainer}>
                <Text style={styles.profileName}>{profileData.cari_no}</Text>
                <View style={styles.profileInfo}>
                  <View >
                    <Text style={styles.profileInfoData}>{profileData.alacak_sayisi}</Text>
                    <Text style={styles.profileInfoTitle}>Alacak</Text>
                  </View>
                  <View>
                    <Text style={styles.profileInfoData}>{profileData.borc_sayisi}</Text>
                    <Text style={styles.profileInfoTitle}>Borç</Text>
                  </View>
                  <View>
                    <Text style={styles.profileInfoData}>{profileData.tahsilat_sayisi}</Text>
                    <Text style={styles.profileInfoTitle}>Tahsilat</Text>
                  </View>
                  <View>
                    <Text style={styles.profileInfoData}>{profileData.odeme_sayisi}</Text>
                    <Text style={styles.profileInfoTitle}>Ödeme</Text>
                  </View>
                </View>

              </View>

             </View>


            <Text style={styles.sectionTitle}>CARİ İSTATİSTİK</Text>
            <ScrollView
              style={styles.genelİstatistikContainer}
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {/* Türk Lirası Kartı */}
              <View style={styles.türkLirasiCard}>
                <Text style={styles.title}>Türk Lirası</Text>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bakiye</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('TRY')}${istatistikTry?.bakiye}${istatistikTry?.bakiye_tur ? ' ' + istatistikTry.bakiye_tur : ''}`}
                  </Text>
                </View>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bekleyen Alacak</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('TRY')}${istatistikTry?.bekleyen_alacak}`}
                  </Text>
                </View>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bekleyen Borç</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('TRY')}${istatistikTry?.bekleyen_borc}`}
                  </Text>
                </View>
              </View>
      
              {/* Dolar Kartı */}
              <View style={styles.dolarCard}>
                <Text style={styles.title}>Dolar</Text>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bakiye</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('USD')}${istatistikUsd?.bakiye}${istatistikUsd?.bakiye_tur ? ' ' + istatistikUsd.bakiye_tur : ''}`}
                  </Text>
                </View>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bekleyen Alacak</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('USD')}${istatistikUsd?.bekleyen_alacak}`}
                  </Text>
                </View>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bekleyen Borç</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('USD')}${istatistikUsd?.bekleyen_borc}`}
                  </Text>
                </View>
              </View>
      
              {/* Euro Kartı */}
              <View style={styles.euroCard}>
                <Text style={styles.title}>Euro</Text>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bakiye</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('EUR')}${istatistikEur?.bakiye}${istatistikEur?.bakiye_tur ? ' ' + istatistikEur.bakiye_tur : ''}`}
                  </Text>
                </View>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bekleyen Alacak</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('EUR')}${istatistikEur?.bekleyen_alacak}`}
                  </Text>
                </View>
                <View style={styles.loverContainer}>
                  <Text style={styles.loverTitle}>Bekleyen Borç</Text>
                  <Text style={styles.moneyText}>
                    {`${getCurrencySymbol('EUR')}${istatistikEur?.bekleyen_borc}`}
                  </Text>
                </View>
              </View>
            </ScrollView>
          </View>

      
          {/* HAREKETLER BAŞLIĞI */}
          <View style={styles.section}>
            <Text style={styles.sectionTitleHareket}>HAREKETLER</Text>
          </View>

          
        </View>
      );
      

    return (
        <View style={styles.container}>
            <FlatList
                data={hareketler}
                renderItem={renderHareket}
                keyExtractor={(item) => item.id.toString()}
                ListHeaderComponent={renderHeader}
                ListFooterComponent={renderLoader}
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.1}
                onScroll={handleScroll}
                scrollEventThrottle={16}
                ListEmptyComponent={
                !profileLoading && !loading && !hareketLoading && !error ? <NoCariHareket /> : null
                }
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: height * 0.075 }}
            />

            <AnimatedFloatingButton
                onPress={() =>
                    navigation.navigate('Hareket Ekle', {
                        selectedCustomer: customer,
                    })
                }
                isVisible={!isScrolledToEnd}
            />

            <HareketDetayModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                selectedHareket={selectedHareket}
                navigation={navigation}
                setHareketler={setHareketler}
                customer={customer}
                setIstatistikTry={setIstatistikTry}
                setIstatistikUsd={setIstatistikUsd}
                setIstatistikEur={setIstatistikEur}
                setProfileData={setProfileData}

                openAlert = {() =>setAlertVisible(true)} 
                setMessage={setMessage}
            />

            <AlertModal
              isVisible={alertVisible}
              message={message}
              title={"İşlem Gerçekleşmedi"}
              onClose={() => setAlertVisible(false)}
            />
        </View>
    );
};

export default CariHareketler;