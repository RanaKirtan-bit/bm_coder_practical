import React from "react";
import {View, StyleSheet} from 'react-native';
import styles from "./styles";

const ScreenContainer = ({children}: any) => {
      return <View style = {styles.container}>{children}</View>
}

export default ScreenContainer;