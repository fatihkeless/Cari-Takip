import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, ScrollView,Dimensions } from 'react-native';
import { colors } from './colors';
import styles from '../styles/TahsilatlarRaporuStyles';
import Icon from 'react-native-vector-icons/FontAwesome5';
import { useNavigation } from '@react-navigation/native';
import RaporlarModel from '../components/RaporlarModel';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const TahsilatlarRaporu = () => {
    const { height } = Dimensions.get('window');
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedReportType, setSelectedReportType] = useState(null);

    const openModalWithReportType = (raporTipi) => {
        setSelectedReportType(raporTipi);
        setModalVisible(true);
    };


    const resultHandle = (birim) => {
        setModalVisible(false);

        if (!selectedReportType) return; // Güvenlik için

        // Örneğin: hem rapor tipi hem para birimi ile yönlendirme yap
        if (selectedReportType === "Gunluk") {
            navigation.navigate("Tahsilat Raporu - Bugün", { birim });
        } else if (selectedReportType === "Haftalik") {
            navigation.navigate("Tahsilat Raporu - Son 7 Gün", { birim });
        } else if (selectedReportType === "28Gün") {
            navigation.navigate("Tahsilat Raporu - Son 28 Gün", { birim });
        }else if (selectedReportType === "3Ay") {
            navigation.navigate("Tahsilat Raporu - Son 3 Ay", { birim});
        }else if (selectedReportType === "6Ay") {
            navigation.navigate("Tahsilat Raporu - Son 6 Ay", { birim});
        }else if (selectedReportType === "Senelik") {
            navigation.navigate("Tahsilat Raporu - Son 1 Sene", { birim});
        }else if (selectedReportType === "Ozel") {
            navigation.navigate("Özel Tarih - Tahsilat", { birim});
        }
    };


    return(
        <>
            <ScrollView style={styles.container}>
                <Text style={styles.title}>TAHSİLAT RAPORU</Text>

                <TouchableOpacity style={styles.selectedContainer} onPress={() => openModalWithReportType("Gunluk")}>
                    <View style={styles.selectedCardContainer}>
                        <MaterialCommunityIcons name="calendar-clock-outline" size={height * 0.04} color="#000" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.selectedTitle}>Bugün</Text>
                        <Text style={styles.selectedText}>Toplam tahsilat ve detaylar</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.selectedContainer} onPress={() => openModalWithReportType("Haftalik")}>
                    <View style={styles.selectedCardContainer}>
                        <MaterialCommunityIcons name="calendar-blank" size={height * 0.04} color="#000" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.selectedTitle}>Son 7 Gün</Text>
                        <Text style={styles.selectedText}>Toplam tahsilat ve grafik analizi</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.selectedContainer} onPress={() => openModalWithReportType("28Gün")}>
                    <View style={styles.selectedCardContainer}>
                        <MaterialCommunityIcons name="calendar-week" size={height * 0.04} color="#000" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.selectedTitle}>Son 28 Gün</Text>
                        <Text style={styles.selectedText}>Toplam tahsilat ve grafik analizi</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.selectedContainer} onPress={() => openModalWithReportType("3Ay")}>
                    <View style={styles.selectedCardContainer}>
                        <MaterialCommunityIcons name="calendar-range" size={height * 0.04} color="#000" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.selectedTitle}>Son 3 Ay</Text>
                        <Text style={styles.selectedText}>Toplam tahsilat ve grafik analizi</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.selectedContainer} onPress={() => openModalWithReportType("6Ay")}>
                    <View style={styles.selectedCardContainer}>
                        <MaterialCommunityIcons name="calendar-outline" size={height * 0.04} color="#000" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.selectedTitle}>Son 6 Ay</Text>
                        <Text style={styles.selectedText}>Toplam tahsilat ve grafik analizi</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.selectedContainer} onPress={() => openModalWithReportType("Senelik")}>
                    <View style={styles.selectedCardContainer}>
                        <MaterialCommunityIcons name="calendar-remove-outline" size={height * 0.04} color="#000" />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.selectedTitle}>Son 1 Sene</Text>
                        <Text style={styles.selectedText}>Toplam tahsilat ve grafik analizi</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.selectedContainer} onPress={() => openModalWithReportType("Ozel")}>
                <View style={styles.selectedCardContainer}>
                    <MaterialCommunityIcons name="calendar-check-outline" size={height * 0.04} color="#000" />
                </View>
                <View style={{ flex: 1 }}>
                    <Text style={styles.selectedTitle}>Özel Tarih Aralığı</Text>
                    <Text style={styles.selectedText}>Tahsilat istatistikleri ve detaylar</Text>
                </View>
                </TouchableOpacity>

            </ScrollView>

            <RaporlarModel
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                resultHandle={resultHandle}
            />

        </>
    )
}

export default  TahsilatlarRaporu;