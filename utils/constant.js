import Config from 'react-native-config';


const API_KEY=Config.API_KEY



export const API_ROUTES = {
  // Authentication and Authorization Operations
  LOGIN: API_KEY + "/token/",
  LOGOUT: API_KEY + "/logout/",
  REGISTER: API_KEY + '/register/',
  CHECK_TOKEN : API_KEY + "/check-token/",
  GET_USER : API_KEY + "/user-info/",
  USERS : API_KEY + "/users/",
  UPDATE_CREDIT : API_KEY +'/users/id/update-credit/',
  GET_PROFIL:API_KEY + '/users/profile/',
  RESET_PASSWORD_CODE : API_KEY +'/password-reset/request-reset/' ,
  RESET_PASSWORD : API_KEY +'/password-reset/reset-password/' ,

 
  REMINDERS : API_KEY + '/reminders/',
  REMINDER_STOPED : API_KEY + '/reminders/data/stoped/',
  USER_REMINDER_ACTİVE : API_KEY + '/reminders/user-active-reminders/?page=currentPage',
  USER_REMINDER_INACTIVE : API_KEY + '/reminders/user-inactive-reminders/?page=currentPage',
  REMINDER_HOURS : API_KEY +'/reminder-hours/',
  NOTIFICATIONS : API_KEY +'/notifications/',
  NOTIFICATIONS_USER_LIST : API_KEY + '/notifications/notifications_user_list/',
  NOTIFICATIONS_CREATE : API_KEY + '/notifications/notifications_list_create/',


  NOTIFICATIONS_CREATE : API_KEY +'/notifications/notifications_list_create/',
  NOTIFICATIONS_USER_LIST : API_KEY +'/notifications/notifications_user_list/',




  // Raporlar

  BEKLEYEN_ALACAK_EN_YUKSEK_OLAN_CARILER : API_KEY + '/cariler/bekleyen-alacak-en-yuksek-olan-cariler/?para_birimi=data',
  BEKLEYEN_BORC_EN_YUKSEK_OLAN_CARILER : API_KEY + '/cariler/bekleyen-borc-en-yuksek-olan-cariler/?para_birimi=data',
  EN_COK_TAHSILAT_YAPILAN_CARILER : API_KEY + '/cariler/en-cok-tahsilat-yapilan-cariler/?para_birimi=data',
  EN_AZ_TAHSILAT_YAPILAN_CARILER : API_KEY + '/cariler/en-az-tahsilat-yapilan-cariler/?para_birimi=data',
  EN_COK_ODEME_YAPILAN_CARILER : API_KEY + '/cariler/en-cok-odeme-yapilan-cariler/?para_birimi=data',
  EN_AZ_ODEME_YAPILAN_CARILER : API_KEY + '/cariler/en-az-odeme-yapilan-cariler/?para_birimi=data',
  EN_COK_ISLEM_YAPILAN_CARILER : API_KEY + '/cariler/en-cok-islem-yapilan-cariler/',
  EN_AZ_ISLEM_YAPILAN_CARILER : API_KEY + '/cariler/en-az-islem-yapilan-cariler/',


  // Bakiyeler

  BAKIYELER: API_KEY + '/cariler/id/bakiyeler/',


  // Cariler

  CARI : API_KEY + '/cariler/',
  CARI_DETAY : API_KEY + '/cariler/id/',
  CARILER: API_KEY + '/cariler/carilerim/',
  CARILER_LIST : API_KEY + '/cariler/carilerim-list/', // PAGİNATİONSUZ CARİLERİM 
  CARILER_ARAMA : API_KEY + '/cariler/carilerim-arama/',
  CARI_DELETE : API_KEY + '/cariler/id/cari-sil/',
  CARI_ISTATISTIK : API_KEY + '/cariler/id/cari-istatistik/',
  CARI_PROFILE : API_KEY + '/cariler/id/cari-profile/',
  GENEL_STATISTIK : API_KEY + '/cariler/genel-istatistik',
  CARI_PDF : API_KEY +'/cariler/id/cari-pdf/',
  


  // Hareketler

  HAREKETLER : API_KEY + '/hareketler/',
  HAREKETLER_DETAY : API_KEY + '/hareketler/id/', 
  HAREKETLER_CARI_DETAY_BILGI : API_KEY + '/hareketler/id/hareket-cari-detay-bilgi/', 
  TUM_HAREKETLER : API_KEY + '/hareketler/hareketlerim/',
  HAREKETLER_ARAMA: API_KEY + '/hareketler/hareketlerim-arama/',
  HAREKETLER_SON: API_KEY + '/hareketler/hareketlerim-son/',
  CARI_HAREKETLER : API_KEY + '/hareketler/cari-hareketler/id/',
  CARI_HAREKET_STATUS : API_KEY + '/hareketler/id/hareket-durum/',
  HAREKET_SIL : API_KEY + '/hareketler/id/hareketi-sil/',
  CARI_HAREKET_OZET : API_KEY + '/hareketler/id/cari-ve-hareket-detay/',

  // Tahsilat Raporları

  GUNLUK_TAHSILAT_RAPORU : API_KEY + '/hareketler/gunluk-tahsilat-raporu/',
  SON_7GUN_TAHSILAT_RAPORU : API_KEY + '/hareketler/son7-tahsilat-raporu/',
  SON_28GUN_TAHSILAT_RAPORU : API_KEY + '/hareketler/son28-tahsilat-raporu/',
  AYLIK_TAHSILAT_RAPORU : API_KEY + '/hareketler/aylik-tahsilat-raporu/',
  OZEL_TAHSILAT_ISTATISTIKLERI : API_KEY + '/hareketler/tahsilat-istatistikleri-ozel-tarih/',
  TAHSILATLAR_OZEL_TARIH : API_KEY + '/hareketler/tahsilatlar-ozel-tarih/',

  
  // Ödeme Raporları

  GUNLUK_ODEME_RAPORU : API_KEY + '/hareketler/gunluk-odeme-raporu/',
  SON_7GUN_ODEME_RAPORU : API_KEY + '/hareketler/son7-odeme-raporu/',
  SON_28GUN_ODEME_RAPORU : API_KEY + '/hareketler/son28-odeme-raporu/',
  AYLIK_ODEME_RAPORU : API_KEY + '/hareketler/aylik-odeme-raporu/',
  OZEL_ODEME_ISTATISTIKLERI : API_KEY + '/hareketler/odeme-istatistikleri-ozel-tarih/',
  ODEMELER_OZEL_TARIH : API_KEY + '/hareketler/odemeler-ozel-tarih/',


  // iletişim

  ILETISIM : API_KEY + '/iletisim/'


};






export const MESSAGES = {
  LOGIN_SUCCESS: "Giriş başarılı.",
  LOGOUT_SUCCESS: "Oturum kapatıldı.",
  TOKEN_EXPIRED: "Oturum süreniz sona erdi. Lütfen tekrar oturum açın.",

};

