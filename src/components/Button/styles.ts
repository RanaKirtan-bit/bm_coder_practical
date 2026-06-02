import {StyleSheet} from 'react-native';
import Colors from '../../constants/colors';

export default StyleSheet.create({
      button: {
            backgroundColor: Colors.primary,
            height: 50,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 5,
      },

      text: {
            color: Colors.white,
            fontWeight: '600',
            fontSize: 16,
      }
})