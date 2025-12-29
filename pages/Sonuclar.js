import React, { useEffect, useState } from 'react';
import { View, ScrollView, Text, TouchableOpacity, ActivityIndicator,Dimensions } from 'react-native';
import { styles } from '../styles/SonuclarStyle';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { colors } from '../styles/colors';
import NoSonuc from '../components/NoSonuc';
import SonucModel from '../components/SonucModel'


const BakiyeListe = ({route}) => {
    const [data, setData] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [loading, setLoading] = useState(true); // Yüklenme durumu

    const { numara, birim, title } = route.params;
    const { height } = Dimensions.get('window');
   
    const handleCustomerPress = (customer) => {
        setSelectedCustomer(customer);
        setModalVisible(true);
    };

    useEffect(() => {
        const getFetch = async () => {
            try {
                let res;
                switch(numara) {
                    case 1:
                        res = await axios.get(API_ROUTES.BEKLEYEN_ALACAK_EN_YUKSEK_OLAN_CARILER.replace('data', birim));
                        break;
                    case 2:
                        res = await axios.get(API_ROUTES.BEKLEYEN_BORC_EN_YUKSEK_OLAN_CARILER.replace('data', birim));
                        break;
                    case 3:
                        res = await axios.get(API_ROUTES.EN_COK_TAHSILAT_YAPILAN_CARILER.replace('data', birim));
                        break;
                    case 4:
                        res = await axios.get(API_ROUTES.EN_AZ_TAHSILAT_YAPILAN_CARILER.replace('data', birim));
                        break;
                    case 5:
                        res = await axios.get(API_ROUTES.EN_COK_ODEME_YAPILAN_CARILER.replace('data', birim));
                        break;
                    case 6:
                        res = await axios.get(API_ROUTES.EN_AZ_ODEME_YAPILAN_CARILER.replace('data', birim));
                        break;
                    case 7:
                        res = await axios.get(API_ROUTES.EN_COK_ISLEM_YAPILAN_CARILER);
                        break;
                    case 8:
                        res = await axios.get(API_ROUTES.EN_AZ_ISLEM_YAPILAN_CARILER);
                        break;
                    default:
                        break;
                }
                if (res) {
                    setData(res.data);
                    // console.log(res.data)
                }
            } catch (error) {
                // console.error("Veri çekme hatası:", error);
            } finally {
                setLoading(false);
            }
        };

        getFetch();
    }, [numara, birim]);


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
            return 'EURO';
          case 'USD':
            return 'DOLAR';
          case 'TRY':
            return 'TÜRK LİRASI';
          default:
            return '';
        }
      };



    return (
        <View style={styles.container}>
            {loading ? (
                <View style={styles.loaderStyle}>
                    <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
                </View>
            ) : data.length === 0 ? ( // Eğer data boşsa, mesaj göster

                    
                <>  
                    <NoSonuc/>
                </>
          
            ) : (
                <>
                
                <Text style={styles.title}>
                    {/* {title?.toLocaleUpperCase('tr').replace(/\.$/, '')}
                    {birim ? ` - ${getCurrencyBirim(birim)}` : ''} */}
                    SONUÇLAR
                </Text>



                <ScrollView style={styles.bakiyelerContainer} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: height * 0.075 }} >
                    {data.map((bakiye) => (
                        <TouchableOpacity 
                            key={bakiye.cari_id}
                            style={styles.bakiyeItem}
                            onPress={() => handleCustomerPress(bakiye)}
                        >
                            <View style={styles.firstContainer}>
                                <View style={styles.bakiyeContent}>
                                    <View style={styles.bakiyeDetails}>
                                        <Text style={styles.bakiyeIsim} numberOfLines={1} ellipsizeMode="tail" >{bakiye.name}</Text>
                                        <Text style={styles.bakiyeFirma} numberOfLines={1} ellipsizeMode="tail" >{bakiye.company_name}</Text>
                                    </View>
                                    <Text style={styles.bakiyeMiktar}>
                                        {bakiye.value} {getCurrencySymbol(birim)}
                                    </Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
                </>
            )}
            <SonucModel
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                customer={selectedCustomer}
            />
        </View>
    );
    
};

export default BakiyeListe;
