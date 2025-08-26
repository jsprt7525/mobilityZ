import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { globalSettings } from '../../../core/helpers/config';

@Injectable({
  providedIn: 'root'
})
export class SettingsApiService {

  constructor(private _http:HttpClient) { }

  getSettings() {
    //APi to get settings info
    const apiEndpoint = globalSettings.getSettings;
    return this._http.get(apiEndpoint);
  }

  updateToggleSetting(payload:any) {
    //APi to update toggle setting
    const apiEndpoint = globalSettings.updateToggleSetting;
    return this._http.put(apiEndpoint,payload);
  }

  updateConsentPdf(payload:any) {
    //APi to update consent pdf
    const apiEndpoint = globalSettings.updateConsentForm;
    return this._http.post(apiEndpoint,payload);
  }
}
