import { environment } from '../../../environments/environment';

export class AppInitialize {
  //Api used on application initialization and to fetch basic info.
  public static initializeData = `${environment.apiURl}/user/websiteInfo`;
}

//Auth Urls
export class AuthURL {
  public static login = environment.isAdminEnv ? `${environment.apiURl}/user/adminLogin` : `${environment.apiURl}/user/login`;
  public static signUp = `${environment.apiURl}/user/signUp`;
  public static forgotPassword = `${environment.apiURl}/user/forgotPassword`;
  public static verifyOtp = `${environment.apiURl}/user/emailVerify`;
  public static forgotPasswordOtp = `${environment.apiURl}/user/forgotVerifyOtp`;
  public static changePassword = `${environment.apiURl}/user/updatePassword`;
  public static forgotPasswordChange = `${environment.apiURl}/user/changePassword`;
  public static employerSignUp = `${environment.apiURl}/user/employerSignUp`;
  public static verifyConsent = `${environment.apiURl}/user/verifyConsent`;
  public static logout = `${environment.apiURl}/user/logout`;
  public static twoFactorAuthentication = `${environment.apiURl}/user/twoFaAuthenticate`;
}

//Profile Urls
export const profileURl: any = {
  fetchPatientInfo: `${environment.apiURl}/user/info`,
  fetchDoctorInfo: `${environment.apiURl}/user/doctorInfo`,
  disclaimerConsent: `${environment.apiURl}/user/consent`,
  getQuestionnaireForm: (id: string) => `${environment.apiURl}/questionnaire/questionnaire/${id}`,
  saveQuestionnaire: `${environment.apiURl}/patient/saveQuestionnaire`,
  getAssessment: `${environment.apiURl}/questionnaire/questionnaireType`,
  saveAssessment: `${environment.apiURl}/patient/assessment`,
  updatePatientProfile: `${environment.apiURl}/user/updateProfile`,
  updateAdminProfile: `${environment.apiURl}/user/updateProfileOfAdmin`,
  updateDoctorProfile: `${environment.apiURl}/user/updateDoctorProfile`,
  uploadProfilePicture: `${environment.apiURl}/user/uploadProfilePic`,
  uploadInjuryPicture: `${environment.apiURl}/user/uploadToS3`,
  updatePatientProfileByAdmin: (id: string) => `${environment.apiURl}/user/patientUpdate/${id}`,
  updateDoctorProfileByAdmin: (id: string) => `${environment.apiURl}/user/doctorUpdate/${id}`,
}

//Appointment Urls
export const appointmentUrls = {
  //Slots URls
  getSlots: `${environment.apiURl}/doctor/listSlots`,
  saveSlot: `${environment.apiURl}/doctor/saveSlots`,
  approveSlot: `${environment.apiURl}/doctor/approveSlot`,


  updateSlot: (slotId: string) => `${environment.apiURl}/doctor/edit-slot/${slotId}`,
  deleteSlot: (slotId: string) => `${environment.apiURl}/doctor/slot/${slotId}`,
  //Appointment table URLs
  getAppointmentDetails: (type: string, isDoctor: boolean) => `${environment.apiURl}/${isDoctor ? 'doctor/appointment' : 'patient/allAppointment'}?type=${type}`,
  getAdminAppointmentDetails: (type: string) => `${environment.apiURl}/admin/appointment?type=${type}`, //Api for admin

  //Add Appointment
  getDoctors: `${environment.apiURl}/user/doctors`,
  getDoctorInfo: (userId: string) => `${environment.apiURl}/user/doctorInfo/${userId}`,
  //Book Appointment
  getAvailableSlots: (params: any) => `${environment.apiURl}/patient/appointments/${params.doctorId}?month=${params.month}&year=${params.year}`,
  bookSlot: `${environment.apiURl}/patient/bookSlot`,
  rescheduleSlot: `${environment.apiURl}/patient/rescheduleSlot`,
  cancelAppointment: `${environment.apiURl}/patient/cancelAppointment`,

  paymentSuccess: `${environment.apiURl}/payment/webhook/success`,
  markAsRefund: `${environment.apiURl}/admin/updateAppointment`,
};

//Document Urls
export const documentUrls = {
  uploadDocument: `${environment.apiURl}/user/uploadDocument`,
  uploadProfilePicture: `${environment.apiURl}/user/uploadProfilePic`,
  getDocuments: `${environment.apiURl}/user/userDocuments`,
  viewDocument: (id: string) => `${environment.apiURl}/user/documentDetails/${id}`,
  deleteDocument: (documentId: string) => `${environment.apiURl}/user/deleteDocument/${documentId}`,
   screen2Data:`${environment.apiURl}/patient/screen2Data`,
  getAssessments: `${environment.apiURl}/patient/assessments`,
  getAssessmentInfo: (assessmentId: string) => `${environment.apiURl}/patient/assessmentInfo/${assessmentId}`,

  getAllConsents: `${environment.apiURl}/user/userConsents`,
}


//Admin Section 
//Patient's Url
export const patientsUrls = {
  getAllPatients: `${environment.apiURl}/user/allPatient`,
  getMyPatient: `${environment.apiURl}/doctor/doctorPatients`, //api for doctor
  getPatientInfo: (userId: string) => `${environment.apiURl}/user/adminPatientInfo/${userId}`,
  editPatientDetails: (userId: string) => `${environment.apiURl}/user/updatePatient/${userId}`,
  getSurgeryStatus: `${environment.apiURl}/user/surgeryStatus`
}

//Doctor's Url
export const doctorsUrls = {
  getAllDoctors: `${environment.apiURl}/user/allDoctor`,
  getDoctors: (type: string) => `${environment.apiURl}/user/allDoctor?type=${type}`,
  getDoctorInfo: (userId: string) => `${environment.apiURl}/user/adminDoctorInfo/${userId}`,
  approveRequest: (userId: string) => `${environment.apiURl}/user/doctorInfo/${userId}`,
  getDoctorPatientInfo: (userId: string) => `${environment.apiURl}/user/doctorPatientInfo/${userId}`,
}

//Common Urls 
export const commonUrls = {
  suspendUser: (userId: string) => `${environment.apiURl}/user/suspendUser/${userId}`,
  getAllMessages: `${environment.chatURl}/chat/getChatMessages`,
  getAllGroupMessages: `${environment.chatURl}/chat/fetchGroupMessages`,
  uploadChatAttachment: `${environment.apiURl}/user/uploadToS3?type=documents`,

  getAllNotifications: (id: string) => `${environment.apiURl}/user/getNotification/${id}`,
  getDoctorReviewsById: (userId: string) => `${environment.apiURl}/patient/getReview/${userId}`,
  uploadPrescription: (userId: string) => `${environment.apiURl}/patient/sendPrescription/${userId}`,
  getPrescription: (id: string) => `${environment.apiURl}/patient/getPrescription/${id}`,
  getInjuryReport: (id: string) => `${environment.apiURl}/patient/getMzInjuryReport/${id}`,
}

//Request Url
export const requestsUrls = {
  getAllRequests: (type: string) => `${environment.apiURl}/user/requests?type=${type}`,
  getRequestersDetail: (id: string) => `${environment.apiURl}/user/requestInfo/${id}`,
  onRequestAction: (id: number) => `${environment.apiURl}/user/approveEmployer/${id}`,
}

//Admin global settings
export const globalSettings = {
  getSettings: `${environment.apiURl}/admin/settings`,
  updateToggleSetting: `${environment.apiURl}/admin/settingUpdated`,
  updateConsentForm: `${environment.apiURl}/admin/updateConsentForm`,
}

//Admin/doctor common urls
export const adminDoctorUrls = {
  getDocuments: (id: string) => `${environment.apiURl}/user/userDocuments/${id}`,
  viewDocument: (documentId: string, userId: string) => `${environment.apiURl}/user/documentDetails/${documentId}/${userId}`,
  getConsents: (patientId: string) => `${environment.apiURl}/user/userConsents/${patientId}`,
  getAssessments: (patientId: string) => `${environment.apiURl}/patient/assessments/${patientId}`,
  getAssessmentInfo: (assessmentId: string) => `${environment.apiURl}/patient/assessmentInfo/${assessmentId}`,
  getInjuryScanRecords: (patientId: string) => `${environment.apiURl}/patient/injuryReport/${patientId}`,
  getConsultations: (patientId: string) => `${environment.apiURl}/patient/completedAppointments/${patientId}`,
  getConsultationDetail: (appointmentId: string) => `${environment.apiURl}/patient/appointmentHistory/${appointmentId}`,
}
export const dashboardUrls = {
  //For Doctor
  getLineAnalytics: (month: string) => `${environment.apiURl}/user/lineAnalytics?month=${month}`,
  getBarAnalytics: (month: string) => `${environment.apiURl}/user/barAnalytics?month=${month}`,
  getTeleHealthCalls: `${environment.apiURl}/doctor/todayTelehealthCall`,
  approveReq: `${environment.apiURl}/doctor/approveSlot`,
  getCallData: (appointmentId: string) => `${environment.apiURl}/doctor/getCallData/${appointmentId}`,
  uploadDocVideo : (id: string) => `${environment.apiURl}/doctor/uploadScreenshot/${id}`,
  uploadDocScreenShot : (id: string) => `${environment.apiURl}/doctor/uploadScreenshot/${id}`,
  getDoctorToken: (id: string) => `${environment.apiURl}/doctor/getToken/${id}`,
  //For Patient
  getInjuryCareMap: (month: string) => `${environment.apiURl}/patient/injuryCareMapByMonth?month=${month}`,
  getMskHealthGraph: (month: string) => `${environment.apiURl}/patient/mskHealthGraphData?month=${month}`,
  getHealthReport: (month: string) => `${environment.apiURl}/patient/healthReport?month=${month}`,
  getPendingRequests: `${environment.apiURl}/doctor/appointment?type=request`,
  getTeleHealthCallsPatient: `${environment.apiURl}/patient/todayTelehealthCall`,
  getPatientToken: (id: string) => `${environment.apiURl}/patient/getToken/${id}`,
  //For Admin
  getUsers: `${environment.apiURl}/user/dashboardCount`,
  getInjuryAnalytics: (month: string) => `${environment.apiURl}/admin/injuryAnalytics?month=${month}`,
  getNumberOfUsers: (month: string) => `${environment.apiURl}/admin/numberOfUsers?month=${month}`,
  getNumberOfAppointments: (month: string) => `${environment.apiURl}/admin/numberOfAppointments?month=${month}`,
  getTeleHealthCallsAdmin: `${environment.apiURl}/admin/todayTelehealthCall`,
  getAllRequests: `${environment.apiURl}/user/requests?type=all`,
  onRequestAction: (id: number) => `${environment.apiURl}/user/approveEmployer/${id}`,
  getAdminToken: `${environment.apiURl}/admin/getToken`
}

export const feedbackUrls = {
  postFeedback: `${environment.apiURl}/user/feedback`
}

export const SupportQuiresUrls = {
  postSupportQuery: `${environment.apiURl}/user/support`,
  getAllQuires: `${environment.apiURl}/user/support`,
  resolveQuery: `${environment.apiURl}/user/updateSupport`,
}

export const videoCallUrls = {
  getNotes: (aptId: string) => `${environment.apiURl}/patient/getNotes/${aptId}`,
  saveNotes: `${environment.apiURl}/patient/saveNotes`,
  uploadVideoScreenshot:  `${environment.apiURl}/patient/saveScreenshots`,
  saveScreenVideo:  `${environment.apiURl}/patient/saveScreenVideo`,
  markAsComplete: `${environment.apiURl}/doctor/completeAppointment`,
  saveRating:  `${environment.apiURl}/patient/saveRating`,
  getOngoingCalls:  `${environment.apiURl}/doctor/ongoingCalls`,
  cancelAppointment: `${environment.apiURl}/doctor/CancelAppointment`
}
