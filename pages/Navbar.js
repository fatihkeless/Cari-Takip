import React from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet,Dimensions,ScrollView } from 'react-native';
import { colors } from '../styles/colors';
import Icon from 'react-native-vector-icons/Ionicons';
import VektorIcons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';


const { height } = Dimensions.get('window');

const Navbar = ({navigation }) => {
    const menuItems = [
        { id: 1, title: 'Profilim', icon: 'person-outline', route: 'Profilim' },
        { id: 2, title: 'Cari Hesap Hakkı Satın Al', icon: 'cart-outline', route: 'Satın Al' },
        { id: 3, title: 'Bakiyeler', icon: 'wallet-outline', route: 'Bakiyeler' },
        { id: 4, title: 'Raporlar', icon: 'bar-chart-outline', route: 'Raporlar' },
        { id: 5, title: 'Tahsilat Raporu', icon: 'trending-up-outline', route: 'Tahsilat Raporu' },
        { id: 6, title: 'Ödeme Raporu', icon: 'trending-down-outline', route: 'Ödeme Raporu' },
        { id: 7, title: 'Bildirimler', icon: 'notifications-outline', route: 'Bildirimler' },
        { id: 8, title: 'Hakkında', icon: 'information-circle-outline', route: 'Hakkında' },
        { id: 9, title: 'Bize Ulaşın', icon: 'chatbox-ellipses-outline', route: 'Bize Ulaşın' },
        { id: 10, title: 'Çıkış Yap', icon: 'exit-outline', route: 'Çıkış Yap' },
    ];



const handleMenuPress = (route) => {

    navigation.navigate(route);
};


    return (
            <SafeAreaView style={styles.safeArea}>
            <View style={styles.modalContainer}>
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: height * 0.075 }} style={styles.modalContent}>
                    <View style={styles.header}>
                        <TouchableOpacity onPress={()=>navigation.goBack()} style={styles.closeContainer}>
                            <Icon name="close-outline" size={colors.iconHeight} color={colors.text} />
                        </TouchableOpacity>
                        <Text style={styles.headerText}>FLEXSOFT CARİ TAKİP</Text>
                        <View style={styles.placeholder} />
                    </View>

                    <View style={styles.menuContainer}>
                        {menuItems.map((item) => (
                            <TouchableOpacity
                                key={item.id}
                                style={styles.menuItem}
                                onPress={() => handleMenuPress(item.route)}
                            >
                                <View style={{ flexDirection: 'row' }}>
                                    <Icon name={item.icon} size={colors.iconHeight} color={colors.text} />
                                    <Text style={styles.menuText}>{item.title}</Text>
                                </View>
                                <VektorIcons name="chevron-forward-outline" size={height * 0.0225} color="#9E9E9E" />

                            </TouchableOpacity>
                        ))}
                    </View>
                    

                </ScrollView>
            </View>
            </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.white,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: colors.white,
        padding: colors.mainPadingHorizantal,
    },
    modalContent: {
        flex: 1,
        backgroundColor: colors.white,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom:colors.mainPadingHorizantal
    },
    closeContainer: {
        backgroundColor: '#E0E0E0',
        width: height*0.035,
        height: height*0.035,
        borderRadius: height*0.03,
        justifyContent: 'center',
        alignItems: 'center',
    },

    headerText: {
        fontWeight: '900',
        color: colors.text,
        fontSize: colors.fontSizeText,
    },
    placeholder: {
        width: height*0.03,
    },
    menuContainer: {
        flex: 1,

    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: colors.mainPadingHorizantal,
        borderBottomWidth:colors.borderWidth/2,
        borderBottomColor:"#E0E0E0",
        justifyContent:'space-between'
    },
    menuText: {
        fontSize: colors.fontSizeText,
        color: colors.text,
        marginLeft: colors.mainPadingHorizantal,
    },
    logoContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: colors.mainPadingVertical * 2,
    },
});

export default Navbar; 