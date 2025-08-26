import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { AuthURL, profileURl } from '../../../../core/helpers/config';
import { CapitalcasePipe } from '../../../../core/pipes/capitalcase.pipe';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { HeaderKeys } from '../../../../core/utils/header-keys';

@Injectable({
  providedIn: 'root'
})
export class MProfileApiService {

  constructor(private _http: HttpClient, private _capitalCase: CapitalcasePipe, private _store: StorageService) { }

  disclaimerConsent(payload: any) {       //APi to create user consent
    const apiEndpoint = profileURl.disclaimerConsent;
    return this._http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  onConsentVerify(payload: any) {        //Api to create employer
    const apiEndpoint = AuthURL.verifyConsent;
    return this._http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  getAssessment() {
    const apiEndpoint = profileURl.getAssessment;
    return this._http.get(apiEndpoint).pipe(
      map((response: any) => response.data.map((data: any) => {
        return {
          label: data.name,
          value: data.name,
          id: data.id
        }
      })
      )
    )
  }

  private _getQuestionFormat(data: any) {
    let hasRelatedQuestion = false;
    return {
      label: data.label,
      placeholder: data.placeholder,
      type: data.type,
      required: data.required == "1" ? true : false,
      key: data.key,
      multiple: data.multiple,
      options: data.options.map((option: any) => {
        if (option.relatedQuestion?.length) {
          hasRelatedQuestion = true;
        }
        return { name: option.name, value: option.value, relatedQuestion: option.relatedQuestion?.length ? this._getQuestionFormat(option.relatedQuestion[0]) : undefined }
      }),
      validations: JSON.parse(data.validations),
      errorMessage: JSON.parse(data.errorMessage),
      hasRelatedQuestion: hasRelatedQuestion
    }
  }

  getQuestionnaire(id:any) {    //Api to get questionnaire form
    const apiEndpoint = profileURl.getQuestionnaireForm(id);
    return this._http.get(apiEndpoint).pipe(
      map((response: any) => response.data.map((data: any) => this._getQuestionFormat(data))
      )
    )
  }

  questionnaireResponse(payload: any) {       //APi to create user consent
    const apiEndpoint = profileURl.saveQuestionnaire;
    return this._http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }
  submitAssessment(payload: any) {       //APi to create user consent
    const apiEndpoint = profileURl.saveAssessment;
    return this._http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response;
      })
    )
  }

  getUserInfo() {    //Api to get userInfo of patient.
    const apiEndpoint: string = profileURl.fetchPatientInfo;
    return this._http.get(apiEndpoint).pipe(
      map((response: any) => {
        return response.data;
      })
    )
  }

  getDoctorInfo() {  //Api to get userInfo of patient.
    const apiEndpoint: string = profileURl.fetchDoctorInfo;
    return this._http.get(apiEndpoint).pipe(
      map((response: any) => {
        return response.data;
      })
    )
  }

  updateUserInfo(payload: any, role: number) {    //APi to update profile of admin,doctor or patient
    const apiEndpoint: string = profileURl[`update${this._capitalCase.transform(APP_ROLES[role])}Profile`];
    return this._http.post(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response.data;
      })
    )
  }

  updateDoctorInfoByAdmin(payload: any,id:any) {    //APi to update profile of admin,doctor or patient
    const apiEndpoint: string = profileURl.updateDoctorProfileByAdmin(id);
    return this._http.put(apiEndpoint, payload).pipe(
      map((response: any) => {
        return response.data;
      })
    )
  }

  updatePatientInfoByAdmin(payload: any,id:string) {    //APi to update profile of admin,doctor or patient
    const apiEndpoint: string = profileURl.updatePatientProfileByAdmin(id);
    return this._http.put(apiEndpoint,payload);
  }

  updateProfilePic(payload: any) {
    const apiEndpoint = profileURl.uploadProfilePicture;
    return this._http.post(apiEndpoint, payload);
  }

  uploadInjuryPicture(payload: any) {
    this._store.save(HeaderKeys.hideSpinner, true);
    const apiEndpoint = profileURl.uploadInjuryPicture;
    return this._http.post(apiEndpoint, payload);
  }
}
