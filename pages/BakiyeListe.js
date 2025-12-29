import React, { useState,useEffect } from 'react';
import { View, Dimensions, Text, TouchableOpacity, FlatList,TextInput,ActivityIndicator } from 'react-native';
import { styles } from '../styles/BakiyeListeStyles';
import { API_ROUTES } from '../utils/constant';
import axios from 'axios';
import { colors } from '../styles/colors';
import NoBakiye from '../components/NoBakiye';
import Icon from 'react-native-vector-icons/FontAwesome';
import BakiyeModal from '../components/BakiyeModal';
import VektorIcons from 'react-native-vector-icons/Ionicons';


const BakiyeListe = ({ navigation }) => {
    const [searchText, setSearchText] = useState('');
    const [selectedBakiye, setSelectedBakiye] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    const [bakiyeler,setBakiyeler] = useState([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const [aramaLoading,setAramaLoading] = useState(true);
    const [arama,setArama] = useState([])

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
                    setBakiyeler(prevReminders => [...prevReminders, ...response.data.results]);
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
        if (hasMore && !loading && bakiyeler.length > 0) {
            setPage(prevPage => prevPage + 1);
        }
    };




    const fetchDataSelected = async () => {
        setLoading(true);
        if(error){
          setError(false)
        }
        setBakiyeler([]);
        try {
             const response = await axios.get(API_ROUTES.CARILER, {
                params: {
                    page: 1
                }
            });

            // console.log("res:",response.data.results)
            setBakiyeler(response.data.results);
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


    const handleCustomerPress = (item) => {
        setSelectedBakiye(item)
        setModalVisible(true);
    };



    const renderHareketItem = ({ item }) => (
            <TouchableOpacity
                style={styles.bakiyeItem}
                onPress={() => handleCustomerPress(item)}
            >
                 <View style={styles.firstContainer}>
                    <View style={styles.bakiyeContent}>
                        <View style={styles.bakiyeDetails}>
                            <Text style={styles.bakiyeIsim}>{item.cari_no}</Text>
                            <Text style={styles.bakiyeFirma}>{item.company_name}</Text>
                        </View>
                         <View style={styles.arrowContainer}>
                            <VektorIcons name="chevron-forward-outline" size={height * 0.025} color={colors.thirdText} />
                        </View>
                    </View>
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

    const shouldShowNoBakiye = () => {
        if (searchText) {
            // Arama yapılıyorsa: aramaLoading false ve filteredData boş ise
            return !aramaLoading && filteredData.length === 0;
        } else {
            // Arama yapılmıyorsa: loading false, error false ve bakiyeler boş ise
            return !loading && !error && bakiyeler.length === 0;
        }
    };

    

    return(
        <View style={styles.container}>
            {!shouldShowNoBakiye() && (
            <Text style={styles.containerTitle}>BAKİYELER</Text>
            )}
            
            {!shouldShowNoBakiye() && (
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
                    renderItem={renderHareketItem}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    scrollEventThrottle={16}
                    ListEmptyComponent={!aramaLoading ? <NoBakiye /> : null}
                    ListFooterComponent={aramaLoading ? renderLoader : null}
                />
            ) : (
                // Arama yapılmadığında paginationlu FlatList
                <FlatList
                    data={bakiyeler}
                    renderItem={renderHareketItem}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    scrollEventThrottle={16}
                    onEndReached={handleEndReached}
                    onEndReachedThreshold={0.2}
                    ListEmptyComponent={!loading && !error ? <NoBakiye /> : null}
                    ListFooterComponent={renderLoader}
                    contentContainerStyle={{ paddingBottom: height * 0.075 }}
                />
            )}
   
            <BakiyeModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                selectedBakiye={selectedBakiye}
            />
        </View>
    );
};

export default BakiyeListe;
