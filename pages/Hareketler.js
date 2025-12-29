import React, { useState,useEffect } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList,Dimensions,ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../styles/HareketlerStyles';
import HareketlerModel from '../components/HareketlerModel';
import Icon from 'react-native-vector-icons/FontAwesome';
import { colors } from '../styles/colors';
import AnimatedFloatingButton from '../components/AnimatedFloatingButton';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import NoCariHareket from '../components/NoCariHareket';
import VektorIcons from 'react-native-vector-icons/Ionicons';
import HareketHakkindaModel from '../components/HareketHakkindaModel';
import NoHareket from '../components/NoHareket';
import AlertModal from '../components/AlertModal';

const Hareketler = () => {
    const navigation = useNavigation();
    const [searchText, setSearchText] = useState('');
    const [selectedHareket, setSelectedHareket] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [modalHakkindaVisible, setModalHakkindaVisible] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isScrolledToEnd, setIsScrolledToEnd] = useState(false);

    
    const [hareketler, setHareketler] = useState([]);
    const [hareketLoading, setHareketLoading] = useState(true);
    const [error, setError] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const { height } = Dimensions.get('window');

    const [arama, setArama] = useState([]);
    const [aramaLoading, setAramaLoading] = useState(true);

    const [message,setMessage] = useState("")
    const [alertVisible, setAlertVisible] = useState(false);
    

    useEffect(() => {
        const fetchData = async () => {
            setAramaLoading(true);
            try {
                const response = await axios.get(API_ROUTES.HAREKETLER_ARAMA);
                setArama(response.data);
            } catch (error) {
                // console.error("Error fetching search data:", error);
            } finally {
                setAramaLoading(false);
            }
        };

        fetchData();

    }, []);

    useEffect(() => {
        const fetchData = async () => {
            if (hasMore) {
                setHareketLoading(true);
                if (error) {
                    setError(false);
                }
                try {
                    const response = await axios.get(API_ROUTES.TUM_HAREKETLER, {
                        params: {
                            page: page
                        }
                    });
                    // console.log("hareketler:", response.data.results);
                    setHareketler((prevReminders) => [...prevReminders, ...response.data.results]);
                    setHasMore(response.data.next !== null);
                } catch (error) {
                    console.error("Error fetching reminders:", error);
                    setError(true);
                } finally {
                    setHareketLoading(false);
                }
            }
        };

        fetchData();

    }, [page]);

    const handleEndReached = () => {
        if (hasMore && !hareketLoading && hareketler.length > 0) {
            setPage((prevPage) => prevPage + 1);
        }
    };

    const fetchDataSelected = async () => {
        setHareketLoading(true);
        if(error){
          setError(false)
        }
        setHareketler([]);
        try {
            const response = await axios.get(API_ROUTES.TUM_HAREKETLER, {
                params: {
                    page: 1
                }
            });

            // console.log("res:",response.data.results)
            setHareketler(response.data.results);
            setHasMore(response.data.next !== null);
        } catch (error) {
          // console.error("Error fetching reminders:", error);
          setError(true)
        } finally {
            setHareketLoading(false);
        }        
      }
    

    const handleSearchTextChange = (text) => {
        setSearchText(text);
        if (text === '') {
            fetchDataSelected()
        }
    };

    const renderLoader = () => {
        return hareketLoading ? (
            <View style={styles.loaderStyle}>
                <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
            </View>
        ) : null;
    };

    const handleHareketPress = (hareket) => {
        setSelectedHareket(hareket);
        setModalHakkindaVisible(true);
    };

    const handleScroll = (event) => {
        const currentScrollY = event.nativeEvent.contentOffset.y;
        const isScrollingUp = currentScrollY < lastScrollY;
        setLastScrollY(currentScrollY);

        if (isScrollingUp) {
            setIsScrolledToEnd(false);
        } else if (currentScrollY > 10) {
            setIsScrolledToEnd(true);
        }
    };

    const filteredData = searchText
    ? arama
        .filter(item => 
            item.hareket_no.toLowerCase().includes(searchText.toLowerCase()) ||
            item.cari.name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.cari.company_name.toLowerCase().includes(searchText.toLowerCase())
        )
        .sort((a, b) => {
            const aStarts = a.hareket_no.toLowerCase().startsWith(searchText.toLowerCase()) ||
                            a.cari.name.toLowerCase().startsWith(searchText.toLowerCase()) ||
                            a.cari.company_name.toLowerCase().startsWith(searchText.toLowerCase())
            const bStarts = b.hareket_no.toLowerCase().startsWith(searchText.toLowerCase()) ||
                            b.cari.name.toLowerCase().startsWith(searchText.toLowerCase()) ||
                            b.cari.company_name.toLowerCase().startsWith(searchText.toLowerCase()) 


            if (aStarts && !bStarts) return -1;
            if (!aStarts && bStarts) return 1;
            return 0;
        })
    : [];



    const formatDate = (isoString) => {
    if (!isoString) return '';

    // console.log(isoString)

    const date = new Date(isoString);

    return date.toLocaleString('tr-TR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
    };

      
    
      // Function to get the currency symbol
      const getCurrencySymbol = (currency) => {
        switch (currency) {
          case 'EUR':
            return '€';
          case 'USD':
            return '$';
          case 'TRY':
            return '₺';
          default:
            return '';
        }
      };

  

    // Hareketleri render eden fonksiyon
        const renderHareket = ({ item }) => (
            <TouchableOpacity  onPress={() => handleHareketPress(item)}>
                    <View >
                        <View key={item.id} style={styles.movementCard}>
                          <View style={styles.movementHeader}>
                            <Text style={styles.movementName} numberOfLines={1} ellipsizeMode="tail">
                              {item.hareket_no}
                            </Text>
                            <Text style={styles.movementAmount}>
                              {getCurrencySymbol(item.para_birimi)}
                              {item.tutar}
                            </Text>
                          </View>
                          <View style={styles.movementHeaderAlt}>
                            <Text style={styles.movementCompany}>{formatDate(item.tarih_saat)}</Text>
                            <Text style={styles.movementCompany}>
                              {item.hareket_turu === 'borc'
                                    ? 'Borç'
                                    : item.hareket_turu === 'alacak'
                                    ? 'Alacak'
                                    : item.hareket_turu === 'tahsilat'
                                    ? 'Tahsilat'
                                    : item.hareket_turu === 'odeme'
                                    ? 'Ödeme'
                                    : ''
                                }
                            </Text>
                          </View>
                        </View>
                    </View>
            </TouchableOpacity>
        );


    return (
        <View style={styles.container}>
            {(searchText || hareketler.length>0) && (
                <TextInput
                    style={styles.searchInput}
                    placeholder="Kişi, firma veya hareket no arayın."
                    placeholderTextColor={colors.text}
                    value={searchText}
                    onChangeText={handleSearchTextChange}
                />
            )}
            
         

            {searchText ? (
                // Arama yapıldığında paginationsuz FlatList
                <FlatList
                    data={filteredData}
                    renderItem={renderHareket}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    scrollEventThrottle={16}
                    ListEmptyComponent={
                        !aramaLoading ? (
                            <View style={styles.noAramaContainer}>
                                <Text style={styles.noAramaText}>Herhangi bir hareket bulunmamaktadır.</Text>
                            </View>
                        ) : null
                    }
                    ListFooterComponent={aramaLoading ? renderLoader : null}
                    onScroll={handleScroll}
                />
            ) : (
                <FlatList
                    data={hareketler}
                    renderItem={renderHareket}
                    keyExtractor={(item) => item.id.toString()}
                    ListFooterComponent={renderLoader}
                    onEndReached={handleEndReached}
                    onEndReachedThreshold={0.1}
                    onScroll={handleScroll}
                    scrollEventThrottle={16}
                    ListEmptyComponent={!hareketLoading && !error ? <NoHareket /> : null}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: height * 0.075 }}
                />

            )}

            {!searchText && (
                <AnimatedFloatingButton
                onPress={() =>
                    navigation.navigate('Hareket Ekle', {
                        selectedCustomer: "",
                    })
                }
                isVisible={!isScrolledToEnd}
            />
            )}
            
            
            <HareketlerModel
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                selectedHareket={selectedHareket}
                setSelectedHareket={setSelectedHareket}
                navigation={navigation}
                setHareketler={setHareketler}
                hakkindaOnClose={() => setModalHakkindaVisible(false)}
                openAlert = {() =>setAlertVisible(true)} 
                setMessage={setMessage}
            />

            <HareketHakkindaModel
                visible={modalHakkindaVisible}
                onClose={() => setModalHakkindaVisible(false)}
                selectedHareket={selectedHareket}
                onOpenSelection={() => setModalVisible(true)}
            />

            <AlertModal
              isVisible={alertVisible}
              message={message}
              title={"İşlem Gerçekleşmedi"}
              onClose={() => setAlertVisible(false)}
            />
        </View>
    );
};

export default Hareketler;