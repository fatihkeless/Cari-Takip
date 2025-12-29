import React, { useState, useEffect } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useNavigation } from '@react-navigation/native';
import styles from '../styles/OzelTarihStyles';
import { colors } from '../styles/colors';
import AlertModal from '../components/AlertModal';

const OzelTarih = ({ route }) => {
  const { birim } = route.params;
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const navigation = useNavigation();

  const showAlert = (title, message) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setTimeout(() => {
      setAlertVisible(true);
    }, 400);
  };

  useEffect(() => {
    if (startDate && endDate) {
      setIsButtonDisabled(false);
    } else {
      setIsButtonDisabled(true);
    }
  }, [startDate, endDate]);

  // Başlangıç tarih seçici açma fonksiyonu
  const openStartDatePicker = () => {
    console.log('Başlangıç tarihi picker açılıyor...'); // Debug için
    setShowStartDatePicker(true);
  };

  // Bitiş tarih seçici açma fonksiyonu
  const openEndDatePicker = () => {
    console.log('Bitiş tarihi picker açılıyor...'); // Debug için
    setShowEndDatePicker(true);
  };

  const handleConfirmStartDate = (date) => {
    console.log('Başlangıç tarihi seçildi:', date); // Debug için
    const selectedStart = date.toLocaleDateString('tr-TR');
    setStartDate(selectedStart);

    // Eğer bitiş tarihi daha önce seçildiyse ve geçersiz hale geldiyse kontrol edelim
    if (endDate) {
      const start = new Date(selectedStart.split('.').reverse().join('-'));
      const end = new Date(endDate.split('.').reverse().join('-'));
      if (end < start) {
        showAlert(
            'Geçersiz Tarih',
            'Seçtiğiniz başlangıç tarihi, bitiş tarihinden sonra olamaz. Lütfen geçerli bir tarih aralığı belirleyerek tekrar deneyin.'
        );
        setStartDate('');
      }
    }

    setShowStartDatePicker(false);
  };

  const handleConfirmEndDate = (date) => {
    console.log('Bitiş tarihi seçildi:', date); // Debug için
    const selectedEnd = date.toLocaleDateString('tr-TR');

    if (startDate) {
      const start = new Date(startDate.split('.').reverse().join('-'));
      const end = new Date(selectedEnd.split('.').reverse().join('-'));

      if (end < start) {
        showAlert(
            'Geçersiz Tarih',
            'Seçtiğiniz bitiş tarihi, başlangıç tarihinden önce olamaz. Lütfen geçerli bir tarih aralığı belirleyerek tekrar deneyin.'
          );
        setShowEndDatePicker(false);
        setEndDate('');
        return;
      }
    }

    setEndDate(selectedEnd);
    setShowEndDatePicker(false);
  };

  const handleLogin = () => {
    if (startDate && endDate) {
      navigation.navigate("Tahsilat Raporu - Özel Tarih", { birim, startDate, endDate });
    }
  };

  return (
    <View style={styles.pageContainer}>
      {/* İçerik Bölümü */}
      <View style={styles.contentContainer}>
        <Text style={styles.title}>ÖZEL TARİH ARALIĞI</Text>

        <Text style={styles.text}>
          Tahsilat istatistiklerinize erişmek için lütfen bir başlangıç tarihi ve bir bitiş tarihi seçin.
        </Text>

        {/* Başlangıç Tarihi Seçici */}
        <TouchableOpacity 
          onPress={openStartDatePicker}
          activeOpacity={0.7}
          style={styles.input}
        >
          <Text style={startDate ? styles.inputText : styles.inputPlaceholderText}>
            {startDate || 'Başlangıç Tarihi'}
          </Text>
        </TouchableOpacity>

        {/* Bitiş Tarihi Seçici */}
        <TouchableOpacity 
          onPress={openEndDatePicker}
          activeOpacity={0.7}
          style={styles.input}
        >
          <Text style={endDate ? styles.inputText : styles.inputPlaceholderText}>
            {endDate || 'Bitiş Tarihi'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Buton Bölümü */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={[styles.button, isButtonDisabled && styles.disabledButton]}
          onPress={handleLogin}
          disabled={isButtonDisabled}
        >
          <Text style={styles.buttonText}>İleri</Text>
        </TouchableOpacity>
      </View>

      {/* Başlangıç Tarihi Picker */}
      <DateTimePickerModal
        isVisible={showStartDatePicker}
        mode="date"
        onConfirm={handleConfirmStartDate}
        onCancel={() => {
          console.log('Başlangıç tarihi picker iptal edildi'); // Debug için
          setShowStartDatePicker(false);
        }}
        locale="tr-TR"
        headerTextIOS="Başlangıç Tarihi Seçin"
        confirmTextIOS="Seç"
        cancelTextIOS="İptal"
        display="spinner" // iOS'ta daha iyi çalışır
      />

      {/* Bitiş Tarihi Picker */}
      <DateTimePickerModal
        isVisible={showEndDatePicker}
        mode="date"
        onConfirm={handleConfirmEndDate}
        onCancel={() => {
          console.log('Bitiş tarihi picker iptal edildi'); // Debug için
          setShowEndDatePicker(false);
        }}
        locale="tr-TR"
        headerTextIOS="Bitiş Tarihi Seçin"
        confirmTextIOS="Seç"
        cancelTextIOS="İptal"
        display="spinner" // iOS'ta daha iyi çalışır
      />

      {/* Uyarı Modalı */}
      <AlertModal
        isVisible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        onClose={() => setAlertVisible(false)}
      />
    </View>
  );
};

export default OzelTarih;