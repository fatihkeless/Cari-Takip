import AsyncStorage from '@react-native-async-storage/async-storage';

export const storeToken = async (token) => {
    try {
      await AsyncStorage.setItem('token', token);
    } catch (error) {
      console.log('AsyncStorage kaydetme hatası: ' + error.message);
    }
  }
  
  // token'i AsyncStorage'den okuyan fonksiyon
export  const getToken = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      console.log("token:",token)
      return token;
    } catch (error) {
      console.log("token yok")
    }
  }
export const deleteToken = async ()=> {
    try {
      await AsyncStorage.removeItem('token');
    } catch (error) {
      console.log('AsyncStorage silme hatası: ' + error.message);
    }
  }

// first_login değerini kaydetme fonksiyonu
export const storeFirstLogin = async (value) => {
  try {
    await AsyncStorage.setItem('first_login', JSON.stringify(value));
  } catch (error) {
    console.log('AsyncStorage first_login kaydetme hatası: ' + error.message);
  }
}

// first_login değerini okuma fonksiyonu
export const getFirstLogin = async () => {
  try {
    const firstLogin = await AsyncStorage.getItem('first_login');
    return firstLogin ? JSON.parse(firstLogin) : null;
  } catch (error) {
    console.log('first_login okuma hatası: ' + error.message);
    return null;
  }
}

// first_login değerini silme fonksiyonu
export const deleteFirstLogin = async () => {
  try {
    await AsyncStorage.removeItem('first_login');
  } catch (error) {
    console.log('AsyncStorage first_login silme hatası: ' + error.message);
  }
}