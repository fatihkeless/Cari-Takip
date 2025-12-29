import React, { useEffect, useState } from "react";
import { Text, View, TouchableOpacity, Image, BackHandler } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from '../styles/OnboardingpageStyles';
import Icon from 'react-native-vector-icons/FontAwesome';
import { colors } from '../styles/colors';

const FirstLoginData = [
  {
    title: "FLEXSOFT CARİ TAKİP UYGULAMASINA HOŞGELDİNİZ!",
    subtitle: "Cari hesap oluşturun, hareketlerini kaydedin ve bakiyelerinizi kolayca takip edin.",
    infoTitle1: "Ücretsiz Başla",
    infoText1: "İlk 25 cari hesap ücretsiz. Hemen kullanmaya başlayın, dilediğiniz zaman arttırabilirsiniz.",
    infoTitle2: "Daha Fazlasıyla Başla",
    infoText2: "25 cari hesaptan fazlasına ihtiyacını varsa, ihtiyacına uygun paket seçeneklerinden birini satın alarak hemen başlıyabilirsiniz.",
    image: null,
    showLogin: true,
  },
  {
    title: "The dashboard for everyday life",
    subtitle: "Picniic helps you and your family tackle everything from what's on for dinner to when's the next football practice, and everything in between.",
    infoTitle1: null,
    infoText1: null,
    infoTitle2: null,
    infoText2: null,
    image: require('../assets/image/1.jpg'),
  },
  {
    title: "Aile Takvimi",
    subtitle: "Tüm aile etkinliklerinizi tek bir yerde yönetin.",
    infoTitle1: null,
    infoText1: null,
    infoTitle2: null,
    infoText2: null,
    image: require('../assets/image/2.jpg'),
  },
  {
    title: "Görevler ve Listeler",
    subtitle: "Alışveriş ve yapılacaklar listelerinizi paylaşın.",
    infoTitle1: null,
    infoText1: null,
    infoTitle2: null,
    infoText2: null,
    image: require('../assets/image/3.jpg'),
  },
  {
    title: "Güvenli Bilgi Deposu",
    subtitle: "Önemli aile bilgilerinizi güvenle saklayın.",
    infoTitle1: null,
    infoText1: null,
    infoTitle2: null,
    infoText2: null,
    image: require('../assets/image/1.jpg'),
  },
];

const FirstLogin = () => {
  const navigation = useNavigation();
  const [page, setPage] = useState(0);
  



  const isFirst = page === 0;
  const isLast = page === FirstLoginData.length - 1;
  const { title, subtitle,infoTitle1, infoTitle2 , infoText1, infoText2, image, showLogin } = FirstLoginData[page];

  return (
    <View style={styles.container}>

      
      <View style={styles.topContainer}>
      
      
        <View style={styles.imageContainer}/>
        
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        
        
        {infoTitle1 && infoText1 && (
          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>{infoTitle1}</Text>
            
            <View style={styles.infoRow}>
              <Icon name="check" size={28} color={colors.text} />
              <Text style={styles.infoText}>{infoText1}</Text>
            </View>
          </View>
        )}
        {infoTitle2 && infoText2 && (
          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>{infoTitle2}</Text>
            
            <View style={styles.infoRow}>
              <Icon name="check" size={28} color={colors.text} />
              <Text style={styles.infoText}>{infoText2}</Text>
            </View>
        </View>
        )}
      </View>

      <View style={styles.bottomButtonContainer}>
        
        <TouchableOpacity style={styles.buttonOutline} onPress={() => navigation.navigate("Giriş Yap")}>
          <Text style={styles.buttonOutlineText}>Zaten hesabım var, Giriş Yap</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonOutline} onPress={() => navigation.navigate("Kayıt Ol")}>
          <Text style={styles.buttonOutlineText}>Hesabım yok, Kayıt Ol</Text>
        </TouchableOpacity>
        
      </View>
    </View>
  );
};

export default FirstLogin;