import React from 'react';
import { View, Text, TouchableOpacity,Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import styles from '../styles/AltBarStyles';
import { colors } from '../styles/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';


const { height } = Dimensions.get('window');

const AltBar = ({ currentRoute }) => {
  const navigation = useNavigation();

  const navigateToScreen = (screenName, params = {}) => {
    navigation.navigate(screenName, params);
  };

  const getIconColor = (screenName) => {
    return currentRoute === screenName ? colors.uygulamaRengi : colors.icon;
  };

  const getTextColor = (screenName) => {
    return currentRoute === screenName ? colors.uygulamaRengi : colors.icon;
  };

  // Ekran ismine göre ikon belirleyici
  const screenIcons = {
    'Ana Sayfa': 'home-outline',
    'Cari Liste': 'people-outline',
    'Hareketler': 'swap-horizontal-outline',
    'Hatırlatıcılar': 'notifications-outline',
  };

  return (
    
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.bottomBar}>
        {Object.keys(screenIcons).map((screen) => (
          <TouchableOpacity
            key={screen}
            onPress={() => navigateToScreen(screen)}
            style={styles.button}
          >
            <Icon
              name={screenIcons[screen]}
              size={colors.iconHeight}
              color={getIconColor(screen)}
            />
             <Text style={[styles.label, { color: getTextColor(screen) }]}>{screen}</Text>
           
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

export default AltBar;
