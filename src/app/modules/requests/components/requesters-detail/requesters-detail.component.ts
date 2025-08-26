import { Component } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { CommonService } from '../../../../core/services/storage/common.service';
import { MInputDialog } from '../../../../shared/components/input-dialog/input-dialog.component';
import { RequestsApiService } from '../../services/requests-api.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { Location } from '@angular/common';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';

@Component({
  selector: 'm-requesters-detail',
  templateUrl: './requesters-detail.component.html',
  styleUrl: './requesters-detail.component.scss'
})
export class MRequestersDetailComponent {
  requestersInfo: any;
  ref: any;

  constructor(
    private _http: RequestsApiService,
    private _commonService: CommonService,
    private _dialogService: DialogService,
    private _toaster: MToasterService,
    private _location: Location
  ) { }

  ngOnInit(): void {
    this.getRequestersDetail()
  }

  getRequestersDetail() {
    const { id } = history.state;
    this._http.getRequestersDetail(id).subscribe((res: any) => {
      this.requestersInfo = res.data;
      const fullName = this.requestersInfo?.first_name + " " + this.requestersInfo?.last_name;
      this.requestersInfo.nameInitials = this._commonService.getInitials(fullName);
    });
  }

  approveRequest(event:any) {
    if(event.action === 'approve'){
      const payload = {
        status: 1
      }
      const { id } = history.state;
      this._http.reqAction(id, payload).subscribe({
        next: (res: any) => {
          this._toaster.showSuccess(APP_MESSAGES.successMessage.requestApprovedSuSuccessfully, APP_MESSAGES.toasterSeverity.success);
          this._location.back()
        }
      });
    }
  }

  rejectRequest(event:any) {
    if(event.action === 'reject'){
      const { id } = history.state;
      const payload = {
        status: 2,
        reason: ''
      }
      this.ref = this._dialogService.open(MInputDialog, {
        header: 'Please provide a reason',
        contentStyle: { overflow: 'auto' },
        width: '30%',
        data: { isCheckBox: false }
      });
  
      this.ref.onClose.subscribe((result: any) => {
        if (result) {
          payload.reason = result.note;
          this._http.reqAction(id, payload).subscribe({
            next: (res) => {
              this._toaster.showSuccess(APP_MESSAGES.successMessage.requestDeclinedSuSuccessfully, APP_MESSAGES.toasterSeverity.success);
              this._location.back();
            }
          })
        }
      });
    }
  }
  
}


