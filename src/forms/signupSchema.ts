import * as Yup from 'yup';

export const signupSchema = Yup.object({
      role: Yup.string().required('Please choose a role field option'),
      fullname: Yup.string().required('Full Name is requires'),
      email: Yup.string().email('Invalid Email').required('Email is required'),
      phone: Yup.string().required('Phone is reuired'),
      country: Yup.string().required('Country is required'),
      password: Yup.string().min(8).required('Password is required'),
      confirmPassword: Yup.string().oneOf([Yup.ref('password')]).required('Confirm password is required'),
});