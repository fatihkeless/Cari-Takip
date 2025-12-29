import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../styles/colors';

const { height, width } = Dimensions.get('window');

const NotificationInfoModal = ({ visible, onClose }) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Ionicons
            name="notifications-outline"
            size={height * 0.0625}
            color={colors.uygulamaRengi}
            style={styles.icon}
          />

          <Text style={styles.title}>Bildirimlerin Sorunsuz Çalışması İçin</Text>

          <View style={styles.messageContainer}>
            <Text style={styles.message}>
              Bazı Android cihazlarda pil tasarrufu veya arka planda çalışma
              kısıtlamaları nedeniyle bildirimler zamanında iletilemeyebilir.
            </Text>

            <Text style={styles.message}>
              Bildirimlerin kesintisiz çalışabilmesi için Ayarlar &gt; Uygulamalar &gt; Flexsoft Cari Takip bölümüne girerek,{' '}
              <Text style={styles.bold}>"Pil Tasarrufu: Kısıtlama yok"</Text> veya{' '}
              <Text style={styles.bold}>"Arka planda çalışmaya izin ver"</Text> ayarını etkinleştirin.
            </Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Tamam</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)', // Ekranı hafif karartır
    justifyContent: 'flex-end', // Modalı ekranın altına sabitler
    alignItems: 'center', // Modal kutuyu X ekseninde ortalar
    paddingBottom: colors.mainPadingHorizantal, // Alttan boşluk
  },
  modal: {
    width: width * 0.9,
    backgroundColor: '#fff',
    borderRadius: height * 0.024,
    padding: colors.mainPadingHorizantal * 1.2,
    alignItems: 'center',

    // Gölge (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 }, // Yukarı doğru gölge
    shadowOpacity: 0.3,
    shadowRadius: 6,

    // Gölge (Android)
    elevation: 10,
  },
  icon: {
    marginBottom: colors.mainPadingHorizantal,
  },
  title: {
    fontSize: colors.fontSizeTextMaxi,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: colors.mainPadingHorizantal,
  },
  messageContainer: {
    flexDirection: 'column',
    gap: colors.mainPadingHorizantal,
    marginBottom: colors.mainPadingHorizantal * 2,
  },
  message: {
    fontSize: colors.fontSizeText,
    color: colors.text,
    textAlign: 'left',
    lineHeight: colors.lineHeight,
  },
  bold: {
    fontWeight: 'bold',
    color: colors.text,
  },
  button: {
    backgroundColor: colors.uygulamaRengi,
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.2,
    borderRadius: height * 0.012,
    marginTop: colors.mainPadingHorizantal / 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: colors.fontSizeText,
  },
});

export default NotificationInfoModal;


