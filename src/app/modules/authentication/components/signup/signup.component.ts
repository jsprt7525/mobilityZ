import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { SpinnerService } from '../../../../shared/services/spinner/spinner.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { MAuthService } from '../../services/auth.service';
import { MAuthApiService } from '../../services/auth/auth-api.service';
import { ConfirmPasswordValidator } from '../../services/validator/confirm-password-validator';
import { SignupFields } from '../../utils/auth-fields';

@Component({
  selector: 'm-signup',
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class MSignupComponent extends Unsubscriber implements OnInit {
  otp: any
  configs: Array<FieldConfig> = SignupFields;
  form!: FormGroup;
  ref: DynamicDialogRef | undefined;
  constructor(
    _formCreator: MFormCreator,
    public dialog: DialogService,
    private _router: Router,
    private _spinner: SpinnerService,
    private _http: MAuthApiService,
    private _toaster: MToasterService,
    private _auth: MAuthService
  ) {
    super();
    this.form = _formCreator.getFormGroup(this.configs, {
      validator: ConfirmPasswordValidator('password', 'confirm_password')
    });
  }

  ngOnInit(): void {
    this.subscription.add(this._auth.otpValue.subscribe({
      next: (res: any) => {
        if (res) this.otp = res;
        if (this.otp.length == 4) this.verifyOtp();
      }
    }));

    this.subscription.add(this._auth.resendOTP.subscribe({
      next: (res: any) => {
        if (!this.form.valid) return this.form.markAllAsTouched();
        const payload = { email: this.form.controls['email'].value.toLowerCase() }
        this._auth.validateEmail(payload, 'isResend');
      }
    }))
  }

  onFormChange(e: any) {
    e.action;
  }

  //SignUp 
  signUp() {
    if (!this.form.valid) return this.form.markAllAsTouched();
    let payload = this.form.value;
    payload.email = payload.email.toLowerCase();
    delete payload.confirm_password;
    this._http.signUp(payload).subscribe({
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.otpSentSuccessfully, APP_MESSAGES.toasterSeverity.success);
        const data = { email: this.form.controls['email'].value.toLowerCase() };
        this._auth.openOtpModal(data);
      },
      error: () => {
        this._spinner.hide();
      }
    })
  }

  verifyOtp() {          // Verify otp and on success navigate to appropriate screen.
    let payload = {
      otp: this.otp,
      email: this.form.controls['email'].value,
      type: 'signup'
    }
    payload.email = payload.email.toLowerCase();
    this.subscription.add(this._http.verifyOtp(payload).subscribe({ //Api call
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.otpVerifiedSuccessfully, APP_MESSAGES.toasterSeverity.success);
        this._auth.dialogClose();
        this._router.navigate(['/auth/login'])
      },
      error: () => {
      }
    })
    )
  }
}
