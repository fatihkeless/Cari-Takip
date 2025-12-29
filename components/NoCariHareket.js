import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { colors } from '../styles/colors';

const { height } = Dimensions.get('window');

const NoCariHareket = () => {
  return (
    <View style={styles.container}>
      <Icon name="exchange" size={height * 0.05} color={colors.uygulamaRengiDisabled} style={styles.icon} />
      <Text style={styles.text}>Henüz bir hareket oluşturulmamıştır.</Text>


    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: colors.mainPadingHorizantal,
    paddingHorizontal: colors.mainPadingHorizantal,
    marginHorizontal: colors.mainPadingHorizantal,
    borderTopWidth: colors.borderWidth,
    borderTopColor: colors.border,
    marginTop:colors.mainPadingHorizantal
  },
  icon: {
    marginBottom: colors.mainPadingHorizantal/2,
  },
  text: {
    fontSize:colors.fontSizeText,
    color:colors.thirdText,
    textAlign:'center',
    lineHeight:colors.lineHeight
  },
});

export default NoCariHareket;