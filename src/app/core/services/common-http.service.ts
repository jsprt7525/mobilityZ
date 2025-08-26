import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { commonUrls, videoCallUrls } from '../helpers/config';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonHttpService {

  constructor(private _http:HttpClient) { }

  getAllMessages(payload:any) {
    //APi to get all messages for 1 of 1 chat
    const apiEndpoint = commonUrls.getAllMessages;
    return this._http.post(apiEndpoint,payload);
  }

  getAllGroupMessages(payload:any) {
    //APi to get all messages for group chat
    const apiEndpoint = commonUrls.getAllGroupMessages;
    return this._http.post(apiEndpoint,payload);
  }

  uploadChatAttachment(payload: any) {
    const apiEndpoint = commonUrls.uploadChatAttachment;
    return this._http.post(apiEndpoint, payload);
  }
  
  saveNotes(payload: any) {
    const apiEndpoint = videoCallUrls.saveNotes;
    return this._http.post(apiEndpoint, payload);
  }
  getNotes(aptId: string) {
    const apiEndpoint = videoCallUrls.getNotes(aptId);
    return this._http.get(apiEndpoint);
  }

  // Video Screenshot 
  uploadVideoCallScreenshot(payload: any) {
    const apiEndpoint:any = videoCallUrls.uploadVideoScreenshot;
    return this._http.post(apiEndpoint, payload)
  }

  //Video Recording  
  saveScreenVideo(payload: any) {
    const apiEndpoint:any = videoCallUrls.saveScreenVideo;
    return this._http.post(apiEndpoint, payload)
  }

  saveRating(payload: any) {
    const apiEndpoint = videoCallUrls.saveRating;
    return this._http.post(apiEndpoint, payload);
  }
  
  getDoctorReviewsById(id:any){
    const apiEndpoint = commonUrls.getDoctorReviewsById(id)
    return this._http.get(apiEndpoint)
  }
}
