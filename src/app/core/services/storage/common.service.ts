import { Injectable } from '@angular/core';
import { Gender } from '../../utils/genders';
import { StorageService } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor(
    private _store: StorageService
  ) { }

  flatUserDetails(request: any[]) {
    const flattenObject = (details: any) => {
      let result: any = {};
      for (const key in details) {
        if (typeof details[key] === 'object' && details[key] !== null) {
          result = { ...result, ...flattenObject(details[key]) };
        } else {
          result[`${key}`] = details[key];
        }
      }
      return result;
    };
    return flattenObject(request);
  }

  fetchGender(value: number) {
    return Gender[value];
  }

  getInitials(name:string) {
    const split = name.split(' ');
    return split[0].charAt(0).toUpperCase() + split[split.length - 1].charAt(0).toUpperCase();
  }

  fetchDisconnectorDetails(user:string){
    // let agoraData = JSON.parse(localStorage.getItem('agoraData')as any);
    let agoraData = this._store.getAgoraData();
    let data:any = {}
    if(user == 'patient') data = {by:'patient', dr_id: agoraData?.doctor?.dr_id, appointment_id: agoraData.appointment_id}
    else if(user == 'doctor') data = {by: 'doctor', patient_id: agoraData.patient.patient_id,appointment_id: agoraData.appointment_id}
     else data = {by:'admin', dr_id: agoraData.doctor.dr_id, patient_id: agoraData.patient.patient_id,appointment_id: agoraData.appointment_id}
     if(agoraData?.admin && agoraData?.admin?.admin_id) data.admin_id = agoraData.admin.admin_id;  
    return data
    }

    fetchOtherConnectedUserIds(){
      // let agoraData = JSON.parse(localStorage.getItem('agoraData')as any);
      let agoraData = this._store.getAgoraData();
      let data:any = {}
      data.dr_id = agoraData?.doctor?.dr_id;
       if(agoraData?.admin && agoraData?.admin?.admin_id) data.admin_id = agoraData?.admin?.admin_id;  
      return data
      }

}