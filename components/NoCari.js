import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { colors } from '../styles/colors';


const { height } = Dimensions.get('window');

const NoCari = () => {
  return (
    <View style={styles.container}>
      <Icon name="users" size={height*0.0625} color={colors.uygulamaRengiDisabled} style={styles.icon} />
      <Text style={styles.resTitle}>Veri bulunmamaktadır</Text>
      <Text style={styles.text}>Sistemde kayıtlı bir cari hesap bulunmamaktadır. Yeni bir cari hesap oluşturarak başlayabilirsiniz.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap:colors.mainPadingHorizantal/2,
    marginTop: colors.mainPadingVertical,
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

export default NoCari;
