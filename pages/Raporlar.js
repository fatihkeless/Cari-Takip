import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, TouchableWithoutFeedback,Dimensions } from 'react-native';
import { styles } from '../styles/RaporlarStyles';
import { colors } from '../styles/colors';
import VektorIcons from 'react-native-vector-icons/Ionicons';
import RaporlarModel from '../components/RaporlarModel';

const Raporlar = ({ navigation }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedNumber, setSelectedNumber] = useState(1)

    const { height } = Dimensions.get('window');


    const raporItems = [
    { id: 1, title: 'Tahsil Edilmemiş Alacak Tutarı En Yüksek Cariler' },
    { id: 2, title: 'Ödemesi Yapılmamış Borç Tutarı En Yüksek Cariler' },
    { id: 3, title: 'En Çok Tahsilat Yapılan Cariler' },
    { id: 4, title: 'En Az Tahsilat Yapılan Cariler' },
    { id: 5, title: 'En Çok Ödeme Yapılan Cariler' },
    { id: 6, title: 'En Az Ödeme Yapılan Cariler' },
    { id: 7, title: 'En Çok İşlem Yapılan Cariler' },
    { id: 8, title: 'En Az İşlem Yapılan Cariler' },
    ]

    const handleRaporPress = (id) => {
        const selectedItem = raporItems.find(item => item.id === id);
        if (id === 7 || id === 8) {
            navigation.navigate('Sonuçlar', {
                numara: id,
                
                title: selectedItem?.title || ''
            });
        } else {
            setSelectedNumber(id);
            setModalVisible(true);
        }
    };

    

    const resultHandle = (birim) =>{
        const selectedItem = raporItems.find(item => item.id === selectedNumber);
        navigation.navigate('Sonuçlar', {
            numara: selectedNumber,
            birim,
            title: selectedItem?.title || ''
        })
    }  


    return (
        <View style={styles.container}>
            <Text style={styles.title}>RAPORLAR</Text>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: height * 0.075 }}>
                {raporItems.map((item) => (
                    <TouchableOpacity
                        key={item.id}
                        style={styles.raporItem}
                        onPress={() => handleRaporPress(item.id)}
                    >
                        <View style={styles.firstContainer}>
                            <View style={styles.raporContent}>
                                <Text style={styles.raporText}>{item.title}</Text>
                            </View>
                        </View>
                        <View style={styles.iconContainer}>
                            <VektorIcons name="chevron-forward-outline" size={height * 0.0225} color={colors.thirdText} />
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>


            <RaporlarModel
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                resultHandle={resultHandle}
            />
        </View>
    );
};

export default Raporlar; 