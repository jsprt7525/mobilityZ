import { Injectable } from '@angular/core';
import { videoCallUrls } from '../../../core/helpers/config';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class VideoCallApiService {

  constructor(private _http: HttpClient) { }

  onGetOngoingVideoCalls() {
    const apiEndpoint = videoCallUrls.getOngoingCalls;
    return this._http.get(apiEndpoint);
  }
}