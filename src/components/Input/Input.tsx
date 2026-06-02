import React from 'react';
import {
      View, Text, TextInput,
} from 'react-native';
import styles from './styles';

interface Props {
      label: string, 
      value: string,
      placeholder: string,
      error?: string,
      onChangeText: (text: string) => void;
}

const Input = ({
      label, value, placeholder, error, onChangeText,
}: Props) => {
      return (
            <View style = {styles.container}>
                  <Text style = {styles.label}>
                        {label}
                  </Text>

                  <TextInput 
                        style = {styles.input}
                        value = {value}
                        placeholder={placeholder}
                        placeholderTextColor="#666"
                        onChangeText={onChangeText}
                  />

                  {
                        error && (
                              <Text style = {styles.error}>
                                    {error}
                              </Text>
                        )
                  }
            </View>
      )
}

export default Input;