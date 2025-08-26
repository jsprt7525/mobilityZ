const prefixURL = '/main';

export enum URL_ROUTES {
    root = `/`,
    myProfile = `${prefixURL}/profile`,
    dashboard = `${prefixURL}/dashboard`,
    questionnaire = `${prefixURL}/profile/questionnaire`,
    assessment = `${prefixURL}/profile/assessment`
}

export const pageTitles: any = {
    'dashboard': 'Dashboard',
    'appointments-doctorInfo': 'Doctor Details',
    'appointments-doctors': 'Available Doctors',
    'appointments': 'Appointments',
    'profile': 'Profile Details',
    'document-list': 'Documents',
    'profile-assessment': 'Screen 1',
    'community': 'Community',
    'doctor': 'Doctors',
    'doctor-doctorsDetail' : 'Doctor Details',
    'patient': 'Patients',
    'patient-patientsDetail' : 'Patient Details',
    'requests': 'Requests',
    'requests-requestersDetail' : 'Doctor Details',
    'settings' : 'Settings',
    'feedback' : 'Feedbacks',
    'support' : 'Support Queries'
}