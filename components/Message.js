import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideMessage } from '../context/features/message/messageSlice';
import { Text, Animated, Easing } from 'react-native';
import styles from '../styles/MessageStyles';

const Message = () => {
  const dispatch = useDispatch();
  const { state, options } = useSelector((state) => state.message);

  // Tek seferlik animasyon değeri için useRef
  const slideAnim = useRef(new Animated.Value(100)).current;
  const hasShown = useRef(false); // Tek gösterim kontrolü

  useEffect(() => {
    if (state && !hasShown.current) {
      hasShown.current = true;

      // Slide in animation
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }).start();

      if (options.autoHideDuration) {
        const timer = setTimeout(() => {
          dispatch(hideMessage());
          // Reset animasyon değeri bir dahaki kullanım için
          slideAnim.setValue(100);
          hasShown.current = false; 
        }, options.autoHideDuration);

        return () => clearTimeout(timer);
      }
    }
  }, [state, options.autoHideDuration, dispatch, slideAnim]);

  if (!state) return null;

  const backgroundColor =
    options.variant === 'success' ? '#4CAF50' :
    options.variant === 'error' ? '#F44336' :
    options.variant === 'info' ? '#2196F3' :
    '#333';

  return (
    <Animated.View
      style={[
        styles.messageContainer,
        { backgroundColor, transform: [{ translateY: slideAnim }] }
      ]}
    >
      <Text style={styles.messageText}>{options.message}</Text>
    </Animated.View>
  );
};

export default Message;
