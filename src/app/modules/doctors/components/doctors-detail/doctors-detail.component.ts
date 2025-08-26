import { Component } from '@angular/core';
import { DoctorsApiService } from '../../services/doctors-api.service';
import moment from 'moment';
import { CommonService } from '../../../../core/services/storage/common.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';

@Component({
  selector: 'm-doctors-detail',
  templateUrl: './doctors-detail.component.html',
  styleUrl: './doctors-detail.component.scss'
})
export class DoctorsDetailComponent {
  doctorInfo: any
  isDoctor: string = APP_ROLES[this._store.getRole()]

  constructor(private _http: DoctorsApiService, private _commonService: CommonService, private _store: StorageService, private _toaster: MToasterService) {
    this.getDoctorInfo();
  }

  getDoctorInfo() {
    const { userId, currentTab } = history.state;
    this._http.getDoctorsInfo(userId).subscribe((res: any) => {
      if (res.data?.dob) res.data.dob = moment(res?.data?.dob).format('MM-DD-YYYY');
      res.data.role = 'doctor';
      this.doctorInfo = res.data;
      this.doctorInfo.currentTab = currentTab;
    });
  }

  suspendUser(event: any) {
    if (event.action === 'suspend') {
      const { userId } = history.state;
      this._http.suspendUser(userId).subscribe({
        next: (res) => {
          if (event.data == 'active') this._toaster.showSuccess('User has been activated.');
          else this._toaster.showSuccess('User has been inactivated.');
        }
      });
    }
  }
}
