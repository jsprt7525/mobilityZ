import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { StorageService } from '../../../core/services/storage/storage.service';
import { ChangePasswordField } from '../../../modules/authentication/utils/auth-fields';
import { FieldConfig } from '../../models/field-config';
import { MFormCreator } from '../../services/form-creator/form-creator.service';
import { MAuthApiService } from '../../../modules/authentication/services/auth/auth-api.service';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { ConfirmPasswordValidator } from '../../../modules/authentication/services/validator/confirm-password-validator';
import { APP_MESSAGES } from '../../../core/utils/app-messages';
import { MToasterService } from '../../services/toaster/toaster.service';
import { Unsubscriber } from '../../../core/utils/unsubscriber';

@Component({
  selector: 'm-change-password',
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.scss',
})
export class MChangePasswordComponent extends Unsubscriber{
  value!: string;
  configs: Array<FieldConfig> = ChangePasswordField;
  form!: FormGroup;
  // ref!: DynamicDialogRef | undefined;
  constructor(
    formCreator: MFormCreator,
    private _http: MAuthApiService,
    private _dialogRef: DynamicDialogRef,
    private _toaster: MToasterService
  ) {
    super();
    this.form = formCreator.getFormGroup(this.configs, {
      validator: ConfirmPasswordValidator('new_password', 'confirm_password')
    });
  }
  onFormChange(e: any) {
    e.action;
  }

  changePassword() {
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return
    }
    const payload = this.form.value;
    delete payload['confirm_password'];
    this.subscription.add(this._http.changePassword(payload).subscribe({
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.passwordChangedSuccessfully, APP_MESSAGES.toasterSeverity.success);
        if (res) this.close()
      }
    })
  )
  }

  close() {
    this._dialogRef.close();
  }
}
