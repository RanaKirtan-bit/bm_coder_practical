import React from 'react';
import {
      Text, TouchableOpacity,
} from 'react-native';

import styles from './styles';

interface Props {
      title: string,
      onPress: () => void;
}

const Button = ({
      title, onPress,
}: Props) => {
      return (
            <TouchableOpacity
                  style = {styles.button}
                  onPress={onPress}
            >
            <Text style = {styles.text}>
                  {title}      
            </Text>      

            </TouchableOpacity>
      )
}
export default Button;