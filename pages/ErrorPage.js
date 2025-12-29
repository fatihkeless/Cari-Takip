import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../styles/colors';
import Icon from 'react-native-vector-icons/FontAwesome';
import { setUser, userLoggedOut } from '../context/features/user/userSlice';
import { loginSuccess, logout } from '../context/features/auth/loginSlice';
import { API_ROUTES } from '../utils/constant';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { CommonActions } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';


const { height } = Dimensions.get('window');

const ErrorPage = ({ route }) => {
  const { errorMessage } = route.params;
  const [retryError, setRetryError] = useState(errorMessage);
  const [isRetrying, setIsRetrying] = useState(false);

  const navigation = useNavigation();
  const dispatch = useDispatch();

  useFocusEffect(
  React.useCallback(() => {
    const onBackPress = () => {
      return true; // hiçbir şey yapma → geri gitmeyi engeller
    };

    BackHandler.addEventListener('hardwareBackPress', onBackPress);

    return () =>
      BackHandler.removeEventListener('hardwareBackPress', onBackPress);
  }, [])
);

  async function getUser() {
    try {
      const res = await axios.get(API_ROUTES.GET_USER);
      dispatch(loginSuccess());
      dispatch(setUser(res.data));
      navigation.reset({
        index: 0,
        routes: [{ name: "Ana Sayfa" }],
      });
    } catch (err) {
      setRetryError(errorMessage
      );
    } finally {
      setIsRetrying(false);
    }
  }

  async function token() {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Token ${token}`;
      getUser();
    } else {
      navigation.replace("FirstPage");
      setIsRetrying(false);
    }
  }

  const handleRetry = () => {
    setIsRetrying(true);
    setRetryError(null);

    const state = navigation.getState();
    const previousRoute = state.routes[state.index - 1];
    const previousPageName = previousRoute?.name;

    if (previousPageName) {
      if (previousPageName === "AppSplashScreen") {
        token();
      } else {
        if (previousPageName === "Giriş Yap" || previousPageName === "Register" || previousPageName === "Sıfırlama" || previousPageName === "Onaylama"){
          navigation.dispatch(state => {
            const filteredRoutes = state.routes.filter(r => r.name !== 'ErrorPage');
            return CommonActions.reset({
              ...state,
              routes: filteredRoutes,
              index: filteredRoutes.length - 1,
            });
          });

          // Önceki sayfaya benzersiz key ile navigate et
          navigation.navigate(previousPageName)

        }else{
          navigation.reset({
            index: 0,
            routes: [{ name: "Ana Sayfa" }],
          });
        }

        setIsRetrying(false);
      }
    } else {
      setIsRetrying(false);
    }
  };

return (
    <View style={styles.container}>
      {isRetrying ? (
        <ActivityIndicator size="large" color={colors.uygulamaRengi} />
      ) : (
        <>
          <Icon
            name="exclamation-triangle"
            size={height * 0.1}
            color={colors.uygulamaRengi}
          />
          <Text style={styles.title}>Bir Hata Oluştu!</Text>
          {retryError && (
            <Text style={styles.errorText}>{retryError}</Text>
          )}
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Tekrar Dene</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.MainContainerBackground,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    paddingHorizontal: 30,
  },
  title: {
    fontSize: colors.fontSizeTextMaxi,
    color: colors.uygulamaRengi,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },
  errorText: {
    fontSize: colors.fontSizeText,
    color: colors.text,
    textAlign: 'center',
    marginBottom: colors.mainPadingHorizantal,
    paddingHorizontal: colors.mainPadingHorizantal,
    lineHeight: colors.lineHeight,
  },
  retryButton: {
    backgroundColor: colors.uygulamaRengi,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  retryButtonText: {
    color: colors.secondText,
    fontSize: colors.fontSizeText,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default ErrorPage;
