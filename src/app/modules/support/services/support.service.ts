import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SupportQuiresUrls } from '../../../core/helpers/config';

@Injectable({
  providedIn: 'root'
})
export class SupportService {
  constructor(private _http: HttpClient) { }

  // post support query
  postSupportQuery(payload: any) {
    const apiEndpoint = SupportQuiresUrls.postSupportQuery;
    return this._http.post(apiEndpoint, payload);
  }

  //get all support quires
  getSupportQuires() {
    const apiEndpoint = SupportQuiresUrls.getAllQuires;
    return this._http.get(apiEndpoint);
  }

  // resolve query
  resolveSupportQuery(payload: any) {
    const apiEndpoint = SupportQuiresUrls.resolveQuery;
    return this._http.post(apiEndpoint, payload);
  }
}
