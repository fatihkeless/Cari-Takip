import React, { useState,useEffect } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, ScrollView,Dimensions,FlatList } from 'react-native';
import { colors } from '../styles/colors';
import styles from '../styles/OzelTarihTahsilatRaporuStyles';
import Icon from 'react-native-vector-icons/FontAwesome5';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import TahsilatHakkindaModel from'../components/TahsilatHakkindaModel'


const OzelTarihTahsilatRaporu = ({route}) => {
    const { height } = Dimensions.get('window');
    const { birim, startDate, endDate} = route.params;

    const [hareketler, setHareketler] = useState([]);
    const [hareketLoading, setHareketLoading] = useState(true);
    const [error, setError] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const[toplam,setToplam] = useState(null);
    const[toplamLoading,setToplamLoading] = useState(true)

    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);


    const handleCustomerPress = (customer) => {
        setSelectedCustomer(customer);
        setModalVisible(true);
    };

    // Tarih formatını Django'ya uygun hale getiren yardımcı fonksiyon
    const convertToDjangoDateFormat = (dateString) => {
        // Örnek input: "10.06.2025" (Gün.Ay.Yıl)
        const [day, month, year] = dateString.split('.');
        return `${year}-${month}-${day}`; // Output: "2025-06-10" (Yıl-Ay-Gün)
    };


    useEffect(() => {
      const fetchData = async () => {

          setToplamLoading(true);

          try {
            const formattedStartDate = convertToDjangoDateFormat(startDate);
            const formattedEndDate = convertToDjangoDateFormat(endDate);
            const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

            // API isteği
            const response = await axios.get(API_ROUTES.OZEL_TAHSILAT_ISTATISTIKLERI, {
            params: {
                baslangic_tarihi: formattedStartDate,
                bitis_tarihi: formattedEndDate,
                para_birimi:birim,
                time_zone: timeZone
            }
            });
            // console.log("hareketlerson:", response.data);
            //   setHareketler(response.data.hareketler);
            // console.log(response.data.hareketler)
            setToplam(response.data.istatistikler)

          } catch (error) {
            //   console.error("Error fetching reminders:", error);
          } finally {
              setToplamLoading(false);
          }
      };

      fetchData();

    }, []);




    useEffect(() => {
        const fetchData = async () => {
            if (hasMore) {
                setHareketLoading(true);
                if (error) {
                    setError(false);
                }
                try {
                    const formattedStartDate = convertToDjangoDateFormat(startDate);
                    const formattedEndDate = convertToDjangoDateFormat(endDate);
                    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
                    const response = await axios.get(API_ROUTES.TAHSILATLAR_OZEL_TARIH, {
                        params: {
                            page: page,
                            baslangic_tarihi: formattedStartDate,
                            bitis_tarihi: formattedEndDate,
                            para_birimi:birim,
                            time_zone: timeZone
                        }
                    });
                    // console.log("cariler:", response.data.results);
                    setHareketler((prevReminders) => [...prevReminders, ...response.data.results]);
                    setHasMore(response.data.next !== null);
                } catch (error) {
                    // console.error("Error fetching reminders:", error);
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

    if (toplamLoading) {
        // İlk yüklemede tüm ekran için spinner
        return (
            <View style={styles.loaderStyle}>
                <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
            </View>
        );
    }


    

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

    const getCurrencyBirim = (currency) => {
      switch (currency) {
        case 'EUR':
          return 'Euro';
        case 'USD':
          return 'Dolar';
        case 'TRY':
          return 'Türk Lirası';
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
            <TouchableOpacity onPress={() => handleCustomerPress(item)}>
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
                <Text style={styles.title}>TAHSİLAT İSTATİSTİKLERİ</Text>
                <View style={styles.valueContainer}>
                    <Text style={styles.valueTitle}>Toplam</Text>
                    <Text style={styles.valueText}>{getCurrencySymbol(birim)}{toplam?.toplam_tahsilat}</Text>
                </View>

                <View style={styles.istatistikContainer}>
                    <View style={styles.istatistikContextContainer}>
                        <Icon name="receipt" size={height*0.025} color={colors.text} style={styles.icon} />
                        <Text style={styles.istatistikTitle}>İşlem Sayısı</Text>
                        <Text style={styles.istatistikText}>{toplam?.tahsilat_adedi}</Text>
                    </View>

                    <View style={styles.istatistikContextContainer}>
                        <Icon name="users" size={height*0.025} color={colors.text} style={styles.icon} />
                        <Text style={styles.istatistikTitle}>Cari Sayısı</Text>
                        <Text style={styles.istatistikText}>{toplam?.tahsilat_yapilan_cari_adedi}</Text>
                    </View>
                </View>
                <View style={styles.istatistikContainer2}>
                    <View style={styles.istatistikContextContainer}>
                        <Icon name="arrow-up" size={height*0.025} color={colors.text} style={styles.icon} />
                        <Text style={styles.istatistikTitle}>En Yüksek</Text>
                        <Text style={styles.istatistikText}>{getCurrencySymbol(birim)}{toplam?.en_yuksek_tahsilat}</Text>
                    </View>

                    <View style={styles.istatistikContextContainer}>
                        <Icon name="arrow-down" size={height*0.025} color={colors.text} style={styles.icon} />
                        <Text style={styles.istatistikTitle}>En Düşük</Text>
                        <Text style={styles.istatistikText}>{getCurrencySymbol(birim)}{toplam?.en_dusuk_tahsilat}</Text>
                    </View>
                </View>

                <Text style={styles.title2}>TAHSİLATLAR</Text>
                
            </View>
            );
    


    return(
        <View style={styles.container}>
            {toplam?.toplam_tahsilat>0?(
            <FlatList
                data={hareketler}
                renderItem={renderHareket}
                keyExtractor={(item) => item.id.toString()}
                ListHeaderComponent={renderHeader}
                ListFooterComponent={renderLoader}
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.1}
                scrollEventThrottle={16}
              
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: height * 0.075 }}
            />):(
                <View style={styles.noResContainer}>
                  <Icon name="exclamation-circle" size={height*0.0625} color={colors.uygulamaRengiDisabled} />
                  <Text style={styles.resTitle}>Veri bulunmamaktadır</Text>
                  <Text style={styles.resDescription}>Bu tarih aralığında {getCurrencyBirim(birim)} cinsinden herhangi bir tahsilat kaydı bulunmamaktadır.</Text>
                </View>
            )}

            <TahsilatHakkindaModel
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                selectedHareket={selectedCustomer}
            />

        </View>
    )
}

export default  OzelTarihTahsilatRaporu;