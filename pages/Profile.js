import React, { useState,useEffect } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, ScrollView,Dimensions,Image } from 'react-native';
import { colors } from '../styles/colors';
import styles from '../styles/ProfileStyles';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Profile = () => {
    const { height } = Dimensions.get('window');
    const [data,setData] = useState(null)
    const [loading,setLoading]=useState(true)
    const navigation = useNavigation();

    useEffect(() => {
        const init = async () => {
        try {
            setLoading(true)

            const res = await axios.get(API_ROUTES.GET_PROFIL)
            setData(res.data)

        }catch (err) {
            // console.log('Ürünleri alırken hata:', err);

        } finally{
            setLoading(false)
        }
        };

        init();

    }, []);


  
    return(
        <View style={styles.container}>
            {loading ? (
                <View style={styles.loaderStyle}>
                    <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
                </View>
            ):(

                <View style={{ flex: 1 }}>
                   <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: height * 0.075 }}>

                  

                   <View>
                        <View style={styles.gorselContainer}>
                            <Image source={require('../public/profile.png')} style={styles.avatar} />
                            <Text style={styles.textTitle}>{data?.first_name} {data?.last_name}</Text>
                            <Text style={styles.text}>{data?.email}</Text>
                        </View>

                   </View>
                   <View style={styles.hesapBilgileriConatiner}>
                        <Text style={styles.title}>HESAP BİLGİLERİ</Text>
                            <View style={styles.hesapBilgilerContextContainer}>
                                <View style={styles.hakContainer}>
                                    <Text style={styles.hakTitle}>Aktif Cari Hesap</Text>
                                    <Text style={styles.hakText}>{data?.aktif_cari_hesap_adedi}</Text>
                                </View>
                                <View style={styles.hakContainer}>
                                    <Text style={styles.hakTitle}>Toplam Oluşturulan Cari Hesap</Text>
                                    <Text style={styles.hakText}>{data?.toplam_olusturulan_cari_hesap}</Text>
                                </View>
                                <View style={styles.hakContainer}>
                                    <Text style={styles.hakTitle}>Kalan Cari Hesap Hakkı</Text>
                                    <Text style={styles.hakText}>{data?.kalan_cari_hesap_hakki}</Text>
                                </View>
                        </View>
                        
                   </View>
                   <View>
                        <Text style={styles.title}>CARİ HESAP HAKKINIZI GENİŞLETİN</Text>
                        <View style={styles.reklamContainer}>
                            <Text style={styles.reklamText}>
                                Mevcut cari hesap hakkınızı istediğiniz zaman artırarak, 
                                daha fazla cari hesap açma imkanına sahip olabilirsiniz. 
                            </Text>
                            <TouchableOpacity style={styles.reklamButtonContainer} onPress={()=>navigation.navigate('Satın Al')}>
                                <View style={styles.reklamButton}>
                                <Text style={styles.buttonText}>Paketleri İncele</Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                   </View>
                
                 </ScrollView>
                
                </View>

            )}
            

        </View>
    )
}

export default  Profile