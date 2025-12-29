import React, { useState,useEffect } from 'react';
import { View, ScrollView, Text, TouchableOpacity, ActivityIndicator,Dimensions } from 'react-native';
import { colors } from '../styles/colors';
import styles from '../styles/HomePageStyles';
import Icon from 'react-native-vector-icons/FontAwesome';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { useNavigation } from '@react-navigation/native';
import AnimatedFloatingButton from '../components/AnimatedFloatingButton';
import IconVector from 'react-native-vector-icons/Ionicons'; 
import { getToken } from '../storage/Storage';

const HomePage = () => {
  const [hareketler, setHareketler] = useState([]);
  const [hareketLoading, setHareketLoading] = useState(true);

  const navigation=useNavigation()
  const { height } = Dimensions.get('window');

  const [istatistikTry,setIstatistikTry] = useState(null)
  const [istatistikUsd,setIstatistikUsd] = useState(null)
  const [istatistikEur,setIstatistikEur] = useState(null)
  const [loading, setLoading] = useState(true);

  

  useEffect(() => {
  const fetchIstatistik = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "https://api.caritakip.net.tr/api/appname/cariler/genel-istatistik/");

    

      setIstatistikTry(response.data.TRY);
      setIstatistikUsd(response.data.USD);
      setIstatistikEur(response.data.EUR);

    } catch (err) {
      console.error("Genel istatistik çekilemedi:", err);
    } finally {
      setLoading(false);
    }
  };

  fetchIstatistik();
}, []);

  


  useEffect(() => {
    const fetchData = async () => {

        setHareketLoading(true);

        try {
            const response = await axios.get(API_ROUTES.HAREKETLER_SON);
            // console.log("hareketlerson:", response.data);
            setHareketler(response.data);

        } catch (error) {
            // console.error("Error fetching reminders:", error);
            setError(true);
        } finally {
            setHareketLoading(false);
        }
    };

    fetchData();

  }, []);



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



  return (
    <View style={styles.container}>
      {loading || hareketLoading ?(
        <View style={styles.loaderStyle}>
          <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
        </View>):(
          <View>
            <ScrollView  showsVerticalScrollIndicator={false} >
              <View>
                <Text style={styles.headerTitle}>GENEL İSTATİSTİK</Text>
                <ScrollView style={styles.genelİstatistikContainer} horizontal={true} showsHorizontalScrollIndicator={false}>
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

              {/* Son Hareketler Bölümü */}
              <View>
                {hareketler.length === 0 ? (
                  <View>
                    <Text style={styles.headerTitle}>SON HAREKETLER</Text>
                    <View style={styles.movementContainerAlternative}>
                      <Text style={styles.harketTextNo}>Henüz hareket eklenmemiştir.</Text>
                      <TouchableOpacity style={styles.plusIconAlternative} onPress={() => navigation.navigate('Hareket Ekle')}>
                        <Icon name="plus" size={colors.iconHeight} color={colors.uygulamaRengi} />
                      </TouchableOpacity>
                    </View>
                  </View>
                ) : (
                  <View>
                    <Text style={styles.headerTitleAlternative}>SON HAREKETLER</Text>
                    <View style={styles.movementContainer}>
                      {hareketler.map((hareket) => (
                        <View key={hareket.id} style={styles.movementCard}>
                          <View style={styles.movementHeader}>
                            <Text style={styles.movementName} numberOfLines={1} ellipsizeMode="tail">
                              {hareket.hareket_no}
                            </Text>
                            <Text style={styles.movementAmount}>
                              {getCurrencySymbol(hareket.para_birimi)}
                              {hareket.tutar}
                            </Text>
                          </View>
                          <View style={styles.movementHeaderAlt}>
                            <Text style={styles.movementCompany}>{formatDate(hareket.tarih_saat)}</Text>
                            <Text style={styles.movementCompany}>
                              {hareket.hareket_turu === 'borc'
                                ? 'Borç'
                                : hareket.hareket_turu === 'alacak'
                                ? 'Alacak'
                                : hareket.hareket_turu === 'tahsilat'
                                ? 'Tahsilat'
                                : hareket.hareket_turu === 'odeme'
                                ? 'Ödeme'
                                : ''
                              }
                            </Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </View>

              <View>
                <Text style={styles.headerTitle}>HAREKET HATIRLATMA</Text>
                <ScrollView style={styles.reminderCardContainer} horizontal={true} showsHorizontalScrollIndicator={false}>
                  <View style={styles.reminderCard}>
                    <Icon name="calendar-check-o" size={height*0.05} color={colors.uygulamaRengi} />
                    <Text style={styles.cardText}>Hareketlerin için tarih ve saat seç, zamanı gelince sana bildirelim!</Text>
                  </View>
                  <View style={styles.reminderEkleCard}>
                    <TouchableOpacity style={styles.plusIconHatirlatici} onPress={()=>navigation.navigate('Hareket Seç')}>
                      <Icon name="plus" size={colors.iconHeight} color={colors.uygulamaRengi} />
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </View>
              
            </ScrollView>

            <AnimatedFloatingButton onPress={() => navigation.navigate('Cari Ekle')}/>
          </View>
        )
      }
    </View>
  );
};

export default HomePage;