import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Animated, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';
import { colors } from '../styles/colors';

const { height } = Dimensions.get('window');

const AppSplashScreen = () => {
  const navigation = useNavigation();
  const loginStatus = useSelector((state) => state.login.success);
  const isTokenChecked = useSelector((state) => state.login.isTokenChecked);

  const fullText = 'Flexsoft Cari Takip';
  const [animations, setAnimations] = useState([]);

  useEffect(() => {
    
    const anims = fullText.split('').map(() => new Animated.Value(0));
    setAnimations(anims);

    anims.forEach((anim, index) => {
      Animated.timing(anim, {
        toValue: 1,
        duration: 400,
        delay: index * 60, // harf harf gecikme
        useNativeDriver: true,
      }).start();
    });

  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isTokenChecked) return;
      if (loginStatus) {
        navigation.replace('Ana Sayfa');
      } else {
        navigation.replace('FirstPage');
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigation, loginStatus, isTokenChecked]);

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        {fullText.split('').map((char, index) => (
          <Animated.Text
            key={index}
            style={[
              styles.text,
              {
                opacity: animations[index] || 0,
                transform: [
                  {
                    translateY: animations[index]
                      ? animations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [-10, 0], // yukarıdan aşağı animasyon
                        })
                      : 0,
                  },
                  {
                    scale: animations[index]
                      ? animations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.8, 1],
                        })
                      : 1,
                  },
                ],
              },
            ]}
          >
            {char === ' ' ? '\u00A0' : char}
          </Animated.Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  textContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  text: {
    fontSize: height * 0.0325,
    fontWeight: '800',
    color: colors.uygulamaRengi,
  },
});

export default AppSplashScreen;


