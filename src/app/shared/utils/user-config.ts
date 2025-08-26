import { IAffiliatedLabels, ICommonLabels, IDoctorLabels, IPatientLabels, IPhysicianLabels } from "./user.interface";

export const commonLabels = {
    first_name: 'First Name',
    last_name: 'Last Name',
    email: 'Email',
    phone_number: 'Phone Number',
    gender: 'Gender',
    dob: 'DOB',
    address: 'Address Line',
    city: 'City',
    state: 'State',
    zip: 'Zip Code',
    country: 'Country',
} satisfies ICommonLabels;

export const patientLabels = {
    language: 'Language',
    height: 'Height (ft/inches)',
    weight: 'Weight (lbs)'
} satisfies IPatientLabels;

export const doctorLabels = {
    care_method: 'Care Method',
    // practice_name: 'Practice Name',
    speciality: 'Speciality',
    education: 'education'
} satisfies IDoctorLabels;

export const affiliatedLabels = {
    affilated_hospital: 'Affiliated Hospital',
    network_insurance: 'Network Insurance',
    msk_patients: 'Number of MSK Patients',
    workers_compensation_group: 'Affiliated Workers Compensation Group',
    number_of_employees: 'Total Numbers Of Employees',
} satisfies IAffiliatedLabels

export const contactPhysicianLabels = {
    contact_physician_name: 'Name',
    contact_physician_email: 'Email',
    contact_physician_phone: 'Phone Number'
} satisfies IPhysicianLabels