import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, ActivityIndicator, Alert, Text, Platform, PermissionsAndroid, Linking } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import RNFS from 'react-native-fs';
import Pdf from 'react-native-pdf';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import Share from 'react-native-share';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { colors } from '../styles/colors';




const PdfViewer = ({route}) => {
    const { id } = route.params;
    const [pdfPath, setPdfPath] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [hareketData, setHareketData] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(API_ROUTES.HAREKETLER_CARI_DETAY_BILGI.replace("id", id));
                setHareketData(response.data);
                // console.log(response.data)
            } catch (error) {
                // console.error('Veri çekme hatası:', error);
                setError('Veri yüklenirken bir hata oluştu');
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const getFormattedDateTime = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('tr-TR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    function getFormattedDateTimeFile(date) {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
      
        // : yerine - koyduk
        return `${day}.${month}.${year} ${hours}-${minutes}`;
    }


    const islemTuruMapping = {
        dekont: "Dekont",
        pos: "POS",
        cek_senet: "Çek/Senet",
        kredi_karti: "Kredi Kartı",
        fatura: "Fatura",
        nakit: "Nakit"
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
      

    useEffect(() => {
        const createAndSavePdf = async () => {
            if (!hareketData) return;

            try {
                const { cari, hareket_no, hareket_turu, islem_turu, para_birimi, tarih_saat, tutar } = hareketData;
                
                const hareket = {
                    tarih: getFormattedDateTime(tarih_saat),
                    aciklama: hareketData.explanation || '-',
                    para_birimi,
                    borc: hareket_turu.toLowerCase() === 'borç' ? parseFloat(tutar) : 0,
                    alacak: hareket_turu.toLowerCase() === 'alacak' ? parseFloat(tutar) : 0,
                    evrakNo: hareket_no
                };

                const hareketTuruGosterim = (() => {
                    const ht = hareket_turu.toLowerCase();
                    if (ht === 'borc') return 'Borç';
                    if (ht === 'alacak') return 'Alacak';
                    if (ht === 'tahsilat') return 'Tahsilat';
                    if (ht === 'odeme') return 'Ödeme';
                    return hareket.hareket_turu;
                })();
                const islemTuruGosterim = islem_turu 
                    ? (islemTuruMapping[islem_turu] || islem_turu)
                    : '-';

                const htmlContent = `
                    <html>
                    <head>
                        <style>
                            @page {
                                margin-top: 60px;
                                margin-right: 40px;
                                margin-bottom: 60px;
                                margin-left: 40px;
                            }
                            body {
                                font-family: "Arial", sans-serif;
                                padding: 0;
                                color: #333;
                            }
                            h1 {
                                font-size: 24px;
                                border-bottom: 2px solid #444;
                                padding-bottom: 8px;
                                margin-bottom: 25px;
                            }
                            .section {
                                margin-bottom: 30px;
                            }
                            .info-line {
                                margin: 4px 0;
                                font-size: 15px;
                            }
                            table {
                                width: 100%;
                                border-collapse: collapse;
                                margin-top: 20px;
                                font-size: 14px;
                            }
                            th, td {
                                border: 1px solid #ddd;
                                padding: 10px;
                                text-align: center;
                            }
                            th {
                                background-color: #f8f8f8;
                                font-weight: bold;
                                font-size: 16px;
                            }
                            .section-title {
                                font-size: 18px;
                                margin-bottom: 10px;
                                color: #222;
                            }
                        </style>
                    </head>
                    <body>
                    

                        <h1>Cari Hareket Detayı</h1>

                        <div class="section">
                            <h2 class="section-title" style="font-size: 18px; margin-bottom: 20px;">Cari Bilgileri</h2>
                            <div class="info-line"><strong>Ad Soyad:</strong> ${cari.name}</div>
                            <div class="info-line"><strong>Şirket Adı:</strong> ${cari.company_name}</div>
                            <div class="info-line"><strong>Adres:</strong> ${cari.adres || 'Adres bilgisi yok'}</div>
                            <div class="info-line"><strong>Telefon:</strong> ${cari.telefon || 'Telefon bilgisi yok'}</div>
                        </div>

                        <div class="section">
                            <h2 class="section-title" style="font-size: 18px; margin-bottom: 20px;">Hareket</h2>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Hareket No</th>
                                        <th>Tarih</th>
                                        <th>İşlem Türü</th>
                                        <th>Hareket Türü</th>
                                        <th>Para Birimi</th>
                                        <th>Tutar</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>${hareket.evrakNo}</td>
                                        <td>${hareket.tarih}</td>
                                        <td>${islemTuruGosterim}</td>
                                        <td>${hareketTuruGosterim}</td>
                                        <td>${getCurrencyBirim(para_birimi)}</td>
                                        <td>${getCurrencySymbol(para_birimi)}${parseFloat(tutar).toFixed(2)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                    </body>
                    </html>
                    `;

                const options = {
                    html: htmlContent,
                    fileName: `Hareket_${hareket.evrakNo}`,
                    directory: 'Documents',
                };

                const file = await RNHTMLtoPDF.convert(options);
                setPdfPath(file.filePath);
                setLoading(false);
                // console.log('Oluşturulan PDF yolu:', file.filePath);

            } catch (error) {
                // console.error('PDF oluşturma hatası:', error);
                setError('PDF oluşturulurken bir hata oluştu');
                setLoading(false);
            }
        };

        createAndSavePdf();
    }, [hareketData]);


    const checkAndRequestPermission = async () => {
        if (Platform.OS !== 'android') return true;

        try {
            if (Platform.Version < 29) {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                {
                title: 'Depolama İzni',
                message: 'PDF dosyasını paylaşmak için depolama izni gerekiyor.',
                buttonNeutral: 'Daha Sonra Sor',
                buttonNegative: 'İptal',
                buttonPositive: 'Tamam',
                }
            );

            if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
                Alert.alert(
                'İzin Gerekli',
                'PDF dosyasını paylaşmak için izin gerekiyor. Lütfen ayarlardan izin verin.',
                [
                    { text: 'İptal', style: 'cancel' },
                    { text: 'Ayarlara Git', onPress: () => Linking.openSettings() }
                ]
                );
                return false;
            }
            }
            return true; // Android 10+ izin isteme gerekmiyor
        } catch (error) {
            // console.log('İzin hatası:', error);
            return false;
        }
    };

      
      const downloadPdf = async () => {
        if (!pdfPath) {
          Alert.alert('Hata', 'PDF dosyası bulunamadı.');
          return;
        }
      
        try {
          const hasPermission = await checkAndRequestPermission();
          if (!hasPermission) return;
      
          const { cari } = hareketData;
          const fileName = `${cari.name}_hareket_raporu_${getFormattedDateTimeFile(new Date())}.pdf`;
          
          // Android için dosyayı harici depolamaya kaydet
          const downloadDir = Platform.OS === 'android' 
            ? RNFS.ExternalDirectoryPath 
            : RNFS.DocumentDirectoryPath;
      
          const downloadPath = `${downloadDir}/${fileName}`;
      
          // Dosyayı kopyala
          await RNFS.copyFile(pdfPath, downloadPath);
      
          // Android için content URI oluştur
          let fileUri = `file://${downloadPath}`;
      
          // paylaşım fonksiyonu
            await Share.open({
                title: 'PDF Paylaş',
                message: 'Cari hareket PDF dosyasını paylaşıyorum.',
                url: fileUri,
                type: 'application/pdf',
            });
      
        } catch (error) {
            if (error.message === 'User did not share') {
              // Paylaşımı iptal etti, hata değil — burayı boş bırakabiliriz ya da loglayabiliriz
            //   console.log('Kullanıcı paylaşımı iptal etti.');
            } else {
            //   console.error('İndirme hatası:', error);
              Alert.alert('Hata', `PDF paylaşılırken bir hata oluştu: ${error.message}`);
            }
          }
      }
      
      

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#007AFF" />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {pdfPath && (
                <Pdf
                    source={{ uri: `file://${pdfPath}`, cache: true }}
                    style={styles.pdf}
                    onError={(error) => console.error('PDF hatası:', error)}
                />
            )}
            <TouchableOpacity style={styles.downloadButton} onPress={downloadPdf}>
                <Icon name="share-social-outline" size={24} color="white" />
            </TouchableOpacity>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding:colors.mainPadingHorizantal,
        backgroundColor:colors.MainContainerBackground
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    errorText: {
        color: 'red',
        fontSize: 16,
    },
    pdf: {
        flex: 1,
        width: '100%',
        backgroundColor:colors.MainContainerBackground,
    },
    downloadButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        backgroundColor: '#007AFF',
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
});

export default PdfViewer;