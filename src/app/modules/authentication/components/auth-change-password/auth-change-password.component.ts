import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { MAuthApiService } from '../../services/auth/auth-api.service';
import { ConfirmPasswordValidator } from '../../services/validator/confirm-password-validator';
import { AuthChangePasswordFields } from '../../utils/auth-fields';

@Component({
  selector: 'm-auth-change-password',
  templateUrl: './auth-change-password.component.html',
  styleUrl: './auth-change-password.component.scss'
})
export class MAuthChangePasswordComponent extends Unsubscriber{
  configs: Array<FieldConfig> = AuthChangePasswordFields;
  form!: FormGroup;

  constructor(
    _formCreator: MFormCreator,
    private _http: MAuthApiService,
    private _router: Router,
    private _store: StorageService,
    private _toaster: MToasterService
  ) {
    super();
    this.form = _formCreator.getFormGroup(this.configs, {
      validator: ConfirmPasswordValidator('password', 'confirm_password')
    });
  }

  //Change Password
  changePassword() {
    if (!this.form.valid) return this.form.markAllAsTouched();
    const payload = this.form.value;
    payload.token = this._store.get(StorageKeys.otpToken);
    delete payload['confirm_password'];
    this.subscription.add(this._http.onChangePasswordForForgot(payload).subscribe({ //Api Call
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.passwordChangedSuccessfully, APP_MESSAGES.toasterSeverity.success);
        this._router.navigate(['/auth/login'])
      }
    })
  );
  }

  onFormChange(e: any) {
    e.action
  }
}
