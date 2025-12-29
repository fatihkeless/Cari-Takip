import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, FlatList, Dimensions, ActivityIndicator } from 'react-native';
import { styles } from '../styles/HareketSecStyles';
import Icon from 'react-native-vector-icons/FontAwesome';
import { colors } from '../styles/colors';
import axios from 'axios';
import { API_ROUTES } from '../utils/constant';
import NoHareketSec from '../components/NoHareketSec';
import VektorIcons from 'react-native-vector-icons/Ionicons';
import HareketSecHakkindaModel from '../components/HareketSecHakkindaModel';

const HareketSec = () => {
    const [searchText, setSearchText] = useState('');
    const [hareketler, setHareketler] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const [arama, setArama] = useState([]);
    const [aramaLoading, setAramaLoading] = useState(true);

    const [selectedHareket, setSelectedHareket] = useState(null);
    const [modalHakkindaVisible, setModalHakkindaVisible] = useState(false);

    const { height } = Dimensions.get('window');

    useEffect(() => {
        const fetchData = async () => {
            setAramaLoading(true);
            try {
                const response = await axios.get(API_ROUTES.HAREKETLER_ARAMA);
                setArama(response.data);
                // console.log("arama",response.data)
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
                    const response = await axios.get(API_ROUTES.TUM_HAREKETLER, {
                        params: {
                            page: page
                        }
                    });
                    // console.log("res:",response.data.results)
                    setHareketler(prevReminders => [...prevReminders, ...response.data.results]);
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
        if (hasMore && !loading && hareketler.length > 0) {
            setPage(prevPage => prevPage + 1);
        }
    };


    const fetchDataSelected = async () => {
        setLoading(true);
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

    const handleHareketPress = (item) => {
        setSelectedHareket(item)
        setModalHakkindaVisible(true)
    };


    
    const formatDate = (isoString) => {
    if (!isoString) return '';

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

    const filteredData = searchText
    ? arama
        .filter(item =>
            item.cari.company_name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.cari.name.toLowerCase().includes(searchText.toLowerCase()) ||
            item.hareket_no.toLowerCase().includes(searchText.toLowerCase())
        )
        .sort((a, b) => {
            const aStarts = a.cari.company_name.toLowerCase().startsWith(searchText.toLowerCase()) || 
                            a.cari.name.toLowerCase().startsWith(searchText.toLowerCase()) ||
                            a.hareket_no.toLowerCase().startsWith(searchText.toLowerCase());

            const bStarts = b.cari.company_name.toLowerCase().startsWith(searchText.toLowerCase()) || 
                            b.cari.name.toLowerCase().startsWith(searchText.toLowerCase()) ||
                            b.hareket_no.toLowerCase().startsWith(searchText.toLowerCase());

            if (aStarts && !bStarts) return -1;
            if (!aStarts && bStarts) return 1;
            return 0;
        })
    : [];


    return (
        <View style={styles.container}>
             {(searchText || hareketler.length>0) && (
                <>
                
                <Text style={styles.title}>HAREKET SEÇ</Text>
                <TextInput
                    style={styles.searchInput}
                    placeholder="Kişi, firma veya hareket no arayın."
                    placeholderTextColor={colors.text}
                    value={searchText}
                    onChangeText={handleSearchTextChange}
                />
                </>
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
                />
            ) : (
                // Arama yapılmadığında paginationlu FlatList
                <FlatList
                    data={hareketler}
                    renderItem={renderHareket}
                    keyExtractor={(item) => item.id.toString()}
                    showsVerticalScrollIndicator={false}
                    scrollEventThrottle={16}
                    onEndReached={handleEndReached}
                    onEndReachedThreshold={0.2}
                    ListEmptyComponent={!loading && !error ? <NoHareketSec /> : null}
                    ListFooterComponent={renderLoader}
                    contentContainerStyle={{ paddingBottom: height * 0.075 }}
                />
            )}

            <HareketSecHakkindaModel
                visible={modalHakkindaVisible}
                onClose={() => setModalHakkindaVisible(false)}
                selectedHareket={selectedHareket}
            />
        </View>
    );
};

export default HareketSec;