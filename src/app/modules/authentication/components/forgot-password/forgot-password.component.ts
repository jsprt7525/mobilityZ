import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { MAuthService } from '../../services/auth.service';
import { MAuthApiService } from '../../services/auth/auth-api.service';
import { ForgotPasswordFields } from '../../utils/auth-fields';

@Component({
  selector: 'm-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class MForgotPasswordComponent extends Unsubscriber {
  configs: Array<FieldConfig> = ForgotPasswordFields;
  form!: FormGroup;
  ref: DynamicDialogRef | undefined;
  otp: any

  constructor(
    _formCreator: MFormCreator,
    private _http: MAuthApiService,
    private _auth: MAuthService,
    private _router: Router,
    private _store: StorageService
  ) {
    super();
    this.form = _formCreator.getFormGroup(this.configs);
    this.subscription.add(this._auth.otpValue.subscribe({
      next: (res: any) => {
        if (res) this.otp = res;
        if (this.otp.length == 4) this.verifyOtp();
      }
    }))

    this.subscription.add(this._auth.resendOTP.subscribe({
      next: (res: any) => {
        if (!this.form.valid) return this.form.markAllAsTouched();
        const payload = {
          email: this.form.value.email.toLowerCase()
        }
        this._auth.validateEmail(payload, 'isResend',);
      }
    }))
  }

  submit() {
    if (!this.form.valid) return this.form.markAllAsTouched();
    const payload = {
      email: this.form.value.email.toLowerCase()
    }
    this._auth.validateEmail(payload);
  }

  verifyOtp() {          // Verify otp and on success navigate to appropriate screen.
    let payload = {
      otp: this.otp,
      email: this.form.value.email.toLowerCase(),
      type: "0"
    }
    this.subscription.add(this._http.verifyOtp(payload).subscribe({
      next: (res: any) => {
        // this.toasterService.showSuccess(APP_MESSAGES.successMessage.forgotPasswordOtpVerifiedSuccessfully, APP_MESSAGES.toasterSeverity.success);
        this._store.save(StorageKeys.otpToken, res.data.token);
        this._auth.dialogClose();
        this._router.navigate(['auth/change-password'])
      }
    })
    )
  }

  onFormChange(e: any) {
    e.action
  }
}
