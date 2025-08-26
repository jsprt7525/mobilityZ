import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { HeaderKeys } from '../../../../core/utils/header-keys';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { URL_ROUTES } from '../../../../core/utils/url-routes';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { SpinnerService } from '../../../../shared/services/spinner/spinner.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { MAuthService } from '../../services/auth.service';
import { MAuthApiService } from '../../services/auth/auth-api.service';
import { LoginFields } from '../../utils/auth-fields';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'm-app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class MLoginComponent extends Unsubscriber {
  configs: Array<FieldConfig> = LoginFields;
  form!: FormGroup;
  ref: DynamicDialogRef | undefined;
  otp: any;
  token: string = "";
  numberOfDoctors = ''
  environment:any = environment;
  constructor(
    formCreator: MFormCreator,
    private _router: Router,
    private _http: MAuthApiService,
    private _store: StorageService,
    private _toaster: MToasterService,
    private _auth: MAuthService,
    private _spinner: SpinnerService
  ) {
    super();
    this.form = formCreator.getFormGroup(this.configs);
    this.subscription.add(
      this._auth.resendOTP.subscribe({
        next: (res: any) => {
          if (!this.form.valid) return this.form.markAllAsTouched();
          const payload = { email: this.form.controls['email'].value.toLowerCase() };
          this._auth.validateEmail(payload, 'isResend');
        },
      })
    );

    this.subscription.add(
      this._auth.otpValue.subscribe({
        next: (res: any) => {
          if (res) this.otp = res;
          if (this.otp.length == 4) this.verifyOtp();
        },
      })
    );
  }
  onLoginClick() {
    // Handle the api for login
    if (!this.form.valid) return this.form.markAllAsTouched();
    const payload = {
      email: this.form.value.email.toLowerCase(),
      password: this.form.value.password
    }
    this._spinner.show();
    this.subscription.add(
      this._http.login(payload).subscribe({
        next: (res: any) => {
          this.token = res.token;
            this._toaster.showSuccess(APP_MESSAGES.successMessage.otpSentSuccessfully, APP_MESSAGES.toasterSeverity.success);
            const data = { email: this.form.controls['email'].value.toLowerCase() };
            this._auth.openOtpModal(data);
        },error:(err) => {
            this._spinner.hide();
        },
      })
    );
  }

  onFormChange(event: any) {
    if (event.action == 'onEnterPress' && event.key == 'password')
      this.onLoginClick();
  }

  verifyOtp() {
    // Verify otp and on success navigate to appropriate screen.
    let payload = {
      token: this.token,
      otp: this.otp,
    };
    this._store.save(HeaderKeys.hideSpinner, false);
    this._spinner.show();
    this.subscription.add(
      this._http.twoFactorAuthentication(payload).subscribe({
        next: (res: any) => {
          this.setStorageData(res);
          if (res.user?.userId) {
            const route = !res.user.disclaimer_signed || !res.user.consent || res.user.new_login || res.assessment ? URL_ROUTES.dashboard : !res.user.new_login && !res.assessment ? '/main/profile/assessment' : URL_ROUTES.dashboard;
            this._auth.dialogClose();
            setTimeout(() => {
              this._spinner.show();
            }, 10);
            this._router.navigate([route]);
          } else {
            this._auth.dialogClose();
            // this._spinner.hide();
            this._toaster.showError('Something went wrong!');
          }
        },
        error: () => {
          // this._spinner.hide();
        }
      })
    );
  }

  setStorageData(res: any) {
    this._store.setEncryptedData(StorageKeys.userInfo, res?.user);
    this._store.save(StorageKeys.metaData, res?.menu_items);
    this._store.saveAuthToken(res?.token?.accessToken);
    this._store.save('agoraAppId', res?.agoraAppId);
  }
}
