import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { MProfileApiService } from '../../services/profile/profile-api.service';
import { DisclaimerFields } from '../../utils/profile-fields';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { HelperService } from '../../../../core/helpers/helper.service';
import { ConfirmationService } from 'primeng/api';
import { MAuthApiService } from '../../../authentication/services/auth/auth-api.service';
import { SocketService } from '../../../../shared/services/socket/socket.service';

@Component({
  selector: 'm-disclaimer',
  templateUrl: './disclaimer.component.html',
  styleUrl: '../assessment/assessment.component.scss'
})
export class MDisclaimerComponent extends Unsubscriber {
  configs: Array<FieldConfig> = DisclaimerFields;
  form!: FormGroup;

  constructor(
    public formCreator: MFormCreator,
    private _http: MProfileApiService,
    private _dialogRef: DynamicDialogRef,
    private _store: StorageService,
    private _helper: HelperService,
    private _confirmation: ConfirmationService,
    private _authHttp: MAuthApiService,
    private _socket:SocketService
  ) {
    super();
    this.form = formCreator.getFormGroup(this.configs);
  }
  onFormChange(e: any) {
    if (!e.value?.value) {
      this._confirmation.confirm({
        message: 'You will be logged out. Do you want to proceed?',
        header: 'Disclaimer',
        acceptIcon: 'none',
        rejectIcon: 'none',
        reject: () => {
          this.form.reset()
        },
        accept: () => {
          this._authHttp.onLogout().subscribe(() => {
            this._dialogRef?.close();
            this._helper.logout();
            this._socket.onDisconnect();
          })
        },
      });
    }
    e.action;
  }

  disclaimerConsent() {
    const payload = this.form.value;
    if (!payload.consent?.value) {
      return
    }
    else {
      const disclaimerPayload = { consent: payload.consent?.value };
      this.subscription.add(this._http.disclaimerConsent(disclaimerPayload).subscribe({
        next: (res: any) => {
          let data = this._store.getEncryptedData(StorageKeys.userInfo);
          data.disclaimer_signed = true;
          this._store.setEncryptedData(StorageKeys.userInfo, data);
          if (res) this._dialogRef?.close();
        }
      })
      )
    }
  }

}
