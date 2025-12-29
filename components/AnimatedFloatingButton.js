import React, { useRef, useEffect } from 'react';
import { TouchableOpacity, Animated, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { colors } from '../styles/colors';

const { height } = Dimensions.get('window');

const AnimatedFloatingButton = ({ onPress, isVisible = true }) => {
    const buttonAnimation = useRef(new Animated.Value(isVisible ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(buttonAnimation, {
            toValue: isVisible ? 1 : 0,
            duration: 300,
            useNativeDriver: true,
        }).start();
    }, [isVisible, buttonAnimation]);

    const translateYInterpolate = buttonAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [height * 0.2, 0],
        extrapolate: 'clamp'
    });

    const opacityInterpolate = buttonAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
        extrapolate: 'clamp'
    });

    if (!isVisible && buttonAnimation._value === 0) return null;

    return (
        <Animated.View 
            style={[
                styles.addButton,
                {
                    transform: [{ translateY: translateYInterpolate }],
                    opacity: opacityInterpolate
                }
            ]}
        >
            <TouchableOpacity 
                onPress={onPress}
                style={styles.addButtonTouchable}
                activeOpacity={0.8}
            >
                <Icon name="plus" size={colors.iconHeight} color="#fff" />
            </TouchableOpacity>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    addButton: {
        position: 'absolute',
        bottom: height * 0.03,
        right: colors.mainPadingHorizantal,
        zIndex: 1000,
    },
    addButtonTouchable: {
        backgroundColor: colors.uygulamaRengi,
        width: height * 0.07,
        height: height * 0.07,
        borderRadius: height * 0.035,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: colors.border,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
    }
});

export default AnimatedFloatingButton; 