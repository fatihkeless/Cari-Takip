import React from 'react';
import { View, Text, ScrollView, StyleSheet,TouchableOpacity, Linking } from 'react-native';
import { colors } from '../styles/colors';
import Icon from 'react-native-vector-icons/Ionicons';
import {Dimensions } from 'react-native';

import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
const { height } = Dimensions.get('window');


const Hakkinda = () => {

  const deleteAccountUrl = 'https://caritakip.net.tr/kayit-sil'; 
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.content}>
                <Text style={styles.title}>FLEXSOFT CARİ TAKİP</Text>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Uygulama Hakkında</Text>
                    <Text style={styles.text}>
                        Flexsoft Cari Takip, işletmenizin finansal işlemlerini kolayca yönetmenizi sağlayan kapsamlı bir cari hesap takip uygulamasıdır.
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Özellikler</Text>
                    <Text style={styles.bulletPoint}>• Cari hesap yönetimi</Text>
                    <Text style={styles.bulletPoint}>• Borç/alacak takibi</Text>
                    <Text style={styles.bulletPoint}>• Detaylı raporlama</Text>
                    <Text style={styles.bulletPoint}>• Çoklu para birimi</Text>
                    <Text style={styles.bulletPoint}>• Bildirim ve hatırlatmalar</Text>
                    <Text style={styles.bulletPoint}>• Veriler güvenli, silinme riski yok</Text>
                    <Text style={styles.bulletPoint}>• Farklı cihazlardan erişim</Text>
                    <Text style={styles.bulletPoint}>• PDF formatında cari ekstre paylaşımı</Text>
                </View>




                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Kullanım Alanları</Text>
                    <Text style={styles.text}>
                        • Küçük ve orta ölçekli işletmeler{'\n'}
                        • Serbest meslek sahipleri{'\n'}
                        • Muhasebeciler{'\n'}
                        • Bireysel kullanıcılar
                    </Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>İletişim</Text>
                    <Text style={styles.text}>
                        Teknik destek ve önerileriniz için:{'\n'}
                        E-posta: flexsoftwaretr@gmail.com{'\n'}
                    </Text>
                </View>

               

                 <View style={styles.deleteAccountContainer}>
                        <Text style={styles.title}>HESABINIZI SİLİN</Text>
                        
                        <View style={styles.deleteWarningBox}>
                            <Text style={styles.deleteWarningText}>
                                ⚠️ Bu işlem geri alınamaz. Hesabınızı sildiğinizde tüm verileriniz kalıcı olarak silinecektir.
                            </Text>
                        </View>

                        <View style={styles.deleteButtonContainer}>
                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={() => Linking.openURL(deleteAccountUrl)}
                            >
                                <MaterialCommunityIcons name="delete-forever" size={20} color="#FFFFFF" />
                                <Text style={styles.deleteButtonText}>Hesabımı Kalıcı Olarak Sil</Text>
                            </TouchableOpacity>
                        </View>
                   </View>
                    <Text style={styles.copyright}>
                    © 2025 FLEXSOFT. Tüm hakları saklıdır.
                </Text>
            </View>
           
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.MainContainerBackground,
    },
    content: {
        padding: colors.mainPadingHorizantal,
    },
    title: {
        fontSize: colors.fontSizeText,
        fontWeight: 'bold',
        marginBottom: colors.mainPadingHorizantal,
        color: colors.ustBaslikRengi,
        textAlign: 'left',
    },
    headerContainer:{
        alignItems: 'center',
        marginBottom:height*0.02,
    },
    iconContainer: {
    },

    headerText:{
        marginVertical:height*0.02,
        alignItems: 'center',
    },
    version: {
        fontSize: colors.fontSizeText,
        color: colors.thirdText,
    },
    section: {
        borderRadius: height * 0.01,
        padding: colors.mainPadingHorizantal,
        marginBottom: height * 0.02,
        borderWidth: colors.borderWidth, // Kenarlık kalınlığı
        borderColor: colors.border, // Kenarlık rengi
    },
    sectionTitle: {
        fontSize: colors.fontSizeText,
        fontWeight: '600',
        color: colors.text,
        marginBottom: height * 0.01,
    },
    text: {
        fontSize: colors.fontSizeText,
        color: colors.text,
        lineHeight: colors.lineHeight,
    },
    bulletPoint: {
        fontSize: colors.fontSizeText,
        color: colors.text,
        lineHeight: colors.lineHeight,
        marginLeft: height * 0.005,
    },
    copyright: {
        fontSize: colors.fontSizeTextMini,
        color: colors.thirdText,
        textAlign: 'center',
        marginTop: height * 0.02,
        marginBottom: height * 0.02,
    },

    // Hesap Silme Stilleri
    deleteAccountContainer: {
        marginTop: colors.mainPadingHorizantal * 1.5,
        marginBottom: colors.mainPadingHorizantal,
    },

    deleteWarningBox: {
        backgroundColor: '#FFF3F3', // Hafif kırmızı arka plan
        borderWidth: colors.borderWidth,
        borderColor: '#FFB3B3',
        borderRadius: height * 0.015,
        padding: colors.mainPadingHorizantal,
        marginBottom: colors.mainPadingHorizantal,
    },

    deleteWarningText: {
        fontSize: colors.fontSizeText * 0.9,
        color: '#CC0000',
        lineHeight: colors.lineHeight,
        textAlign: 'center',
    },

    deleteButtonContainer: {
        borderWidth: colors.borderWidth * 1.5,
        borderColor: '#CC0000',
        borderRadius: height * 0.015,
        padding: colors.mainPadingHorizantal,
        backgroundColor: '#FFF',
    },

    deleteButton: {
        backgroundColor: '#CC0000',
        paddingHorizontal: colors.mainPadingHorizantal,
        paddingVertical: colors.mainPadingVertical,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: height * 0.012,
        gap: colors.mainPadingHorizantal / 2,
    },

    deleteButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: colors.fontSizeText,
    },

});

export default Hakkinda; 