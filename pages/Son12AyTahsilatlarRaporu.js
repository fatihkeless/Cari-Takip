import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, ScrollView, Dimensions, useWindowDimensions, Modal } from 'react-native';
import { colors } from '../styles/colors';
import styles from '../styles/Son3AyTahsilatlarRaporuStyles';
import { BarChart, LineChart } from 'react-native-chart-kit';
import Icon from 'react-native-vector-icons/FontAwesome5';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';

const Son12AyTahsilatlarRaporu = ({ route }) => {
  const { height } = Dimensions.get('window');
  const screenWidth = useWindowDimensions().width;
  const { birim } = route.params;

  const [hareketler, setHareketler] = useState([]);
  const [hareketLoading, setHareketLoading] = useState(true);
  const [toplam, setToplam] = useState(null);
  const [hasError, setHasError] = useState(false);

  // Yeni state eklendi:
  const [selectedPoint, setSelectedPoint] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setHareketLoading(true);

      try {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const formattedDate = `${yyyy}-${mm}-${dd}`;
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

        const response = await axios.get(API_ROUTES.AYLIK_TAHSILAT_RAPORU, {
          params: {
            tarih: formattedDate,
            para_birimi: birim,
            ay_sayisi:12,
            time_zone: timeZone
          },
        });

        setHareketler(response.data.aylik_rapor);
        setToplam(response.data.genel_toplam);
        // console.log(response.data.aylik_rapor)
      } catch (error) {
        // hata yakalama
        setHasError(true)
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

    const formatDate = (isoString) => {
    if (!isoString) return '';

    const date = new Date(isoString);

    return date.toLocaleString('tr-TR', {
        year: 'numeric',
        month: 'long',
    });
    };

    const formatShortDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);

    const month = date.toLocaleString('tr-TR', { month: 'short' }); // Örn: "May"
    const year = date.getFullYear();

    return `${month}. ${year}`; // Örn: "May. 2025"
    };






  const datas = {
    labels: hareketler.map((data) => formatShortDate(data.ay)),
    datasets: [
      {
        data: hareketler.map((data) => data.toplam_tutar),
      },
    ],
    legend: ['Son 1 Sene'],
  };


  const chartConfig = {
    backgroundColor: '#fff',
    backgroundGradientFrom: '#fff',
    backgroundGradientTo: '#fff',
    decimalPlaces: 0,
    color: (opacity = 1) => colors.uygulamaRengi,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    propsForBackgroundLines: {
      strokeWidth: 1,
      stroke: '#e3e3e3',
      strokeDasharray: '0',
    },
    propsForLabels: {
      fontSize: colors.fontSizeTextMini,
    },
    propsForDots: {
        r: '2', // ya da 2, 3 gibi küçük bir değer
        strokeWidth: '1',
        stroke: colors.uygulamaRengi,
    },
    
  };

  // Noktaya tıklanınca çağrılan fonksiyon
  const handleDataPointClick = (data) => {
    setSelectedPoint({
      label: formatDate(hareketler[data.index].ay),
      value: data.value,
      index: data.index,
    });
  };

  return (
    <View style={styles.container}>
      {hareketLoading || hasError ? (
        <View style={styles.loaderStyle}>
          <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
        </View>
      ) : (
        <View>
          <Text style={styles.title}>TOPLAM TAHSİLAT</Text>
          <View style={styles.valueContainer}>
            <Text style={styles.valueTitle}>Toplam</Text>
            <Text style={styles.valueText}>
              {getCurrencySymbol(birim)}
              {toplam}
            </Text>
          </View>
          <Text style={styles.title2}>TAHSİLAT GRAFİĞİ</Text>
          <LineChart
            data={datas}
            width={screenWidth - colors.mainPadingHorizantal * 2}
            height={height * 0.5}
            yAxisLabel=""
            yAxisSuffix=""
            chartConfig={chartConfig}
            verticalLabelRotation={90}
            fromZero={true}
            showValuesOnTopOfBars={true}
            style={{
              borderRadius: height * 0.02,
            }}
            onDataPointClick={handleDataPointClick} // tooltip için tıklama eventi
            
          />

          {/* Modal ile tooltip */}
          <Modal
            visible={!!selectedPoint}
            transparent={true}
            animationType="fade"
            onRequestClose={() => setSelectedPoint(null)}
          >
            <TouchableOpacity
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'rgba(0,0,0,0.3)',
              }}
              onPress={() => setSelectedPoint(null)}
              activeOpacity={1}
            >
              <View style={styles.detaylarContainer}>
                <Text style={styles.detaylarTitle}>Detaylar</Text>
                <Text style={styles.detaylarText}>Tarih: {selectedPoint?.label}</Text>
                <Text style={styles.detaylarTextTutar} >
                  Tutar: {getCurrencySymbol(birim)}
                  {selectedPoint?.value}
                </Text>
              </View>
            </TouchableOpacity>
          </Modal>
        </View>
      )}
    </View>
  );
};

export default Son12AyTahsilatlarRaporu;