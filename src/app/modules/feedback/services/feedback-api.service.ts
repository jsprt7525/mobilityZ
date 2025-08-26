import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { feedbackUrls } from '../../../core/helpers/config';

@Injectable({
  providedIn: 'root'
})
export class FeedbackApiService {

  constructor(private _http: HttpClient) { }

  postFeedback(payload: any) {
    const apiEndpoint = feedbackUrls.postFeedback;
    return this._http.post(apiEndpoint, payload);
  }
}
