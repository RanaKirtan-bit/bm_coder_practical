import React, {useState} from 'react';
import {
  FlatList,ScrollView,Text,TouchableOpacity,Modal,View,
} from 'react-native';

import {Formik} from 'formik';

import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';

import {signupSchema} from '../../forms/signupSchema';

import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {AuthStackParamList} from '../../navigation/AuthStack';

import styles from './styles';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList>;

const SignupScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  const [roleModalVisible, setRoleModalVisible] = useState(false);

  const roleOptions = [
    'User',
    'CHA',
    'Shipping Agent',
    'Transporter',
    'Liner',
    'Carrier',
    'Documentation',
  ];

  return (
    <Formik
      initialValues={{
        role: '',
        fullName: '',
        email: '',
        phone: '',
        country: '',
        password: '',
        confirmPassword: '',
      }}
      validationSchema={signupSchema}
      onSubmit={values => {
        console.log(values);
      }}>
      {({
        values,
        errors,
        touched,
        handleChange,
        handleSubmit,
        setFieldValue,
      }) => (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.container}>
            
            <Text style={styles.title}>
              Sign Up
            </Text>

            <Text style={styles.subtitle}>
              create your MHA export account.
            </Text>

            <Text style={styles.roleLabel}>
              Select Your Role
            </Text>

            <TouchableOpacity
              style={styles.roleSelector}
              onPress={() => setRoleModalVisible(true)}>
              
              <Text style={styles.roleText}>
                {values.role || 'Choose a role'}
              </Text>

              <Text style={styles.dropdownIcon}>
                ▼
              </Text>

            </TouchableOpacity>

            <Input
              label="Full Name"
              placeholder="Enter Full Name"
              value={values.fullName}
              onChangeText={handleChange('fullName')}
              error={
                touched.fullName
                  ? errors.fullName
                  : undefined
              }
            />

            <Input
              label="Email"
              placeholder="Enter Email"
              value={values.email}
              onChangeText={handleChange('email')}
              error={
                touched.email
                  ? errors.email
                  : undefined
              }
            />

            <Input
              label="Phone"
              placeholder="Enter Phone Number"
              value={values.phone}
              onChangeText={handleChange('phone')}
              error={
                touched.phone
                  ? errors.phone
                  : undefined
              }
            />

            <Input
              label="Country"
              placeholder="Enter Country"
              value={values.country}
              onChangeText={handleChange('country')}
              error={
                touched.country
                  ? errors.country
                  : undefined
              }
            />

            <Input
              label="Password"
              placeholder="Enter Password"
              value={values.password}
              onChangeText={handleChange('password')}
              error={
                touched.password
                  ? errors.password
                  : undefined
              }
            />

            <Input
              label="Confirm Password"
              placeholder="Confirm Password"
              value={values.confirmPassword}
              onChangeText={handleChange('confirmPassword')}
              error={
                touched.confirmPassword
                  ? errors.confirmPassword
                  : undefined
              }
            />

            <Button
              title="Register"
              onPress={handleSubmit as any}
            />

            <View style={styles.loginContainer}>
              <Text>
                Already have an account?
              </Text>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('Login')
                }>
                <Text style={styles.loginLink}>
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

          <Modal
            visible={roleModalVisible}
            transparent
            animationType="fade">

            <TouchableOpacity
              activeOpacity={1}
              style={styles.modalOverlay}
              onPress={() =>
                setRoleModalVisible(false)
              }>

              <View style={styles.modalContent}>
                
                <Text style={styles.modalTitle}>
                  Select Role
                </Text>

                <FlatList
                  data={roleOptions}
                  keyExtractor={item => item}
                  renderItem={({item}) => (
                    <TouchableOpacity
                      style={[
                        styles.optionItem,
                        values.role === item &&
                          styles.selectedOption,
                      ]}
                      onPress={() => {
                        setFieldValue(
                          'role',
                          item,
                        );
                        setRoleModalVisible(
                          false,
                        );
                      }}>

                      <Text
                        style={[
                          styles.optionText,
                          values.role === item &&
                            styles.selectedOptionText,
                        ]}>
                        {item}
                      </Text>

                    </TouchableOpacity>
                  )}
                />
              </View>
            </TouchableOpacity>
          </Modal>
        </>
      )}
    </Formik>
  );
};

export default SignupScreen;