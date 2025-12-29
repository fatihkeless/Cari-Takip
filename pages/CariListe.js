import React, { useState,useEffect} from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, Animated,Dimensions,ActivityIndicator } from 'react-native';
import { styles } from '../styles/CariListeStyles';
import CariDetayModal from '../components/CariDetayModal';
import { colors } from '../styles/colors';
import { useNavigation } from '@react-navigation/native';
import AnimatedFloatingButton from '../components/AnimatedFloatingButton';
import Ionicons from 'react-native-vector-icons/FontAwesome';
import VektorIcons from 'react-native-vector-icons/Ionicons';
import { useSelector } from 'react-redux';
import NoCari from '../components/NoCari';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';


const CariListe = () => {
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const [isScrolledToEnd, setIsScrolledToEnd] = useState(false);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [selectedCustomer, setSelectedCustomer] = useState(null)

    const [searchText, setSearchText] = useState('');
    const [cariler, setCariler] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const loginStatus = useSelector((state) => state.login.success);

    const [arama, setArama] = useState([]);
    const [aramaLoading, setAramaLoading] = useState(true);

    const { height } = Dimensions.get('window');


    useEffect(() => {
        const fetchData = async () => {
            setAramaLoading(true);
            try {
                const response = await axios.get(API_ROUTES.CARILER_ARAMA);
                setArama(response.data);
            } catch (error) {
                console.error("Error fetching search data:", error);
            } finally {
                setAramaLoading(false);
            }
        };

        fetchData();

    }, []);


    

    useEffect(() => {
        const fetchData = async () => {
            if (hasMore) {
                setLoading(true);
                if (error) {
                    setError(false);
                }
                try {
                    const response = await axios.get(API_ROUTES.CARILER, {
                        params: {
                            page: page
                        }
                    });
                    // console.log("cariler:",response.data.results)
                    setCariler(prevReminders => [...prevReminders, ...response.data.results]);
                    setHasMore(response.data.next !== null);
                } catch (error) {
                    console.error("Error fetching reminders:", error);
                    setError(true);
                } finally {
                    setLoading(false);
                }
            }
        };
   
        fetchData();

    }, [page]);

    const handleEndReached = () => {
        if (hasMore && !loading && cariler.length > 0) {
            setPage(prevPage => prevPage + 1);
        }
    };


    const fetchDataSelected = async () => {
        setLoading(true);
        if(error){
          setError(false)
        }
        setCariler([]);
        try {
            const response = await axios.get(API_ROUTES.CARILER, {
                params: {
                    page: 1
                }
            });

            // console.log("res:",response.data.results)
            setCariler(response.data.results);
            setHasMore(response.data.next !== null);
        } catch (error) {
          // console.error("Error fetching reminders:", error);
          setError(true)
        } finally {
          setLoading(false);
        }        
      }
    

    const handleSearchTextChange = (text) => {
        setSearchText(text);
        if (text === '') {
            fetchDataSelected()
        }
    };

    const renderLoader = () => {
        return (
            loading || aramaLoading ?
                <View style={styles.loaderStyle}>
                    <ActivityIndicator size={colors.iconHeight} color={colors.uygulamaRengi} />
                </View> : null
        );
    };


    const handleScroll = (event) => {
        const currentScrollY = event.nativeEvent.contentOffset.y;
        
        // Scroll yönünü belirle
        const isScrollingUp = currentScrollY < lastScrollY;
        
        // Scroll pozisyonunu güncelle
        setLastScrollY(currentScrollY);

        // Button görünürlüğünü güncelle
        if (isScrollingUp) {
            setIsScrolledToEnd(false);
        } else if (currentScrollY > 10) {
            setIsScrolledToEnd(true);
        }
    };


    const handleCustomerPress = (customer) => {
        setSelectedCustomer(customer.id);
        setModalVisible(true);
    };


    const renderCustomerItem = ({ item }) => (
        <TouchableOpacity 
            style={styles.customerItem}
            onPress={() => handleCustomerPress(item)}
        >
            <View style={styles.firstContainer}>
                <Text style={styles.customerName}>{item.cari_no}</Text>
                <Text style={styles.customerCompany}>{item.company_name}</Text>
            </View>
            <View style={styles.customerContent}>
                <VektorIcons name="chevron-forward-outline" size={height * 0.0225} color={colors.thirdText} />
            </View>
        </TouchableOpacity>
    );

    const filteredData = searchText
    ? arama
        .filter(item =>
            item.company_name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.name.toLowerCase().includes(searchText.toLowerCase()) || 
            item.cari_no.toLowerCase().includes(searchText.toLowerCase())
        )
        .sort((a, b) => {
            const aStarts = a.company_name.toLowerCase().startsWith(searchText.toLowerCase()) || 
                            a.name.toLowerCase().startsWith(searchText.toLowerCase()) ||
                            a.cari_no.toLowerCase().startsWith(searchText.toLowerCase());
            const bStarts = b.company_name.toLowerCase().startsWith(searchText.toLowerCase()) || 
                            b.name.toLowerCase().startsWith(searchText.toLowerCase()) ||
                            b.cari_no.toLowerCase().startsWith(searchText.toLowerCase())

            
            if (aStarts && !bStarts) return -1;
            if (!aStarts && bStarts) return 1;
            return 0;
        })
    : [];


    return (
       
        <View style={styles.container}>
            {(searchText || cariler.length>0) && (
            <TextInput
                style={styles.searchInput}
                placeholder="Kişi, firma veya cari no arayın."
                placeholderTextColor={colors.text}
                value={searchText}
                onChangeText={handleSearchTextChange}
            />
            )}

            {searchText ? (
                // Arama yapıldığında paginationsuz FlatList
                <FlatList
                    data={filteredData}
                    renderItem={renderCustomerItem}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    scrollEventThrottle={16}
                    ListEmptyComponent={
                        !aramaLoading ? (
                            <View style={styles.noAramaContainer}>
                                <Text style={styles.noAramaText}>Herhangi bir cari hesap bulunmamaktadır.</Text>
                            </View>
                        ) : null
                    }
                    ListFooterComponent={aramaLoading ? renderLoader : null}
                    onScroll={handleScroll}
                />
            ) : (
                // Arama yapılmadığında paginationlu FlatList
                <FlatList
                    data={cariler}
                    renderItem={renderCustomerItem}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    scrollEventThrottle={16}
                    onEndReached={handleEndReached}
                    onEndReachedThreshold={0.2}
                    ListEmptyComponent={!loading && !error ? <NoCari /> : null}
                    ListFooterComponent={renderLoader}
                    onScroll={handleScroll}
                    contentContainerStyle={{ paddingBottom: height * 0.075 }}
                />
            )}

            {!searchText && (
                <AnimatedFloatingButton 
                onPress={() => navigation.navigate('Cari Ekle')}
                    isVisible={!isScrolledToEnd}
                />

            )}
      

            <CariDetayModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                customer={selectedCustomer}
                navigation={navigation}
                setCariler={setCariler}
            />
        </View>
    );
};

export default CariListe;