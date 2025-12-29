import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // Import Ionicons
import styles from '../styles/UstBarStyles';
import { colors } from '../styles/colors'; // Adjust the import path as necessary
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native'; // Import useNavigation from React Navigation
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';


const UstBar = ({ showBars, currentRoute }) => {
  const user = useSelector((state) => state.user);
  const navigation = useNavigation(); // Initialize navigation

  
  const hiddenRoutes = ['AppSplashScreen', 'ErrorPage', 'FirstPage', 'OnboardingFlow', 'Navbar'];

  // ✅ Route henüz tanımsızsa bileşeni hiç render etme
  if (!currentRoute || hiddenRoutes.includes(currentRoute)) return null;



  // Determine what text to display based on currentRoute
  const displayText = ['Ana Sayfa', 'Cari Liste', 'Hareketler', 'Hatırlatıcılar'].includes(currentRoute)
  ? 'Flexsoft Cari Takip'
  : currentRoute;



  const navigatorHandle = () => {
    if (currentRoute === 'Bildirimler' && !navigation.canGoBack()) {
      navigation.navigate('Ana Sayfa');
    } else {
      navigation.goBack();
    }
  };

  const handleProfilePress = () =>{
    navigation.navigate('Giriş Yap')
  }

    // Navbar sayfasındaysa hiçbir şey gösterme


  return (
    <>
    {showBars ? (
    <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
        
        
      <View style={styles.headerIcon}>
          {user.id ? (
            <TouchableOpacity onPress={()=>navigation.navigate('Navbar')}>
              <Icon 
                name="menu-outline" 
                size={28} 
                color={colors.icon} 
                style={styles.personIcon}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleProfilePress}>
              <Icon 
                name="person-circle-outline" 
                size={28} 
                color={colors.icon} 
                style={styles.personIcon}
              />
            </TouchableOpacity>
          )}
        </View>


      
      <View style={styles.headerContent}>
      
        <Text style={styles.headerText}>{displayText}</Text>
      </View>
      </View>
    </SafeAreaView>
    ) : (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
      <View style={styles.headerIcon}>
      <TouchableOpacity onPress={navigatorHandle}>
        <Icon name="arrow-back" size={colors.iconHeight} color={colors.icon} />
      </TouchableOpacity>
      </View>
      <View style={styles.headerContent}>
       <Text style={styles.headerText}>{displayText}</Text> 
      </View>
      </View>
    </SafeAreaView>
  )}

  </>
  );
  
};

export default UstBar;


