import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { adminDoctorUrls, commonUrls, doctorsUrls, patientsUrls } from '../../../core/helpers/config';

@Injectable({
  providedIn: 'root'
})
export class MPatientsApiService {

  constructor(private _http: HttpClient) { }

  getAllPatient() {
    const apiEndpoint = patientsUrls.getAllPatients;
    return this._http.get(apiEndpoint)
  }
  getMyPatients() { //api call to get specific doctor's patient
    const apiEndpoint = patientsUrls.getMyPatient;
    return this._http.get(apiEndpoint)
  }

  getPatientInfo(id: any) {
    const apiEndpoint = patientsUrls.getPatientInfo(id);
    return this._http.get(apiEndpoint)
  }
  getDoctorPatientInfo(id: any) {
    const apiEndpoint = doctorsUrls.getDoctorPatientInfo(id);
    return this._http.get(apiEndpoint)
  }

  suspendUser(id: any) {
    const apiEndpoint = commonUrls.suspendUser(id);
    return this._http.put(apiEndpoint, id)
  }

  //get patients documents
  getPatientDocuments(patientId: string) {
    const apiEndpoint = adminDoctorUrls.getDocuments(patientId);
    return this._http.get(apiEndpoint);
  }

  //get prescriptions
  getPrescription(patientId: string) {
    const apiEndpoint = commonUrls.getPrescription(patientId);
    return this._http.get(apiEndpoint);
  }

  viewDocument(documentId: string, userId: any) {
    const apiEndpoint = adminDoctorUrls.viewDocument(documentId, userId);
    return this._http.get(apiEndpoint);
  }

  // get patients consents
  getPatientConsents(patientId: any) {
    const apiEndpoint = adminDoctorUrls.getConsents(patientId);
    return this._http.get(apiEndpoint);
  }

  // get patients assessments
  getPatientAssessments(patientId: any) {
    const apiEndpoint = adminDoctorUrls.getAssessments(patientId);
    return this._http.get(apiEndpoint);
  }

  // Get particular assessment info based on id
  getAssessmentInfo(assessmentId: string) {
    const apiEndpoint = adminDoctorUrls.getAssessmentInfo(assessmentId);
    return this._http.get(apiEndpoint);
  }
  
  // Get injury scan records info based on id
  getInjuryScanRecords(patientId: string) {
    const apiEndpoint = adminDoctorUrls.getInjuryScanRecords(patientId);
    return this._http.get(apiEndpoint);
  }

  getPatientConsultations(patientId:string){
    const apiEndpoint = adminDoctorUrls.getConsultations(patientId);
    return this._http.get(apiEndpoint);
  }

  getConsultationDetail(appointmentId: string) {
    const apiEndpoint = adminDoctorUrls.getConsultationDetail(appointmentId);
    return this._http.get(apiEndpoint);
  }
  getSurgeryStatus(payload: any) {
    const apiEndpoint = patientsUrls.getSurgeryStatus;
    return this._http.post(apiEndpoint, payload);
  }

  uploadPrescription(id: any, payload: any) {
    const apiEndpoint = commonUrls.uploadPrescription(id);
    return this._http.post(apiEndpoint, payload);
  }

  getInjuryReport(patientId: string){
    const apiEndpoint = commonUrls.getInjuryReport(patientId)
    return this._http.get(apiEndpoint)
  }
  
}
