import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator, Modal,ScrollView} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../styles/colors';
import { submitCreate } from '../context/features/auth/loginSlice';
import RegisterHeader from '../components/RegisterHeader';
import styles from '../styles/RegisterStyle';
import Icon from 'react-native-vector-icons/FontAwesome'; // Import FontAwesome icons
import { SafeAreaView } from 'react-native-safe-area-context';
// import { SafeAreaView } from 'react-native';



const MAX_LENGTH = 30; // Maximum character limit for firstName and lastName

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const [modalVisible,setModalVisible] = useState(false)
  const [check,setCheck] =useState(false)

  const [rizaModelVisible,setRizeModelVisible] = useState(false)

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.login.loading);
  const loginStatus = useSelector((state) => state.login.success);

  const handleRegister = () => {
    const newErrors = {};

    // Validate firstName and lastName length
    if (!firstName) {
      newErrors.firstName = 'İsim gerekli!';
    } else if (firstName.length > MAX_LENGTH) {
      newErrors.firstName = `İsim ${MAX_LENGTH} karakterden uzun olamaz!`;
    }

    if (!lastName) {
      newErrors.lastName = 'Soyisim gerekli!';
    } else if (lastName.length > MAX_LENGTH) {
      newErrors.lastName = `Soyisim ${MAX_LENGTH} karakterden uzun olamaz!`;
    }

    if (!email) newErrors.email = 'Email gerekli!';
    if (!password) newErrors.password = 'Şifre gerekli!';

    // If there are errors, set them and stop the function
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // If no errors, proceed with the registration request
    dispatch(submitCreate(email, password, firstName, lastName));
  };

  useEffect(() => {
    if (loginStatus) {
      navigation.reset({
        index: 0,
        routes: [{ name: "OnboardingFlow" }],
      });
    }
  }, [loginStatus, navigation]);

  return (
    <View style={styles.pageContainer}>
      {/* <RegisterHeader /> */}
      <View style={styles.container}>
        <Text style={styles.title}>KAYIT OL</Text>

        <TextInput
          style={[styles.input, errors.firstName && styles.inputError]}
          placeholder="İsim"
          onChangeText={(text) => {
            setFirstName(text);
            if (text) setErrors((prev) => ({ ...prev, firstName: '' }));
          }}
          value={firstName}
          autoCapitalize="words"
          placeholderTextColor={colors.text}
        />
        {errors.firstName && <Text style={styles.errorText}>{errors.firstName}</Text>}

        <TextInput
          style={[styles.input, errors.lastName && styles.inputError]}
          placeholder="Soyisim"
          onChangeText={(text) => {
            setLastName(text);
            if (text) setErrors((prev) => ({ ...prev, lastName: '' }));
          }}
          value={lastName}
          autoCapitalize="words"
          placeholderTextColor={colors.text}
        />
        {errors.lastName && <Text style={styles.errorText}>{errors.lastName}</Text>}

        <TextInput
          style={[styles.input, errors.email && styles.inputError]}
          placeholder="Email"
          onChangeText={(text) => {
            setEmail(text);
            if (text) setErrors((prev) => ({ ...prev, email: '' }));
          }}
          value={email}
          autoCapitalize="none"
          placeholderTextColor={colors.text}
          keyboardType="email-address"
        />
        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

        <View style={[styles.passwordContainer, errors.password && styles.inputError]}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Şifre"
            onChangeText={(text) => {
              setPassword(text);
              if (text) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            value={password}
            secureTextEntry={!showPassword}
            placeholderTextColor={colors.text}
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Icon
              name={showPassword ? 'eye' : 'eye-slash'}
              size={colors.iconHeight}
              color={colors.uygulamaRengi}
            />
          </TouchableOpacity>
        </View>
        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

        {loading ? (
          <TouchableOpacity style={styles.button} disabled={true}>
            <ActivityIndicator size="small" color={colors.loadingColor} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Kayıt Ol</Text>
          </TouchableOpacity>
        )}

        <View style={styles.sozlesmeContainer}>
          <Text style={styles.sozlesmeText}>
            Kayıt olarak,{' '}
            <Text style={styles.sozlesmeTextTik} onPress={() => setModalVisible(true)}>
              Kullanıcı Sözleşmesi
            </Text>
            'ni ve{' '}
            <Text style={styles.sozlesmeTextTik} onPress={() => setRizeModelVisible(true)}>
              Açık Rıza Metni
            </Text>
            'ni okuduğumu ve kabul ettiğimi beyan ederim.
          </Text>
        </View>

      </View>



      <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
      >
          <View style={styles.modalView}>
            <SafeAreaView style={styles.safeArea}>
              <Text style={styles.modalHeader}>Kullanıcı Sözleşmesi</Text>
              
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.modalText}>
                  <Text style={styles.modalTextBold}>1. Giriş</Text>{"\n"}
                  Bu gizlilik politikası, Flexsoft Cari Takip Uygulaması (“Uygulama”) ile uygulamayı kullanan kullanıcı (“Kullanıcı”) arasında akdedilmiştir. Kullanıcı, Uygulama’yı kullanarak bu gizlilik politikasını kabul etmiş sayılacaktır.{"\n\n"}

                  Bu gizlilik politikası kapsamında, kullanıcılarımızdan toplanan bilgilerin hangi amaçlarla işlendiği, nasıl korunduğu ve kullanıcı haklarının neler olduğu açıklanmaktadır. Flexsoft, kullanıcı gizliliğini ve veri güvenliğini önemsemekte ve bu doğrultuda yasal sorumluluklarını yerine getirmektedir.{"\n\n"}

                  <Text style={styles.modalTextBold}>2. Toplanan Veriler</Text>{"\n"}
                  Uygulama kapsamında kullanıcıdan ad, soyad, e-posta adresi ve şifre bilgisi alınmaktadır. Ayrıca kullanıcı tarafından oluşturulan cari hesaplar, cari hareketler (alacak, borç, ödeme, tahsilat), hatırlatıcılar ve bildirim bilgileri kaydedilmektedir. Her kullanıcıya tanımlanan cari hak verisi de uygulama içi işlemler doğrultusunda kaydedilmekte ve yönetilmektedir.{"\n\n"}

                  <Text style={styles.modalTextBold}>3. Verilerin Kullanım Amaçları</Text>{"\n"}
                  Toplanan veriler; kullanıcı girişi ve kimlik doğrulama, cari hesapların ve hareketlerin oluşturulması ve listelenmesi, bakiye hesaplamaları, hatırlatıcı tanımlama ve bildirim gönderimi ile listeleme, cari hak yönetimi ve çeşitli raporlama işlemleri amacıyla kullanılmaktadır.{"\n\n"}

                  <Text style={styles.modalTextBold}>4. Hatırlatıcılar ve Bildirimler</Text>{"\n"}
                  Kullanıcı, cari hareketlere bağlı olarak hatırlatıcılar oluşturabilir. Belirtilen tarih ve saatte, cihazda bildirim izni verilmişse, kullanıcıya hatırlatma bildirimi gönderilir. Bildirimlerin çalışabilmesi için kullanıcıdan açık izin alınır. Kullanıcı bu izni cihaz ayarları üzerinden dilediği zaman değiştirebilir. Flexsoft, bildirimleri yalnızca kullanıcının belirlediği saatlerde bilgilendirme amacıyla gönderir; reklam veya pazarlama içerikleri gönderilmez.{"\n\n"}

                  <Text style={styles.modalTextBold}>5. Veri Saklama ve Güvenlik</Text>{"\n"}
                  Tüm veriler güvenli sunucularda saklanmakta, yetkisiz erişime karşı teknik ve idari önlemlerle korunmaktadır. Şifreler geri döndürülemeyecek şekilde şifrelenmiş biçimde tutulur. Kullanıcı verileri üçüncü kişilerle satılmaz veya ticari amaçla paylaşılmaz.{"\n\n"}

                  <Text style={styles.modalTextBold}>6. Üçüncü Taraf SDK ve Reklam Entegrasyonları</Text>{"\n"}
                  Flexsoft Cari Takip Uygulaması’nda, reklam ve tanıtım faaliyetlerinin yürütülmesi, kampanya performanslarının ölçülmesi, kullanıcı etkileşimlerinin analiz edilmesi, uygulamanın teknik performansının izlenmesi ve kullanıcı deneyiminin iyileştirilmesi amacıyla üçüncü taraf yazılım geliştirme kitleri (SDK) entegre edilebilmektedir.{"\n\n"}

                  Bu SDK’lar, kullanıcı davranışları, cihaz bilgileri, reklam tanımlayıcıları, IP adresi ve uygulama içi etkileşim verileri gibi bilgileri toplayabilir. Toplanan veriler, reklam gösterimlerinin optimize edilmesi, yeniden hedefleme yapılması, uygulama içi analizlerin gerçekleştirilmesi ve tanıtım stratejilerinin geliştirilmesi amacıyla kullanılabilir.{"\n\n"}

                  Kullanılan SDK’lar; reklam servis sağlayıcıları, analiz araçları ve bildirim servisleri gibi hizmetleri kapsayabilir. Bu kapsamda toplanan veriler, ilgili hizmet sağlayıcıların gizlilik politikaları ve veri koruma standartları çerçevesinde işlenmektedir.{"\n\n"}

                  Flexsoft, kişisel verilerin ticari amaçlarla üçüncü taraflara satılmadığını veya izinsiz aktarılmadığını taahhüt eder. Kullanıcılar, uygulama içindeki reklam ve analiz süreçlerine ilişkin tercihlerini cihaz ve uygulama ayarları üzerinden yönetebilir.{"\n\n"}

                  <Text style={styles.modalTextBold}>7. Hesap Silme</Text>{"\n"}
                  Kullanıcılar diledikleri zaman Flexsoft Cari Takip Uygulaması'nın resmi internet sitesi üzerinden hesaplarını tamamen silebilir. Hesap silme işlemi sonrasında, kullanıcıya ait tüm bilgiler sistemden geri döndürülemez şekilde kaldırılır.{"\n\n"}

                  Kullanıcının hesabını silmeden uygulama içinden yaptığı silme işlemleri yalnızca kullanıcının kendi ekranında görünürlüğü kaldırır, veriler sistemde saklanmaya devam eder. Kalıcı veri silme için resmi hesap silme işlemi gerçekleştirilmelidir.{"\n\n"}

                  <Text style={styles.modalTextBold}>8. Üçüncü Taraflarla Paylaşım</Text>{"\n"}
                  Flexsoft Cari Takip Uygulaması, kullanıcı verilerini ticari amaçlarla üçüncü taraflara satmaz veya izinsiz paylaşmaz. Ancak, 6. maddede belirtilen SDK’lar kapsamında, reklam ve analiz hizmetleri için sınırlı ve amaç odaklı veri paylaşımı yapılabilir. Bu paylaşımlar, yalnızca uygulamanın işleyişini iyileştirmek ve reklam performansını artırmak içindir.{"\n\n"}

                  Uygulamada konum takibi veya diğer hassas veriler üçüncü taraflarla paylaşılmaz.{"\n\n"}

                  <Text style={styles.modalTextBold}>9. Yürürlük</Text>{"\n"}
                  Bu gizlilik politikası, Kullanıcı’nın Uygulama’yı kullanmaya başlamasıyla birlikte yürürlüğe girer. Kullanıcı, bu politikayı kabul ederek Uygulama’yı kullanmaya başlamaktadır.{"\n\n"}

                  <Text style={styles.modalTextBold}>10. Yetkili Mahkeme ve Uygulanacak Hukuk</Text>{"\n"}
                  Bu gizlilik politikasından veya Uygulama kullanımından doğabilecek her türlü uyuşmazlık Türkiye Cumhuriyeti kanunlarına tabidir. Taraflar arasında ortaya çıkabilecek uyuşmazlıklarda İstanbul Mahkemeleri ve İcra Daireleri yetkilidir.{"\n\n"}

                  <Text style={styles.modalTextBold}>11. Sorumluluk Reddi</Text>{"\n"}
                  Flexsoft Cari Takip Uygulaması, her koşulda kesintisiz, hatasız veya tüm kullanıcı beklentilerini eksiksiz karşılayacak şekilde çalışacağına dair herhangi bir garanti vermez. Uygulama kapsamında sunulan tüm veri ve hesaplamalar, kullanıcının sisteme manuel olarak girdiği bilgilere dayanır.{"\n\n"}

                  Flexsoft, kullanıcıların cari hesapları ile ilgili yaptığı işlemlerin doğruluğundan veya sonuçlarından sorumlu değildir. Uygulama, yalnızca kullanıcı tarafından girilen veriler doğrultusunda kayıt oluşturur, hareketleri listeler ve raporlama sağlar. Bu nedenle, kullanıcıların uygulama üzerinden elde ettiği bilgilere dayanarak alacak, borç veya ödeme gibi işlemleri yapmadan önce kendi ticari ve hukuki değerlendirmelerini yapmaları önerilir.{"\n\n"}

                  Ayrıca, internet bağlantısı sorunları, kullanıcı cihazındaki teknik problemler veya sunucu erişim kesintileri nedeniyle oluşabilecek veri kayıpları ya da hizmet aksaklıklarından Flexsoft sorumlu tutulamaz. Ancak, mümkün olan en iyi hizmetin sağlanması için azami çaba gösterilmektedir.{"\n\n"}
                </Text>

            </ScrollView>

              <View style={styles.buttonContainer}>
                  <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => setModalVisible(false)}
                  >
                      <Text style={styles.buttonText}>Kapat</Text>
                  </TouchableOpacity>
              </View>
              </SafeAreaView>
          </View>
      </Modal>



      <Modal
          animationType="slide"
          transparent={true}
          visible={rizaModelVisible}
          onRequestClose={() => setRizeModelVisible(false)}
      >
          <View style={styles.modalView}>
            <SafeAreaView style={styles.safeArea}>
              <Text style={styles.modalHeader}>Açık Rıza Metni</Text>

              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.modalText}>
                  <Text style={styles.modalTextBold}>1. Amaç</Text>{"\n"}
                  Flexsoft Cari Takip Uygulaması olarak; kullanıcı deneyimini geliştirmek, uygulamanın teknik performansını ölçmek, kullanıcı etkileşimlerini analiz etmek ve dijital platformlarda daha etkili reklam gösterimleri sağlamak amacıyla bazı üçüncü taraf yazılım geliştirme kitleri (SDK) ve analiz araçları kullanılmaktadır.{"\n\n"}

                  <Text style={styles.modalTextBold}>2. İşlenen Veriler</Text>{"\n"}
                  Bu araçlar aracılığıyla; cihaz bilgileri, uygulama içi kullanım verileri, reklam tanımlayıcıları, IP adresi ve kullanıcı etkileşimleri gibi veriler toplanabilir ve yalnızca belirtilen amaçlar doğrultusunda sınırlı şekilde işlenecektir.{"\n\n"}

                  <Text style={styles.modalTextBold}>3. Verilerin Aktarımı</Text>{"\n"}
                  Toplanan veriler, yalnızca hizmetin sağlanması için gerekli olduğu ölçüde ve veri güvenliği ilkelerine uygun olarak yurt içi ve/veya yurt dışındaki üçüncü taraf hizmet sağlayıcılarla paylaşılabilecektir. Kişisel veriler hiçbir şekilde izinsiz satılmaz veya ticari amaçlarla paylaşılmaz.{"\n\n"}

                  <Text style={styles.modalTextBold}>4. Bilgilendirme</Text>{"\n"}
                  Uygulamayı kullanmaya başlamanızla birlikte, yukarıda belirtilen kapsamda kişisel verilerinizin analiz, performans ölçümü ve dijital reklam optimizasyonu amacıyla işleneceği ve gerekli hizmet sağlayıcılarla paylaşılabileceği tarafınıza bildirilmiştir.{"\n\n"}
                </Text>
              </ScrollView>

              <View style={styles.buttonContainer}>
                  <TouchableOpacity
                      style={styles.closeButton}
                      onPress={() => setRizeModelVisible(false)}
                  >
                      <Text style={styles.buttonText}>Kapat</Text>
                  </TouchableOpacity>
              </View>
              </SafeAreaView>
          </View>
      </Modal>



    </View>
  );
};

export default Register;





