import { CONSTANTS } from '../../../core/utils/app-constants';
import {
  FieldConfig,
  SectionConfig,
} from '../../../shared/models/field-config';

//Login Form Fields
export const LoginFields: Array<FieldConfig> = [
  {
    label: 'Email',
    placeholder: '',
    type: 'text',
    key: 'email',
    style: {
      textTransform: 'text-transform: lowercase',
    },
    errorMessage: {
      required: 'Email is required.',
      pattern: 'Please enter a valid email',
    },
    validations: {
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.emailPattern,
      maxLength: 50
    },
  },
  {
    label: 'Password',
    placeholder: '',
    type: 'password',
    key: 'password',
    errorMessage: {
      required: 'Password is required.',
      pattern: 'Password must be alphanumeric and should contain atleast 1 special character.',
      length: 'Password must be of 8 characters.',
    },
    validations: {
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.passwordPattern,
      minLength: 8,
      maxLength: 30,
    },
  },
];

//Signup form Fields
export const SignupFields: Array<FieldConfig> = [
  {
    label: 'First Name',
    placeholder: '',
    type: 'text',
    key: 'first_name',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'First Name is required.',
      pattern: 'First Name is not valid.',
    },
    validations: {
      required: true,
      noWhiteSpace: false,
      pattern: CONSTANTS.onlyStringPattern,
      maxLength: 30
    },
  },
  {
    label: 'Last Name',
    placeholder: '',
    type: 'text',
    key: 'last_name',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'Last Name is required.',
      pattern: 'Last Name is not valid.',
    },
    validations: {
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.onlyStringPattern,
      maxLength: 30
    },
  },
  {
    label: 'Email',
    placeholder: '',
    type: 'text',
    key: 'email',
    style: {
      textTransform: 'text-transform: lowercase'
    },
    errorMessage: {
      required: 'Email is required.',
      pattern: 'Please enter a valid Email',
    },
    validations: {
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.emailPattern,
      maxLength: 50
    },
  },
  {
    label: 'Phone Number',
    placeholder: '',
    type: 'mask',
    key: 'phone_number',
    maskPattern: '999 999-9999',
    errorMessage: {
      required: 'Phone Number is required.',
    },
    validations: { required: true, noWhiteSpace: true },
  },
  {
    label: 'Password',
    placeholder: '',
    type: 'password',
    errorMessage: {
      required: 'Password is required.',
      pattern: 'Password must be alphanumeric and should contain atleast 1 special character.',
      length: 'Password must be of 8 characters',
    },
    key: 'password',
    validations: {
      maxLength: 30,
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.passwordPattern,
      minLength: 8,
    },
  },
  {
    label: 'Confirm Password',
    placeholder: '',
    type: 'password',
    key: 'confirm_password',
    errorMessage: {
      required: 'Confirm Password is required.',
      notMatch: 'Passwords do not match.',
    },
    validations: { required: true, noWhiteSpace: true, maxLength: 30 },
  },
  {
    label: 'Address',
    placeholder: '',
    type: 'text',
    key: 'address',
    errorMessage: {
      required: 'Address is required.',
    },
    validations: { required: true, noWhiteSpace: false, maxLength: 100 },
  },
  {
    label: 'City',
    placeholder: '',
    type: 'text',
    key: 'city',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'City is required.',
    },
    validations: { required: true, noWhiteSpace: false, maxLength: 40 },
  },
  {
    label: 'State',
    placeholder: '',
    type: 'text',
    key: 'state',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'State is required.',
    },
    validations: { required: true, noWhiteSpace: false, maxLength: 40 },
  },
  {
    label: 'Country',
    placeholder: '',
    type: 'text',
    key: 'country',
    readonly: true,
    value: 'USA',
    errorMessage: {
      required: 'Country is required.',
    },
  },
  {
    label: 'Insurance',
    placeholder: '',
    type: 'dropdown',
    key: 'insurance',
    options: [
      { name: 'Yes', value: 1 },
      { name: 'No', value: 0 },
    ],
    errorMessage: {
      required: 'Insurance is required.',
    },
    validations: { required: true, noWhiteSpace: true },
  },
];

//Forgot Password Form Fields
export const ForgotPasswordFields: Array<FieldConfig> = [
  {
    label: 'Email',
    placeholder: '',
    type: 'text',
    key: 'email',
    style: {
      textTransform: 'text-transform: lowercase'
    },
    errorMessage: {
      required: 'Email is required.',
      pattern: 'Please enter a valid email',
    },
    validations: {
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.emailPattern,
      maxLength: 50
    },
  },
];

//Forgot Password Form Fields
export const AuthChangePasswordFields: Array<FieldConfig> = [
  {
    label: 'New Password',
    placeholder: '',
    type: 'password',
    errorMessage: {
      required: 'New Password is required.',
      pattern: 'Password must be alphanumeric and should contain atleast 1 special character.',
      length: 'Password must be of 8 characters.',
    },
    key: 'password',
    validations: {
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.passwordPattern,
      minLength: 8,
      maxLenth: 30
    },
  },
  {
    label: 'Confirm Password',
    placeholder: '',
    type: 'password',
    key: 'confirm_password',
    errorMessage: {
      required: 'Confirm password is required.',
      notMatch: 'Passwords do not match.',
    },
    validations: { required: true, noWhiteSpace: true, maxLength: 30 },
  },
];

//Employer Signup Form Fields
export const EmployerFormFields: Array<SectionConfig> = [
  {
    sectionHeading: 'Personal Details',
    key: '',
    configs: [
      {
        label: 'First Name',
        placeholder: '',
        type: 'text',
        key: 'first_name',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'First Name is required.',
          pattern: 'First Name is not valid.',
        },
        validations: {
          required: true,
          noWhiteSpace: false,
          pattern: CONSTANTS.onlyStringPattern,
          maxLength: 30,
        },
      },
      {
        label: 'Last Name',
        placeholder: '',
        type: 'text',
        key: 'last_name',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'Last Name is required.',
          pattern: 'Last Name is not valid.',
        },
        validations: {
          required: true,
          noWhiteSpace: false,
          pattern: CONSTANTS.onlyStringPattern,
          maxLength: 30,
        },
      },
      {
        label: 'Email',
        placeholder: '',
        type: 'text',
        key: 'email',
        style: {
          textTransform: 'text-transform: lowercase'
        },
        errorMessage: {
          required: 'Email is required.',
          pattern: 'Please enter a valid email',
        },
        validations: {
          required: true,
          noWhiteSpace: true,
          pattern: CONSTANTS.emailPattern,
          maxLength: 50
        },
      },
      {
        label: 'Phone Number',
        placeholder: '',
        type: 'mask',
        key: 'phone',
        maskPattern: '999 999-9999',
        errorMessage: {
          required: 'Phone Number is required.',
        },
        validations: {
          required: true,
        },
      },
      {
        label: 'Address Line',
        placeholder: '',
        type: 'text',
        key: 'location',
        errorMessage: {
          required: 'Address is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 100 },
      },
      {
        label: 'City',
        placeholder: '',
        type: 'text',
        key: 'city',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'City is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 40 },
      },
      {
        label: 'State',
        placeholder: '',
        type: 'text',
        key: 'state',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'State is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 40 },
      },
      {
        label: 'Country',
        placeholder: '',
        type: 'text',
        key: 'country',
        readonly: true,
        value: 'USA',
        errorMessage: {
          required: 'Country is required.',
        },
        validations: { required: true, noWhiteSpace: true },
      },
      {
        label: 'Zip Code',
        placeholder: '',
        type: 'number',
        key: 'zip',
        errorMessage: {
          required: 'Zip Code is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 5 },
      },
    ],
  },
  {
    sectionHeading: 'Affiliated Hospital Details',
    key: '',
    configs: [
      {
        label: 'Affiliated Hospital',
        placeholder: '',
        type: 'text',
        key: 'affilated_hospital',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'Affiliated Hospital is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 50 },
      },
      {
        label: 'Network Insurance',
        placeholder: '',
        type: 'text',
        key: 'network_insurance',
        errorMessage: {
          required: 'Network Insurance is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 50 },
      },
      {
        label: 'Number Of MSK Patients',
        placeholder: '',
        type: 'number',
        key: 'msk_patients',
        errorMessage: {
          required: 'Number Of MSK Patients is required.',
        },
        validations: { required: true, noWhiteSpace: true, maxLength: 6 },
      },
      {
        label: 'Affiliated Workers Compensation Group',
        placeholder: '',
        type: 'text',
        key: 'workers_compensation_group',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'Affiliated Workers Compensation Group is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 50 },
      },
      {
        label: 'Total Numbers Of Employees',
        placeholder: '',
        type: 'number',
        key: 'number_of_employes',
        errorMessage: {
          required: 'Total Numbers Of Employees is required.',
        },
        validations: { required: true, noWhiteSpace: true, maxLength: 6 },
      },
    ],
  },
  {
    sectionHeading: 'Contact Physician on Team',
    key: '',
    configs: [
      {
        label: 'Name',
        placeholder: '',
        type: 'text',
        key: 'contact_physician_name',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'Name is required.',
          pattern: 'Name is not valid.',
        },
        validations: {
          required: true,
          noWhiteSpace: false,
          pattern: CONSTANTS.onlyStringPattern,
          maxLength: 50
        },
      },
      {
        label: 'Email',
        placeholder: '',
        type: 'text',
        key: 'contact_physician_email',
        style: {
          textTransform: 'text-transform: lowercase'
        },
        errorMessage: {
          required: 'Email is required.',
          pattern: 'Please enter a valid email',
        },
        validations: {
          required: true,
          noWhiteSpace: true,
          pattern: CONSTANTS.emailPattern,
          maxLength: 50
        },
      },
      {
        label: 'Phone Number',
        placeholder: '',
        type: 'mask',
        key: 'contact_physician_phone',
        maskPattern: '999 999-9999',
        errorMessage: {
          required: 'Phone Number is required.',
        },
        validations: { required: true, noWhiteSpace: true, },
      },
    ],
  },
];

//Providers SignUp Fields
export const ProvidersFormFields: Array<SectionConfig> = [
  {
    sectionHeading: 'Personal Details',
    key: '',
    configs: [
      {
        label: 'First Name',
        placeholder: '',
        type: 'text',
        key: 'first_name',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'First Name is required.',
          pattern: 'First Name is not valid.',
        },
        validations: {
          required: true,
          noWhiteSpace: false,
          pattern: CONSTANTS.onlyStringPattern,
          maxLength: 30,
        },
      },
      {
        label: 'Last Name',
        placeholder: '',
        type: 'text',
        key: 'last_name',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'Last Name is required.',
          pattern: 'Last Name is not valid.',
        },
        validations: {
          required: true,
          noWhiteSpace: false,
          pattern: CONSTANTS.onlyStringPattern,
          maxLength: 30,
        },
      },
      {
        label: 'Email',
        placeholder: '',
        type: 'text',
        key: 'email',
        style: {
          textTransform: 'text-transform: lowercase'
        },
        errorMessage: {
          required: 'Email is required.',
          pattern: 'Please enter a valid email',
        },
        validations: {
          required: true,
          noWhiteSpace: true,
          pattern: CONSTANTS.emailPattern,
          maxLength: 50
        },
      },
      {
        label: 'Phone Number',
        placeholder: '',
        type: 'mask',
        key: 'phone',
        maskPattern: '999 999-9999',
        errorMessage: {
          required: 'Phone Number is required.',
        },
        validations: {
          required: true,
        },
      },
      {
        label: 'Address',
        placeholder: '',
        type: 'text',
        key: 'location',
        errorMessage: {
          required: 'Address is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 100 },
      },
      {
        label: 'City',
        placeholder: '',
        type: 'text',
        key: 'city',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'City is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 40 },
      },
      {
        label: 'State',
        placeholder: '',
        type: 'text',
        key: 'state',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'State is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 40 },
      },
      {
        label: 'Country',
        placeholder: '',
        type: 'text',
        key: 'country',
        readonly: true,
        value: 'USA',
        errorMessage: {
          required: 'Country is required.',
        },
        validations: { required: true, noWhiteSpace: true },
      },
      {
        label: 'Zip Code',
        placeholder: '',
        type: 'number',
        key: 'zip',
        errorMessage: {
          required: 'Zip Code is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 5 },
      },
    ],
  },
  {
    sectionHeading: 'Affiliated Hospital Details',
    key: '',
    configs: [
      {
        label: 'Affiliated Hospital',
        placeholder: '',
        type: 'text',
        key: 'affilated_hospital',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'Affiliated Hospital is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 50 },
      },
      {
        label: 'Network Insurance',
        placeholder: '',
        type: 'text',
        key: 'network_insurance',
        errorMessage: {
          required: 'Network Insurance is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 50 },
      },
      {
        label: 'Number Of MSK Patients',
        placeholder: '',
        type: 'number',
        key: 'msk_patients',
        errorMessage: {
          required: 'Number Of MSK Patients is required.',
        },
        validations: { required: true, noWhiteSpace: true, maxLength: 6 },
      },
      {
        label: 'Affiliated Workers Compensation Group',
        placeholder: '',
        type: 'text',
        key: 'workers_compensation_group',
        style: {
          textTransform: 'text-transform: capitalize'
        },
        errorMessage: {
          required: 'Affiliated Workers Compensation Group is required.',
        },
        validations: { required: true, noWhiteSpace: false, maxLength: 50 },
      }
    ]
  }
];

//Change password fields
export const ChangePasswordField: Array<FieldConfig> = [
  {
    label: 'Old Password',
    placeholder: '',
    type: 'password',
    key: 'old_password',
    errorMessage: {
      required: 'Old password is required.',
      pattern: 'Password must be alphanumeric and should contain atleast 1 special character.',
      length: 'Password must be of 8 characters.',
    },
    validations: {
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.passwordPattern,
      minLength: 8,
      maxLength: 30,
    },
  },
  {
    label: 'New Password',
    placeholder: '',
    type: 'password',
    key: 'new_password',
    errorMessage: {
      required: 'New password is required.',
      pattern: 'Password must be alphanumeric and should contain atleast 1 special character.',
      length: 'Password must be of 8 characters.',
    },
    validations: {
      required: true,
      noWhiteSpace: true,
      pattern: CONSTANTS.passwordPattern,
      minLength: 8,
      maxLength: 30,
    },
  },
  {
    label: 'Confirm Password',
    placeholder: '',
    type: 'password',
    key: 'confirm_password',
    errorMessage: {
      required: 'Confirm password is required.',
      notMatch: 'Passwords do not match.',
    },
    validations: {
      required: true,
      noWhiteSpace: true,
      maxLength: 30,
    },
  },
];

export const supportFormFields: Array<SectionConfig> = [
  {
    sectionHeading: 'Support Details',
    key: '',
    configs: [
      {
        label: 'Issue',
        placeholder: '',
        type: 'text',
        key: 'Issue',
        errorMessage: {
          required: 'Issue  is required.'
        },
        validations: {
          required: true,
          noWhiteSpace: false
        }
      },
      {
        label: 'Description',
        placeholder: '',
        type: 'textarea',
        key: 'Description',
        errorMessage: {
          required: 'Description is required',
        },
        validations: {
          required: true,
          noWhiteSpace: false,
        }
      }
    ]
  }
];