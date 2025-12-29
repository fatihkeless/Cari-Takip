import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { colors } from '../styles/colors';
import { useNavigation } from '@react-navigation/native';

const { height } = Dimensions.get('window');
const NoNotifications = () => {
  const navigation = useNavigation()
  return (
      <View style={styles.container}>
        <Icon name="bell" size={height*0.0625} color={colors.uygulamaRengiDisabled} style={styles.icon} />
        <Text style={styles.resTitle}>Veri bulunmamaktadır</Text>
        <Text style={styles.text}>Henüz sistem üzerinde tanımlı bir bildirim oluşturulmamıştır.</Text>
      </View>
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      gap:colors.mainPadingHorizantal/2,
      marginTop:colors.mainPadingHorizantal,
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
    addBox: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 16,
      paddingVertical: 8,
      paddingHorizontal: 16,
      backgroundColor: colors.uygulamaRengi,
      marginTop: 10,
    },
    addText: {
      color: colors.white,
      fontSize: colors.fontSizeText,
      marginLeft: 8,
    },
  });

export default NoNotifications;
