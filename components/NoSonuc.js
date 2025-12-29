import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // Ionicons import edildi
import Icon2 from 'react-native-vector-icons/FontAwesome';
import { colors } from '../styles/colors';
import { useNavigation } from '@react-navigation/native';

const { height } = Dimensions.get('window');

const NoSonuc = () => {

  return (
    <View style={styles.container}>
      <Icon name="document-text-outline" size={height*0.0625} color={colors.uygulamaRengiDisabled} style={styles.icon} />
      <Text style={styles.resTitle}>Veri bulunmamaktadır</Text>
      <Text style={styles.text}>Bu rapor için listelenecek herhangi bir kayıt bulunmamaktadır.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    gap:colors.mainPadingHorizantal/2,
  },
  icon: {

  },
  resTitle:{
    fontSize:colors.fontSizeText,
    color:colors.text,
    fontWeight:'bold',
    textAlign:'center',
  },
  text: {
    fontSize:colors.fontSizeText,
    color:colors.thirdText,
    textAlign:'center',
    lineHeight:colors.lineHeight
  },
});


export default NoSonuc;
