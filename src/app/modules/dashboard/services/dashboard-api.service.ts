import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { dashboardUrls, videoCallUrls } from '../../../core/helpers/config';

@Injectable({
  providedIn: 'root'
})
export class DashboardApiService {

  constructor(private _http: HttpClient) { }

  onGetUsers(){
    const apiEndPoint = dashboardUrls.getUsers
    return this._http.get(apiEndPoint)
  }

  onGetLineAnalytics(month: string){
    const apiEndPoint = dashboardUrls.getLineAnalytics(month)
    return this._http.get(apiEndPoint)
  }
  onGetBarAnalytics(month: string) {
    const apiEndPoint = dashboardUrls.getBarAnalytics(month)
    return this._http.get(apiEndPoint)
  }
  onGetInjuryAnalytics(month: string) {
    const apiEndPoint = dashboardUrls.getInjuryAnalytics(month)
    return this._http.get(apiEndPoint)
  }
  onGetNumberOfUsers(month: string) {
    const apiEndPoint = dashboardUrls.getNumberOfUsers(month)
    return this._http.get(apiEndPoint)
  }
  onGetNumberOfAppointments(month: string) {
    const apiEndPoint = dashboardUrls.getNumberOfAppointments(month)
    return this._http.get(apiEndPoint)
  }
  onGetHealthReport(month: string) {
    const apiEndPoint = dashboardUrls.getHealthReport(month)
    return this._http.get(apiEndPoint)
  }
  onGetMskHealthGraph(month: string) {
    const apiEndPoint = dashboardUrls.getMskHealthGraph(month)
    return this._http.get(apiEndPoint)
  }
  onGetInjuryCareMap(month: string){
    const apiEndPoint = dashboardUrls.getInjuryCareMap(month)
    return this._http.get(apiEndPoint)
  }
  onGetTeleHealthCalls() {
    const apiEndPoint = dashboardUrls.getTeleHealthCalls
    return this._http.get(apiEndPoint)
  }
  onGetTeleHealthCallsAdmin() {
    const apiEndPoint = dashboardUrls.getTeleHealthCallsAdmin
    return this._http.get(apiEndPoint)
  }
  onGetTeleHealthCallsPatient() {
    const apiEndPoint = dashboardUrls.getTeleHealthCallsPatient
    return this._http.get(apiEndPoint)
  }
  onGetPendingRequests() {
    //APi to get all slots
    const apiEndpoint = dashboardUrls.getPendingRequests;
    return this._http.get(apiEndpoint);
  }
  onApproveRequest(payload: any) {
    const apiEndPoint = dashboardUrls.approveReq
    return this._http.post(apiEndPoint, payload)
  }
  onGetAllRequests() {
    const apiEndPoint = dashboardUrls.getAllRequests
    return this._http.get(apiEndPoint)
  }
  onRequestAction(id: number, payload: any) {
    const apiEndpoint = dashboardUrls.onRequestAction(id);
    return this._http.post(apiEndpoint, payload)
  }
  onGetCallData(appointmentId: string) {
    const apiEndPoint = dashboardUrls.getCallData(appointmentId)
    return this._http.get(apiEndPoint)
  }
  onGetDoctorToken(id: string){
    const apiEndPoint = dashboardUrls.getDoctorToken(id)
    return this._http.get(apiEndPoint)
  }
  onGetAdminToken(payload: any){
    const apiEndPoint = dashboardUrls.getAdminToken;
    return this._http.post(apiEndPoint,payload)
  }
  onGetPatientToken(id: string){
    const apiEndPoint = dashboardUrls.getPatientToken(id)
    return this._http.get(apiEndPoint)
  }
  onUploadDocVideo(payload: any, id: string) {
    const apiEndPoint = dashboardUrls.uploadDocVideo(id)
    return this._http.post(apiEndPoint, payload)
  }
  onUploadDocScreenShot(payload: any, id: string) {
    const apiEndPoint = dashboardUrls.uploadDocScreenShot(id)
    return this._http.post(apiEndPoint, payload)
  }

  // Mark Appointment complete 
  onMarkAsComplete(payload:any) {
    const apiEndPoint = videoCallUrls.markAsComplete;
    return this._http.post(apiEndPoint,payload)
  }
  
  CancelAppointment(payload:any){
    const apiEndPoint = videoCallUrls.cancelAppointment;
    return this._http.post(apiEndPoint,payload)
  }
}
