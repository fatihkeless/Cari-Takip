import React, { useState, useRef, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, FlatList, ActivityIndicator, Dimensions,Animated} from 'react-native';
import moment from 'moment';
import Icon from 'react-native-vector-icons/FontAwesome';
import 'moment/locale/tr';
import { colors } from '../styles/colors';
import { useNavigation } from '@react-navigation/native';
import NoReminders from '../components/NoReminder';
import styles from '../styles/HatirlaticilarStyles';
import HatirlaticiDetayModal from '../components/HatirlaticiDetayModal';
import AnimatedFloatingButton from '../components/AnimatedFloatingButton';
import { API_ROUTES } from '../utils/constant';
import axios from 'axios';
import VektorIcons from 'react-native-vector-icons/Ionicons';
import HatirlaticiHakkindaModel from '../components/HatirlaticiHakkindaModel';


const Hatirlaticilar = () => {
  const [selectedDate, setSelectedDate] = useState(moment().format('YYYY-MM-DD'));
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalHakkindaVisible, setModalHakkindaVisible] = useState(false);
  const [selectedReminder, setSelectedReminder] = useState(null);
  const scrollViewRef = useRef();
  const navigation = useNavigation();
  const [isScrolledToEnd, setIsScrolledToEnd] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const { height } = Dimensions.get('window');

  moment.locale('tr');

  const screenWidth = Dimensions.get('window').width;

  const getDates = () => {
    let dates = [];
    for (let i = -30; i <= 30; i++) {
      dates.push(moment().add(i, 'days').format('YYYY-MM-DD'));
    }
    return dates;
  };

  const dates = getDates();

  useEffect(() => {
    const todayIndex = dates.findIndex(date => date === selectedDate);
    const itemWidth = height * 0.075;
    const marginHorizontal = height * 0.015;
    const totalItemWidth = itemWidth + marginHorizontal;
    const offset = (todayIndex * totalItemWidth) - (screenWidth / 2) + (totalItemWidth / 2);

    if (scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: offset, animated: true });
    }
  }, [selectedDate]);

  const isToday = selectedDate === moment().format('YYYY-MM-DD');
  const todayLabel = isToday 
    ? `Bugün ${moment(selectedDate).format('D MMMM')}` 
    : moment(selectedDate).format('D MMMM');


  


  const handleHareketPress = (item) => {
    // console.log("item:",item)
      setSelectedReminder(item);
      setModalHakkindaVisible(true);
  };





  useEffect(() => {
    const fetchData = async () => {
      if (hasMore) {
        setLoading(true);
        if(error){
          setError(false)
        }
        // console.log("check3")
        try {
          const response = await axios.get(API_ROUTES.USER_REMINDER_ACTİVE, {
            params: {
              date: selectedDate,
              page: page
            }
          });

          // console.log("response:",response.data.results)
          
          setReminders(prevReminders => [...prevReminders, ...response.data.results]);
          setHasMore(response.data.next !== null);
        } catch (error) {
          // console.error("Error fetching reminders:", error);
          setError(true)
        } finally {
          setLoading(false);
        }        
      }
    };

    fetchData();


    
  }, [page]);


  const fetchDataSelected = async (date) => {
    setLoading(true);
    if(error){
      setError(false)
    }
    setReminders([]);
    setPage(1);
    try {
      const response = await axios.get(API_ROUTES.USER_REMINDER_ACTİVE, {
        params: {
          date: date,
          page: 1
        }
      });
      setReminders(response.data.results);
      setHasMore(response.data.next !== null);
      // console.log("response:",response.data.results)
    } catch (error) {
      // console.error("Error fetching reminders:", error);
      setError(true)
    } finally {
      setLoading(false);
    }        
  }




  const handleScroll = (event) => {
    const currentScrollY = event.nativeEvent.contentOffset.y;
    
    // Scroll yönünü belirle (yukarı mı aşağı mı)
    const isScrollingUp = currentScrollY < lastScrollY;
    
    // Scroll pozisyonunu güncelle
    setLastScrollY(currentScrollY);

    // Button görünürlüğünü güncelle
    if (isScrollingUp) {
        setIsScrolledToEnd(false);
    } else if (currentScrollY > 10) { // Küçük scroll hareketlerini görmezden gel
        setIsScrolledToEnd(true);
    }
};

  const renderReminder = ({ item }) => {
    const startDate = moment(item.baslangic_tarihi).startOf('day');
    const endDate = moment(item.bitis_tarihi).endOf('day');
    
    const formattedStartDate = startDate.format('D MMMM');
    const formattedEndDate = endDate.format('D MMMM');
    return (
      <TouchableOpacity style={styles.reminderContainer} onPress={() => { handleHareketPress(item) }}>
        <View style={styles.row}>
          <Icon name="retweet" size={colors.iconHeight} color={colors.uygulamaRengi} style={{ width: height * 0.035, marginBottom: height * 0.013}}/>
          <Text style={[styles.text, { fontWeight: 'bold' }]} numberOfLines={1} ellipsizeMode="tail">{item.hareket.hareket_no}</Text>
        </View>
        <View style={styles.row}>
          <Icon name="clock-o" size={colors.iconHeight} color={colors.uygulamaRengi} style={{ width: height * 0.035, marginBottom: height * 0.013}}/>
          <Text style={styles.text}>
            {item.hatirlatici_saat
              .map((time) => moment(time.saat, 'HH:mm:ss').format('HH:mm'))
              .join(' - ')}
          </Text>
        </View>
        <View style={styles.row}>
          <Icon name="calendar-o" size={colors.iconHeight} color={colors.uygulamaRengi} style={{ width: height * 0.035}}/>
          <Text style={styles.text2}>{startDate.isSame(endDate, 'day') 
                ? formattedStartDate 
                : `${formattedStartDate} - ${formattedEndDate}`}</Text>
        </View>
        <View style={styles.arrowContainer}>
          <VektorIcons name="chevron-forward-outline" size={height * 0.0225} color={colors.thirdText} />
        </View>
    </TouchableOpacity>
    );
  };

  const handleEndReached = () => {
    if (hasMore && !loading && reminders.length>0) {
      setPage(prevPage => prevPage + 1);
    }
  };

  const renderLoader = () => {
    return (
      loading ?
        <View style={styles.loaderStyle}>
          <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
        </View> : null
    );
  };


  return (
    <View style={styles.container}>
      <View style={styles.dateSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          ref={scrollViewRef}
        >
          {dates.map((date, index) => (
            <TouchableOpacity
              key={index}
              style={[ 
                styles.dateContainer,
                date === selectedDate ? styles.selectedDate : null,
              ]}
              onPress={() => {
                setSelectedDate(date);
                fetchDataSelected(date);
              }}
            >
              <Text style={[ 
                styles.dateText,
                date === selectedDate ? styles.selectedDateText : null,
              ]}>
                {moment(date).format('DD')}
              </Text>
              <Text style={[ 
                styles.dayText,
                date === selectedDate ? styles.selectedDateText : null,
              ]}>
                {moment(date).format('ddd')}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <Text style={[styles.todayLabel, { color: isToday ? colors.uygulamaRengi : colors.text }]}>{todayLabel}</Text>
      </View>
      <View style={styles.reminderMainContainer}>
        <FlatList
          data={reminders}
          renderItem={renderReminder}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={{ paddingBottom: height * 0.075 }}
          showsVerticalScrollIndicator={false}
          onEndReached={handleEndReached}
          onEndReachedThreshold={0.1}
          ListEmptyComponent={!loading && !error ? <NoReminders /> : null}
          ListFooterComponent={renderLoader}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        />
      </View>

      

            <AnimatedFloatingButton 
                onPress={() => navigation.navigate('Hareket Seç')}
                isVisible={!isScrolledToEnd}
            />
      

      <HatirlaticiDetayModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        selectedReminder={selectedReminder}
        setSelectedReminder={setSelectedReminder}
        setReminders={setReminders}
        fromPage="Hatırlatıcılar"
      />

      <HatirlaticiHakkindaModel
        visible={modalHakkindaVisible}
        onClose={() => setModalHakkindaVisible(false)}
        selectedReminder={selectedReminder}
        onOpenSelection={() => setModalVisible(true)}
      />

      
    </View>
  );
};

export default Hatirlaticilar;
