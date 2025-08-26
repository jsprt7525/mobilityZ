import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import moment from 'moment';
import { map } from 'rxjs';
import { commonUrls, documentUrls } from '../../../core/helpers/config';
import { CONSTANTS } from '../../../core/utils/app-constants';
@Injectable({
  providedIn: 'root'
})
export class DocumentApiService {
  constructor(private _http: HttpClient) { }

  uploadDocument(payload: any, title: string) {
    //APi to get all documents
    const apiEndpoint = title == CONSTANTS.document ? documentUrls.uploadDocument : documentUrls.uploadProfilePicture;
    return this._http.post(apiEndpoint, payload);
  }

  getDocumentData() {
    const apiEndpoint = documentUrls.getDocuments;
    return this._http.get(apiEndpoint).pipe(
      map((res: any) => {
        let data = res.data;
        let modifiedData = data.data.map((item: any) => {
          item['file_size'] = `${(item.file_size / 1024).toFixed(2)} KB`,
            item['created_at'] = moment(new Date(item.created_at)).format("DD/MM/YYYY")
          return item
        })
        data.data = modifiedData;
        return data;
      }
      )
    )
  }

  viewDocument(documentId: any) {
    const apiEndpoint = documentUrls.viewDocument(documentId);
    return this._http.get(apiEndpoint, documentId);
  }

  deleteDocument(documentId: any) {
    const apiEndpoint = documentUrls.deleteDocument(documentId);
    return this._http.delete(apiEndpoint, documentId);
  }

  //Get all assessments
  getAssessments() {
    const apiEndpoint = documentUrls.getAssessments;
    return this._http.get(apiEndpoint);
  }

  // Get particular assessment info based on id
  getAssessmentInfo(assessmentId:string) {
    const apiEndpoint = documentUrls.getAssessmentInfo(assessmentId);
    return this._http.get(apiEndpoint);
  }
  
  // Get all consents
  getAllConsents(){
    const apiEndpoint = documentUrls.getAllConsents;
    return this._http.get(apiEndpoint);
  }

getAllDoctorNotes(){
  const apiEndpoint = documentUrls.screen2Data;
  return this._http.get(apiEndpoint)
}

  //get prescriptions
  getPrescription(patientId: string) {
    const apiEndpoint = commonUrls.getPrescription(patientId);
    return this._http.get(apiEndpoint);
  }

}
