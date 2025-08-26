export const APP_MESSAGES = {
  successMessage: {
    // constants for the success responses.
    loginSuccessfully: 'Logged in successfully',
    accountCreatedSuccessfully:
      'Account created successfully, please enter the OTP sent to email.',
    otpVerifiedSuccessfully: 'Account created successfully, please login.',
    otpVerifiedSuccess: 'Account verified successfully, please login.',
    // Video call
       videoUploadSuccessfully:'Video uploaded successfully.',
       //Prescription
       prescriptionUploadedSuccessfully: 'Prescription Uploaded Successfully',
      //  Screenshot
      ScreenShotUploadSuccessfully: 'Screenshot uploaded successfully.',
    // Appointment
    appointmentBookedSuccessfully:'Appointment booked successfully.',
    appointmentRescheduledSuccessfully:'Appointment rescheduled successfully.',
    
    //  Request 
       requestDeclinedSuSuccessfully:'Request declined successfully.',
       requestApprovedSuSuccessfully:'Request approved successfully.',

    // Employer
    employerCreatedSuccessfully:
      'Account created successfully, please wait for approval by Admin.',
    // Support
    supportCreatedSuccessfully: 'Support query submitted successfully.',
    supportQuerySubmitSuccessfully:'Support query resolved successfully.',

    // Feedback
    feedbackSubmitSuccessfully:'Feedback submitted successfully.',
    // Forgot password
    otpSentSuccessfully: 'OTP sent successfully.',
    forgotPasswordOtpVerifiedSuccessfully:
      'OTP verified successfully, please change the password.',
    passwordChangedSuccessfully: 'Password changed successfully.',
    passwordSetSuccessfully: 'Password set successfully.',
    resendOtpSuccessfully: 'OTP resent successfully.',

    // Profile update
    profileUpdatedSuccessfully: 'Profile updated successfully.',
    profilePictureUpdatedSuccessfully: 'Profile picture updated successfully.',

    // Assessment Messages
    assessmentSubmittedSuccessfully: 'Screen 1 submitted successfully.',

    // Documents
    documentUploadedSuccessfully: 'Document uploaded successfully.',
    documentDeletedSuccessfully: 'Document deleted successfully.',
    documentDeleteConfirmation: 'Do you want to delete this record?',

    refundSuccess:'Refund status updated successfully.',
    // VIDEO CALL
    screenShotUploadedSuccessfully: 'Screenshot Uploaded Successfully.',
  },

  confirmationPopupMessages: {
    // Documents
    documentDeleteConfirmation: 'Do you want to delete this record?'
  },
  confirmationPopupHeaders: {
    // Documents
    documentDeleteHeader: 'Delete confirmation.'
  },

  errorMessage: {
    // constants for the failure or error messages.
    invalidCredentials: 'Invalid credentials.',
    notVerified: 'User is not verified yet.',
    somethingWrong: 'Something went wrong.',
    VideoUploadedFailed:'Video uploading failed! Please try again.',
    ScreenshotUploadedFailed:'Screenshot uploading failed! Please try again.'
  },

  toasterSeverity: {
    // Type of toaster
    toasterKey: 'toaster',
    success: 'Success',
    info: 'Info',
    warn: 'Warn',
    error: 'Error',
  },
  slotCreatedSuccessfully: 'Slot created successfully.',
  slotDeletedSuccessfully: 'Slot deleted successfully.',
  appointmentCreatedSuccessfully: 'Appointment created successfully.',
  documentUploadedSuccessfully: 'Document uploaded successfully.',  

  //Patient List
  takeScreen1Message: 'In order to book an appointment you have to first take the Screen 1.',
  deleteSlotMessage: 'Are you sure you want to delete this slot?',

  //Appointment
  cancelAppointmentMessage: 'Are you sure you want to cancel this appointment?',
  completeAppointmentMessage: 'Do you want to mark this appointment as complete?',
  markCompletedAppointment: 'Appointment marked as completed successfully.',
  appointmentCancelledSuccessfully: 'Appointment cancelled successfully.',

  //Feedback Form
  feedbackSavedSuccessfully: 'Feedback saved successfully.'
};
