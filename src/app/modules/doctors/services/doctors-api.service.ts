import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { commonUrls, doctorsUrls } from '../../../core/helpers/config';

@Injectable({
  providedIn: 'root'
})
export class DoctorsApiService {

  constructor(private _http: HttpClient) { }

  getAllDoctors() {
    const apiEndpoint = doctorsUrls.getAllDoctors;
    return this._http.get(apiEndpoint)
  }

  getDoctors(type: string) {
    const apiEndpoint = doctorsUrls.getDoctors(type);
    return this._http.get(apiEndpoint)
  }

  getDoctorsInfo(userId: string) {
    const apiEndpoint = doctorsUrls.getDoctorInfo(userId);
    return this._http.get(apiEndpoint);
  }

  suspendUser(id: any) {
    const apiEndpoint = commonUrls.suspendUser(id);
    return this._http.put(apiEndpoint, id)
  }
  approveRequest(id: any) {
    const apiEndpoint = doctorsUrls.approveRequest(id);
    return this._http.post(apiEndpoint, id)
  }
}
