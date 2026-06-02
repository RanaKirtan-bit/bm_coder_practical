/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import LoginScreen from './src/screens/Login/LoginScreen';
import RootNavigator from './src/navigation/RootNavigator';

function App() {
  return (
    <RootNavigator />
  );
}

export default App;
