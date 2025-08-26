import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { commonUrls, doctorsUrls, requestsUrls } from '../../../core/helpers/config';

@Injectable({
  providedIn: 'root'
})
export class RequestsApiService {

  constructor(private _http: HttpClient) { }

  getAllRequests(type: string) {
    const apiEndpoint = requestsUrls.getAllRequests(type);
    return this._http.get(apiEndpoint)
  }

  getRequestersDetail(id: string) {
    const apiEndpoint = requestsUrls.getRequestersDetail(id);
    return this._http.get(apiEndpoint)
  }
  suspendUser(id: any) {
    const apiEndpoint = commonUrls.suspendUser(id);
    return this._http.put(apiEndpoint, id)
  }

  reqAction(id: number, payload: any) {
    const apiEndpoint = requestsUrls.onRequestAction(id);
    return this._http.post(apiEndpoint, payload)
  }

}