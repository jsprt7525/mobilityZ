import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { appointmentUrls, patientsUrls } from '../../../../core/helpers/config';

@Injectable({
  providedIn: 'root',
})
export class AppointmentApiService {
  constructor(private _http: HttpClient) { }

  getSlots() {
    //APi to get all slots
    const apiEndpoint = appointmentUrls.getSlots;
    return this._http.get(apiEndpoint);
  }

  saveSlot(payload: any) {
    //APi to save slots
    const apiEndpoint = appointmentUrls.saveSlot;
    return this._http.post(apiEndpoint, payload);
  }

  updateSlot(slotId: string, payload: any) {
    //APi to update slot
    const apiEndpoint = appointmentUrls.updateSlot(slotId);
    return this._http.put(apiEndpoint, payload);
  }

  deleteSlot(slotId: string) {
    //APi to delete slot
    const apiEndpoint = appointmentUrls.deleteSlot(slotId);
    return this._http.delete(apiEndpoint);
  }

  getAppointmentDetails(type: string, isDoctor: boolean) {
    //APi to get upcoming, past and request appointment details
    const apiEndpoint = appointmentUrls.getAppointmentDetails(type, isDoctor);
    return this._http.get(apiEndpoint);
  }

  getAdminAppointmentDetails(type: string, isAdmin?: boolean) {
    const apiEndpoint = appointmentUrls.getAdminAppointmentDetails(type);
    return this._http.get(apiEndpoint);
  }

  getAvailableDoctors() {
    //APi to get all available doctors
    const apiEndpoint = appointmentUrls.getDoctors;
    return this._http.get(apiEndpoint);
  }

  getDoctorsInfo(userId: string) {
    //APi to get doctor info
    const apiEndpoint = appointmentUrls.getDoctorInfo(userId);
    return this._http.get(apiEndpoint);
  }

  getAvailableSlots(details: any) {
    //APi to get available slots
    const apiEndpoint = appointmentUrls.getAvailableSlots(details);
    return this._http.get(apiEndpoint);
  }

  newSlotBook(payload: any) {
    //APi to book particular time slot
    const apiEndpoint = appointmentUrls.bookSlot;
    return this._http.post(apiEndpoint, payload);
  }

  rescheduleSlot(payload: any) {
    //APi to reschedule slot
    const apiEndpoint = appointmentUrls.rescheduleSlot;
    return this._http.post(apiEndpoint, payload);
  }


  paymentSuccess(sessionId: any) {
    //APi payment success
    const apiEndpoint = appointmentUrls.paymentSuccess;
    return this._http.post(apiEndpoint, sessionId);
  }

  approveAppointment(payload: any) {
    //APi to approve appointment
    const apiEndpoint = appointmentUrls.approveSlot;
    return this._http.post(apiEndpoint, payload);
  }

  editPatientDetails(id: any) {
    const apiEndpoint = patientsUrls.editPatientDetails(id);
    return this._http.put(apiEndpoint, id)
  }

  markAsRefund(payload:any) {
    //Mark as refund
    const apiEndpoint = appointmentUrls.markAsRefund;
    return this._http.post(apiEndpoint, payload);
  }

  cancelAppointment(payload:any) {
    const apiEndpoint = appointmentUrls.cancelAppointment;
    return this._http.post(apiEndpoint, payload);
  }
}
