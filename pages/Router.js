import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Layout from '../components/Layout';
import AppSplashScreen from './AppSplashScreen.js';

import AnaSayfa from './AnaSayfa';
import CariListe from './CariListe.js';
import Hareketler from './Hareketler.js';
import Bildirimler from './Bildirimler.js';
import Hatırlatıcılar from './Hatirlaticilar.js';
import CariEkle from './CariEkle.js';
import CariDuzenle from './CariDuzenle.js';
import CariHareketler from './CariHareketler.js';
import HareketEkle from './HareketEkle.js';
import HareketDuzenle from './HareketDuzenle.js';
import BakiyeListe from './BakiyeListe.js';
import Raporlar from './Raporlar.js';
import Hakkinda from './Hakkinda.js';
import BizeUlasin from './BizeUlasin.js';
import Cikis from './Cikis.js';
import PdfViewer from './PdfViewer.js';
import Login from './Login';
import Register from './Register';
import ResetPasswordCode from './ResetPasswordCode';
import ResetPassword from './ResetPassword';
import HareketSec from './HareketSec.js';
import ReminderCreate from './ReminderCreate.js';
import Sonuclar from './Sonuclar.js'
import HareketPdf from './HareketPdf.js'
import ErrorPage from './ErrorPage.js';
import SatinAl from './SatinAl.js';

import TahsilatlarRaporu from './TahsilatlarRaporu.js';
import GunlukTahsilatlarRaporu from './GunlukTahsilatRaporu.js';
import HaftalikTahsilatlarRaporu from './HaftalikTahsilatRaporu.js';
import Son28GunTahsilatlarRaporu from './Son28GunTahsilatlarRaporu.js';
import Son3AyTahsilatlarRaporu from './Son3AyTahsilatlarRaporu.js';
import Son6AyTahsilatlarRaporu from './Son6AyTahsilatlarRaporu.js';
import Son12AyTahsilatlarRaporu from './Son12AyTahsilatlarRaporu.js';
import OzelTarih from './OzelTarih.js';
import OzelTarihTahsilatRaporu from './OzelTarihTahsilatRaporu.js';

import OdemelerRaporu from './OdemelerRaporu.js';
import GunlukOdemelerRaporu from './GunlukOdemeRaporu.js';
import HaftalikOdemelerRaporu from './HaftalikOdemelerRaporu.js';
import Son28GunOdemelerRaporu from './Son28GunOdemelerRaporu.js';
import Son3AyOdemelerRaporu from './Son3AyOdemelerRaporu.js';
import Son6AyOdemelerRaporu from './Son6AyOdemelerRaporu.js';
import Son12AyOdemelerRaporu from './Son12AyOdemelerRaporu.js';
import OzelTarihOdeme from './OzelTarihOdeme.js';
import OzelTarihOdemeRaporu from './OzelTarihOdemeRaporu.js';
import FirstPage from './FirstPage.js';
import OnboardingFlow from './OnboardingFlow.js';

import Profile from './Profile.js';

import { useRef,useEffect,useState } from 'react';
import notifee, { EventType, TriggerType} from '@notifee/react-native';

import { useNavigation } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';
import moment from 'moment';
import Navbar from './Navbar.js';


const Stack = createNativeStackNavigator();



const Router = ({ currentRoute }) => {

  const navigation = useNavigation();
  const [handledInitialNotification, setHandledInitialNotification] = useState(false);

  const navigatedRef = useRef(false);


  useEffect(() => {
    if (!handledInitialNotification) return;

    let unsubscribeBackground = null;
    let unsubscribeForeground = null;

    const handleNavigation = () => {
      if (!navigatedRef.current) {
        navigatedRef.current = true;
        navigation.navigate('Bildirimler');
        setTimeout(() => {
          navigatedRef.current = false;
        }, 2000);
      }
    };

    unsubscribeBackground = notifee.onBackgroundEvent(async ({ type, detail }) => {
      if (type === EventType.ACTION_PRESS) {

      }
      if (type === EventType.DELIVERED) {
        handleNavigation();
      }
    });

    unsubscribeForeground = notifee.onForegroundEvent(async ({ type, detail }) => {
      if (type === EventType.ACTION_PRESS) {

      }
      if (type === EventType.DELIVERED) {
        // handleNavigation();
      }
    });

    return () => {
      if (unsubscribeBackground) unsubscribeBackground();
      if (unsubscribeForeground) unsubscribeForeground();
    };
  }, [handledInitialNotification]);




  useEffect(() => {
    const checkNotification = async () => {
        if (handledInitialNotification) return; // Eğer zaten işlendi ise tekrar çalıştırma

        // Splash ekranı gösterme süresi
        await new Promise(resolve => setTimeout(resolve, 1500)); // 2 saniye bekle

        const initialNotification = await notifee.getInitialNotification();
        if (initialNotification && !navigatedRef.current) {
            // console.log("Uygulama kapalıyken bildirime tıklandı.");

            // Bildirim geldiğinde bildirim sayfasına yönlendirme
            navigatedRef.current = true;
            navigation.dispatch(
                CommonActions.reset({
                    index: 0,
                    routes: [{ name: 'Bildirimler' }],
                })
            );
            setTimeout(() => {
              navigatedRef.current = false; // navigasyon engeli kaldırıldı
            }, 2000);
        } 

        setHandledInitialNotification(true); // Tekrar çalışmasını engelle
    };

    checkNotification();
}, [handledInitialNotification]);





  return (
    <Layout currentRoute={currentRoute}>
      <Stack.Navigator screenOptions={{ headerShown: false }}  >
          <Stack.Screen name="AppSplashScreen" component={AppSplashScreen} />
          <Stack.Screen name="Giriş Yap" component={Login} />
          <Stack.Screen name="Ana Sayfa" component={AnaSayfa} />
          <Stack.Screen name="Cari Liste" component={CariListe} />
          <Stack.Screen name="Hareketler" component={Hareketler} />
          <Stack.Screen name="Bildirimler" component={Bildirimler} />
          <Stack.Screen name="Hatırlatıcılar" component={Hatırlatıcılar} />
          <Stack.Screen name="Cari Ekle" component={CariEkle} />
          <Stack.Screen name="Cari Duzenle" component={CariDuzenle} />
          <Stack.Screen name="Cari Hareketler" component={CariHareketler} />
          <Stack.Screen name="Hareket Ekle" component={HareketEkle} />
          <Stack.Screen name="Hareket Duzenle" component={HareketDuzenle} />
          <Stack.Screen name="Hareket Seç" component={HareketSec} />
          <Stack.Screen name="Hatırlatıcı Oluştur" component={ReminderCreate} />
          <Stack.Screen name="Bakiyeler" component={BakiyeListe} />
          <Stack.Screen name="Raporlar" component={Raporlar} />

          <Stack.Screen name="Tahsilat Raporu" component={TahsilatlarRaporu} />
          <Stack.Screen name="Tahsilat Raporu - Bugün" component={GunlukTahsilatlarRaporu} />
          <Stack.Screen name="Tahsilat Raporu - Son 7 Gün" component={HaftalikTahsilatlarRaporu} />
          <Stack.Screen name="Tahsilat Raporu - Son 28 Gün" component={Son28GunTahsilatlarRaporu} />
          <Stack.Screen name="Tahsilat Raporu - Son 3 Ay" component={Son3AyTahsilatlarRaporu} />
          <Stack.Screen name="Tahsilat Raporu - Son 6 Ay" component={Son6AyTahsilatlarRaporu} />
          <Stack.Screen name="Tahsilat Raporu - Son 1 Sene" component={Son12AyTahsilatlarRaporu} />
          <Stack.Screen name="Özel Tarih - Tahsilat" component={OzelTarih} />
          <Stack.Screen name="Tahsilat Raporu - Özel Tarih" component={OzelTarihTahsilatRaporu} />

          <Stack.Screen name="Ödeme Raporu" component={OdemelerRaporu} />
          <Stack.Screen name="Ödeme Raporu - Bugün" component={GunlukOdemelerRaporu} />
          <Stack.Screen name="Ödeme Raporu - Son 7 Gün" component={HaftalikOdemelerRaporu} />
          <Stack.Screen name="Ödeme Raporu - Son 28 Gün" component={Son28GunOdemelerRaporu} />
          <Stack.Screen name="Ödeme Raporu - Son 3 Ay" component={Son3AyOdemelerRaporu} />
          <Stack.Screen name="Ödeme Raporu - Son 6 Ay" component={Son6AyOdemelerRaporu} />
          <Stack.Screen name="Ödeme Raporu - Son 1 Sene" component={Son12AyOdemelerRaporu} />
          <Stack.Screen name="Özel Tarih - Ödeme" component={OzelTarihOdeme} />
          <Stack.Screen name="Ödeme Raporu - Özel Tarih" component={OzelTarihOdemeRaporu} />

          <Stack.Screen name="FirstPage" component={FirstPage} />
          <Stack.Screen name="OnboardingFlow" component={OnboardingFlow} />

          <Stack.Screen name="Profilim" component={Profile} />
          <Stack.Screen name="Navbar" component={Navbar} />

          <Stack.Screen name="Sonuçlar" component={Sonuclar} />
          <Stack.Screen name="Hakkında" component={Hakkinda} />
          <Stack.Screen name="Bize Ulaşın" component={BizeUlasin} />
          <Stack.Screen name="Çıkış Yap" component={Cikis} />
          <Stack.Screen name="Cari Paylaş" component={PdfViewer} />
          <Stack.Screen name="Hareket Paylaş" component={HareketPdf} />

          <Stack.Screen name="Satın Al" component={SatinAl}/>
          
          <Stack.Screen name="Kayıt Ol" component={Register} />
          <Stack.Screen name="Sıfırlama" component={ResetPasswordCode} />
          <Stack.Screen name="Onaylama" component={ResetPassword} />
          <Stack.Screen name="ErrorPage" component={ErrorPage} />
        </Stack.Navigator>
    </Layout>
  );
};

export default Router;