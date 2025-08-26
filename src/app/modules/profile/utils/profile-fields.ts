import { CONSTANTS } from '../../../core/utils/app-constants';
import { FieldConfig } from '../../../shared/models/field-config';

//Consent Form Fields
export const DisclaimerFields: Array<FieldConfig> = [
  {
    label: '',
    placeholder: '',
    type: 'radio',
    key: 'consent',
    options: [{ name: 'I accept', value: true }, { name: `I don't accept`, value: false }],
    validations: {
      required: true,
    },
  }
];

//Assessment Form 
export const AssessmentForm: Array<FieldConfig> = [
  {
    label: 'When you were hurt?',
    placeholder: '',
    type: 'calendar',
    key: 'when_hurt',
    maxDate: new Date(),
    errorMessage: {
      required: 'When you were hurt field is required.',
    },
    validations: {
      required: true,
    },
  },
  {
    label: 'How you were hurt?',
    placeholder: '',
    type: 'textarea',
    key: 'how_hurt',
    errorMessage: {
      required: 'How you were hurt field is required.',
    },
    validations: {
      required: true,
      noWhiteSpace: false,
    },
  },
];
// Edit profile of user
export const EditPatientProfile: Array<FieldConfig> = [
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
      maxLength: 30,
      required: true,
      noWhiteSpace: false,
      pattern: CONSTANTS.onlyStringPattern
    },
  },
  {
    label: 'Last Name',
    placeholder: '',
    type: 'text',
    key: 'last_name',
    errorMessage: {
      required: 'Last Name is required.',
      pattern: 'Last Name is not valid.',
    },
    style: {
      textTransform: 'text-transform: capitalize'
    },
    validations: {
      maxLength: 30,
      required: true,
      noWhiteSpace: false,
      pattern: CONSTANTS.onlyStringPattern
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
    label: 'Email',
    placeholder: '',
    type: 'text',
    key: 'email',
    readonly: true
  },
  {
    label: 'Gender',
    placeholder: '',
    type: 'dropdown',
    key: 'gender',
    options: [{ name: 'Male', value: 1 }, { name: 'Female', value: 2 }, { name: 'Others', value: 3 }],
    errorMessage: {
      required: 'Gender is required.',
    },
    validations: { required: true, noWhiteSpace: true },
  },
  {
    label: 'DOB',
    placeholder: '',
    type: 'calendar',
    key: 'dob',
    maxDate: new Date(),
    errorMessage: {
      required: 'DOB is required.',
    },
    validations: { required: true, noWhiteSpace: true },
  },
  {
    label: 'Address Line',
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
    errorMessage: {
      required: 'City is required.',
    },
    style: {
      textTransform: 'text-transform: capitalize'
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
    value: 'USA',
    readonly: true,
    errorMessage: {
      required: 'Country is required.',
      pattern: 'Country is not valid.',
    },
    validations: { required: true, noWhiteSpace: true, pattern: CONSTANTS.onlyStringPattern, maxLength: 30, },
  },
  {
    label: 'Zip Code',
    placeholder: '',
    type: 'number',
    key: 'zip',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'Zip Code is required.',
    },
    validations: { required: true, noWhiteSpace: false, maxLength: 5 },
  },
  {
    label: 'Language',
    placeholder: '',
    type: 'text',
    key: 'language',
    errorMessage: {
      required: 'Language is required.',
      pattern: 'Language is not valid.',
    },
    validations: { required: false, noWhiteSpace: true, pattern: CONSTANTS.onlyStringPattern, maxLength: 30 },
  },
  {
    label: 'Height (ft/inches)',
    placeholder: '0 ft',
    key: 'feet',
    errorMessage: {
      required: 'Height is required.',
    },
    validations: {required : true},
    type: 'dropdown',
    options: [{ name: '1', value: '1' }, { name: '2', value: '2' }, { name: '3', value: '3' }, { name: '4', value: '4' }, { name: '5', value: '5' }, { name: '6', value: '6' }, { name: '7', value: '7' }],
  },
  {
    placeholder: '0 inches',
    key: 'inches',
    type: 'dropdown',
    options: [{ name: '0', value: '0' }, { name: '1', value: '1' }, { name: '2', value: '2' }, { name: '3', value: '3' }, { name: '4', value: '4' }, { name: '5', value: '5' }, { name: '6', value: '6' }, { name: '7', value: '7' }, { name: '8', value: '8' }, { name: '9', value: '9' }, { name: '10', value: '10' }, { name: '11', value: '11' }],
  },
  {
    label: 'Weight (lbs)',
    placeholder: '',
    type: 'number',
    key: 'weight',
    errorMessage: {
      required: 'Weight is required.',
    },
    validations: { required: true, noWhiteSpace: true, maxLength: 3 },
  },

];

// Edit profile of doctor
export const EditDoctorProfile: Array<FieldConfig> = [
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
      noWhiteSpace: false,
      pattern: CONSTANTS.onlyStringPattern,
      maxLength: 30
    },
  },
  {
    label: 'Email',
    placeholder: '',
    type: 'text',
    key: 'email',
    readonly: true
  },
  {
    label: 'Phone Number',
    placeholder: '',
    type: 'mask',
    key: 'phone_number',
    maskPattern: '999 999-9999',
    errorMessage: {
      required: 'Phone number is required.',
    },
    validations: { required: true, noWhiteSpace: true },
  },
  {
    label: 'Gender',
    placeholder: '',
    type: 'dropdown',
    key: 'gender',
    options: [{ name: 'Male', value: 1 }, { name: 'Female', value: 2 }, { name: 'Others', value: 3 }],
    errorMessage: {
      required: 'Gender is required.',
    },
    validations: { required: true, noWhiteSpace: true },
  },
  {
    label: 'Address Line',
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
    label: 'Zip Code',
    placeholder: '',
    type: 'number',
    key: 'zip',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'Zip Code is required.',
    },
    validations: { required: true, noWhiteSpace: false, maxLength: 5 },
  },
  {
    label: 'Country',
    placeholder: '',
    type: 'text',
    key: 'country',
    value: 'USA',
    readonly: true,
    errorMessage: {
      required: 'Country is required.',
      pattern: 'Country is not valid.',
    },
    validations: { required: true, noWhiteSpace: true, pattern: CONSTANTS.onlyStringPattern },
  },
  {
    label: 'Care Method',
    placeholder: '',
    type: 'text',
    key: 'care_method',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'Care Method is required.',
    },
    validations: { required: true, noWhiteSpace: false, maxLength: 30 },
  },
  {
    label: 'Language',
    placeholder: '',
    type: 'text',
    key: 'language',
    errorMessage: {
      required: 'Language is required.',
    },
    validations: { required: true, noWhiteSpace: true, maxLength: 30 },
  },
  {
    label: 'Speciality',
    placeholder: '',
    type: 'text',
    key: 'speciality',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'Speciality is required.',
    },
    validations: { required: true, noWhiteSpace: false, maxLength: 30 },
  },
  {
    label: 'Education',
    placeholder: '',
    type: 'text',
    key: 'education',
    style: {
      textTransform: 'text-transform: capitalize'
    },
    errorMessage: {
      required: 'Education is required.',
    },
    validations: { required: true, noWhiteSpace: false, maxLength: 30 },
  },
  // {
  //   label: 'Practice Name',
  //   placeholder: '',
  //   type: 'text',
  //   key: 'practice_name',
  //   style: {
  //     textTransform: 'text-transform: capitalize'
  //   },
  //   errorMessage: {
  //     required: 'Practice Name is required.',
  //   },
  //   validations: { required: true, noWhiteSpace: false, maxLength: 50 },
  // },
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
    label: 'Educational Training',
    placeholder: '',
    type: 'text',
    key: 'education_training',
    errorMessage: {
      required: 'Educational Training is required.'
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
    validations: { required: true, noWhiteSpace: false, maxLength: 60 },
  },
];

export const EditAdminProfile: Array<FieldConfig> = [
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
      maxLength: 30,
      required: true,
      noWhiteSpace: false,
      pattern: CONSTANTS.onlyStringPattern
    },
  },
  {
    label: 'Last Name',
    placeholder: '',
    type: 'text',
    key: 'last_name',
    errorMessage: {
      required: 'Last Name is required.',
      pattern: 'Last Name is not valid.',
    },
    style: {
      textTransform: 'text-transform: capitalize'
    },
    validations: {
      maxLength: 30,
      required: true,
      noWhiteSpace: false,
      pattern: CONSTANTS.onlyStringPattern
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
    label: 'Email',
    placeholder: '',
    type: 'text',
    key: 'email',
    readonly: true
  }
];

//Feedback Form Fields
export const FeedbackFormFields: Array<FieldConfig> = [
  {
    label: 'Are you satisfied with your experience?',
    placeholder: '',
    type: 'radio',
    key: 'satisfied_experience',
    options: [
      { name: 'Yes', value: 'yes' },
      { name: 'No', value: 'no' }
    ],
    errorMessage: {
      required: 'Please select an option',
    },
    validations: {
      required: true,
      noWhiteSpace: true
    }
  },
  {
    label: 'Enter your message below',
    placeholder: '',
    type: 'textarea',
    key: 'message',
    errorMessage: {
      required: 'Message is required.'
    },
    validations: {
      required: true
    }
  },
  {
    label: 'We may want to contact you about your feedback. If you agree, provide your contact details.',
    placeholder: '',
    type: 'text',
    key: 'email',
    style: {
      textTransform: 'text-transform: lowercase'
    },
    validations: {
      maxLength: 50
    }
  }
];
