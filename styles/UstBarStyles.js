import { StyleSheet } from 'react-native';
import { colors } from './colors';

const styles = StyleSheet.create({
   safeArea: {
    backgroundColor:  '#333333',
    color: colors.text, 
  },
  container: {
    backgroundColor: colors.MainContainerBackground,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    textAlign: 'start',
  },
  personIcon: {
    marginRight: 10,
  },
  headerText: {
    fontSize: colors.fontSizeText,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default styles;


