import { StyleSheet, Platform } from 'react-native';
import { colors } from './colors';
import { Dimensions } from 'react-native';

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({
  safeArea: {
    width: '100%',
    backgroundColor: colors.MainContainerBackground,
  },
  wrapper: {
    width: '100%',
    backgroundColor: colors.MainContainerBackground,
  },
  bottomBar: {
    width: '100%',
    backgroundColor: colors.MainContainerBackground,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: colors.border,
    paddingHorizontal: colors.mainPadingHorizantal,
    
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: colors.mainPadingHorizantal/1.6,
    position: 'relative',
    gap:colors.mainPadingHorizantal/8,

  },
  label: {
    color: colors.text,
    fontSize: height * 0.01,
    fontWeight: '700',
    letterSpacing: 0.3,

  },
  // Aktif durum için ek stiller
  activeButton: {
    color: colors.uygulamaRengi,
  },
  activeLabel: {
    color: colors.uygulamaRengi,
  }
});

export default styles;
