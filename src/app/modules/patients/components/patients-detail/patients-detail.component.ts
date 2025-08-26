import { Component } from '@angular/core';
import moment from 'moment';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { MPatientsApiService } from '../../services/patients-api.service';
import { Router } from '@angular/router';


@Component({
  selector: 'm-patients-detail',
  templateUrl: './patients-detail.component.html',
  styleUrl: './patients-detail.component.scss'
})
export class PatientsDetailComponent {
  patientInfo: any;
  userData: any;
  documentData!: any;
  appointmentId: string = "";
  constructor(
    private _http: MPatientsApiService,
    private _store: StorageService,
    private _toaster: MToasterService,
    private _router: Router
  ) {
    this.userData = this._store.getUserData();
    this.getPatientInfo();
  }

  getPatientInfo() {
    const { userId, appointmentId } = history.state;
    if (appointmentId) this.appointmentId = appointmentId;
    this._http[APP_ROLES[this.userData.role] === 'doctor' ? 'getDoctorPatientInfo' : 'getPatientInfo'](userId).subscribe((res: any) => {
      if (res.data?.dob) res.data.dob = moment(res?.data?.dob).format('MM-DD-YYYY');
      res.data.patient.weight = res.data?.patient?.weight ? res?.data?.patient?.weight : '';
      res.data.patient.height = res.data?.patient?.height ? res?.data?.patient?.height : '';
      res.data.role = 'patient';
      res.data.verified = true;
      this.patientInfo = res.data;
      this.patientInfo.isApprovedAppointments = res.data.appointments > 0;
    });
  }

  showTable(event: any) {
    const action = event.action;
    const userId = history.state?.userId;
    if (action === 'suspend') this.suspendUser(userId, event.data);
    else if (action === 'injury-report') this._router.navigate(['main/patient/consultationDetail'], { state: { userId: userId, isInjuryReport: true } });
    else if (action === 'documents' || action === 'consents' || action === 'assessments' || action === 'injury' || action === 'consult') this.documentData = { actionType: action, id: userId };
    else if (action === 'prescription') this.documentData = { actionType: action, id: userId, isPrescription: true };
  }

  suspendUser(userId: string, toggleValue: string) {
    this._http.suspendUser(userId).subscribe((res: any) => {
      if (toggleValue == 'active') this._toaster.showSuccess('User has been Activated.');
      else this._toaster.showSuccess('User has been Inactivated.');
    });
  }

  hideTable() {
    this.documentData = null;
  }
}
