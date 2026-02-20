import * as Yup from 'yup';

export const registerSchema = (role: 'customer' | 'seller') =>
  Yup.object().shape({
    first_name: Yup.string().required('First name is required'),

    last_name: Yup.string().required('Last name is required'),

    username: Yup.string()
      .min(4, 'Minimum 4 characters')
      .required('Username is required'),

    email: Yup.string().email('Invalid email').required('Email is required'),

    phone: Yup.string()
      .matches(/^[0-9]{10}$/, 'Enter valid 10 digit phone')
      .required('Phone is required'),

    password: Yup.string()
      .min(6, 'Minimum 6 characters')
      .required('Password is required'),

    confirm_password: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm password is required'),

    business_name:
      role === 'seller'
        ? Yup.string().required('Business name is required')
        : Yup.string(),

    business_address:
      role === 'seller'
        ? Yup.string().required('Business address is required')
        : Yup.string(),

    gst_number:
      role === 'seller'
        ? Yup.string()
            .required('GST number is required')
        : Yup.string(),
  });
