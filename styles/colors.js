import {Dimensions } from 'react-native';

const { height } = Dimensions.get('window');


const fontSizeText = height * 0.016
const fontSizeTextMini = height * 0.013
const fontSizeTextLarge = height * 0.0185
const fontSizeTextMaxi = height * 0.023
const searchHeight = height * 0.06

const buttonHeight = height * 0.065
const inputHeight = height * 0.08

const iconHeight = height * 0.029
const mainPadingHorizantal = height * 0.025
const mainPadingVertical = height * 0.025

const loadingSize =  height * 0.04
const lineHeight = fontSizeText * 1.4



export const colors = {
    MainContainerBackground: '#F5FAF9', // White background
    mainPadingHorizantal : mainPadingHorizantal,
    mainPadingVertical : mainPadingVertical,
    loadingColor:'#fff', // loading anımasyonun rengidir, beyazdır. genelde arka planı renkli butonlarda kullanılır.
    uygulamaRengi:'#1F69FF', // buton arka planı için, ayırt edici textler için, uyarı textler için, uyarı border rengi için kullanılır, sayfada kullanılan ayırt edici icon için.
    uygulamaRengiDisabled:'#A5C4FA',
    text: 'rgb(29,29,31)', // text rengidir. genelde kullanılan text rengi budur.
    secondText:'#fff', // arka planı koyu olan text ler için oluşturulmuş text rengidir, beyazdır.
    thirdText:'#637685',
    border: '#D8DDE9', // border rengidir.
    icon: '#000000', // iconların rengidir, şuan için siyah rengidir.
    deleteIcon:"#C9102F",
    fontSizeText: fontSizeText,
    fontSizeTextMini : fontSizeTextMini,
    fontSizeTextMaxi: fontSizeTextMaxi,
    fontSizeTextLarge: fontSizeTextLarge,
    inputHeight:inputHeight,
    buttonHeight: buttonHeight,
    iconHeight:iconHeight,
    searchHeight:searchHeight,
    loadingSize:loadingSize,
    uygulamaIkinciRengi:'#601DF0',
    uygulamaIkinciRengiDisabled:'#DDAEFC',
    uygulamaGoogleRengi:'#F2B200',
    uygulamaGoogleRengiDisabled:'#DED300 ',
    borderWidth: height * 0.002,

        ustBaslikRengi:'#98A4BD',
    lineHeight:lineHeight,
    
    // OnboardingModal için ek renkler
    background: '#F5FAF9', // Ana arkaplan rengi
    white: '#FFFFFF', // Beyaz renk
    textLight: '#637685', // Açık text rengi  
    borderColor: '#D8DDE9', // Border rengi

  };