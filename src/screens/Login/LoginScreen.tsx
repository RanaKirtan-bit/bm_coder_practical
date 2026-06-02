import { TouchableOpacity, View, Text } from 'react-native';

import {useContext} from 'react';
import {AuthContext} from '../../context/AuthContext';

import { Formik } from 'formik';

import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';

import { loginSchema } from '../../forms/loginSchma';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import ScreenContainer from '../../components/Container/Container';
import { AuthStackParamList } from '../../navigation/AuthStack';
import AsyncStorage from '@react-native-async-storage/async-storage';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const {signIn} = useContext(AuthContext);
  return (
    <Formik
      initialValues={{
        email: '',
        password: '',
      }}
      validationSchema={loginSchema}
      onSubmit={async values => {
        try {
           await AsyncStorage.setItem('token', 'dummy-jwt-token');
           signIn();
        } catch (error) {
          console.log(error);
        }
      }}
    >
      {({ values, errors, touched, handleChange, handleSubmit }) => (
        <ScreenContainer>
          <View style={{ padding: 20 }}>
            <Input
              label="Email"
              placeholder="Enter Email"
              value={values.email}
              onChangeText={handleChange('email')}
              error={touched.email ? errors.email : undefined}
            />
            <Input
              label="Password"
              placeholder="Enter Password"
              value={values.password}
              onChangeText={handleChange('password')}
              error={touched.password ? errors.password : undefined}
            />
            <Button title="Login" onPress={handleSubmit as any} />
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                marginTop: 20,
              }}
            >
              <Text
                style={{
                  color: '#666',
                }}
              >
                Don't have an account?
              </Text>

              <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text
                  style={{
                    color: '#006A4E',
                    fontWeight: '700',
                    marginLeft: 5,
                  }}
                >
                  Register
                </Text>
              </TouchableOpacity>
            </View>{' '}
          </View>
        </ScreenContainer>
      )}
    </Formik>
  );
};

export default LoginScreen;
