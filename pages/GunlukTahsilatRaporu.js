import React, { useState,useEffect } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, ScrollView,Dimensions } from 'react-native';
import { colors } from '../styles/colors';
import styles from '../styles/GunlukTahsilatlarRaporuStyles';
import Icon from 'react-native-vector-icons/FontAwesome5';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import TahsilatHakkindaModel from'../components/TahsilatHakkindaModel'

const GunlukTahsilatlarRaporu = ({route}) => {
    const { height } = Dimensions.get('window');
    const { birim } = route.params;

    const [hareketler, setHareketler] = useState([]);
    const [hareketLoading, setHareketLoading] = useState(true);
    const[toplam,setToplam] = useState(null)

    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);


    const handleCustomerPress = (customer) => {
        setSelectedCustomer(customer);
        setModalVisible(true);
    };


    useEffect(() => {
      const fetchData = async () => {

          setHareketLoading(true);

          try {
              const today = new Date();
              const yyyy = today.getFullYear();
              const mm = String(today.getMonth() + 1).padStart(2, '0'); // Aylar 0'dan başlar
              const dd = String(today.getDate()).padStart(2, '0');
              const formattedDate = `${yyyy}-${mm}-${dd}`;
              // console.log("formattedDate:",formattedDate)

              const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; 

              // API isteği
              const response = await axios.get(`${API_ROUTES.GUNLUK_TAHSILAT_RAPORU}`, {
                params: {
                  tarih: formattedDate,
                  para_birimi:birim,
                  time_zone: timeZone
                }
              });
              // console.log("hareketlerson:", response.data);
              setHareketler(response.data.hareketler);
              // console.log(response.data.hareketler)
              setToplam(response.data.toplam_tutar)

          } catch (error) {
              // console.error("Error fetching reminders:", error);
          } finally {
              setHareketLoading(false);
          }
      };

      fetchData();

    }, []);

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


    return(
        <View style={styles.container}>
          {hareketLoading ? (
            <View style={styles.loaderStyle}>
              <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
            </View>
          ):(
            <View>
              {toplam?(
                <View>
                  <Text style={styles.title}>TOPLAM TAHSİLAT</Text>
                  <View style={styles.valueContainer}>
                      <Text style={styles.valueTitle}>Toplam</Text>
                      <Text style={styles.valueText}>{getCurrencySymbol(birim)}{toplam}</Text>
                  </View>

                  <Text style={styles.title2}>TAHSİLATLAR</Text>
                  <View style={styles.movementContainer}>
                    {hareketler.map((hareket) => (
                      <TouchableOpacity key={hareket.id} style={styles.movementCard} onPress={() => handleCustomerPress(hareket)}>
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
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              ):(
                <View style={styles.noResContainer}>
                  <Icon name="exclamation-circle" size={height*0.0625} color={colors.uygulamaRengiDisabled} />
                  <Text style={styles.resTitle}>Veri bulunmamaktadır</Text>
                  <Text style={styles.resDescription}>Bu tarih aralığında {getCurrencyBirim(birim)} cinsinden herhangi bir tahsilat kaydı bulunmamaktadır.</Text>
                </View>
              )}
              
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

export default  GunlukTahsilatlarRaporu;