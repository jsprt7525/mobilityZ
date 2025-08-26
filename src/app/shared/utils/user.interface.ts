export interface ICommonLabels {
    first_name: string,
    last_name: string,
    email: string,
    phone_number: string,
    gender: string,
    dob?: string,
    address: string,
    city: string,
    state: string,
    zip: string,
    country: string,
}

export interface IPatientLabels {
    language: string
    height: string,
    weight: string
}

export interface IDoctorLabels {
    care_method: string,
    // practice_name: string,
    speciality: string,
    education: string
}

export interface IAffiliatedLabels {
    affilated_hospital: string,
    network_insurance: string,
    msk_patients: string,
    workers_compensation_group: string,
    number_of_employees: string,
}

export interface IPhysicianLabels {
    contact_physician_name: string,
    contact_physician_email: string,
    contact_physician_phone: string
}