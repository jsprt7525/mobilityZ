import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { MAuthApiService } from './auth/auth-api.service';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { APP_MESSAGES } from '../../../core/utils/app-messages';
import { MVerifyOtpComponent } from '../../../shared/components/verify-otp/verify-otp.component';
import { MToasterService } from '../../../shared/services/toaster/toaster.service';

@Injectable({
  providedIn: 'root',
})
export class MAuthService {
  constructor(
    private authApiService: MAuthApiService,
    private dialogService: DialogService,
    private toasterService: MToasterService
  ) {}
  ref: DynamicDialogRef | undefined;

  otpValue = new Subject(); //Observable to catch the otp value without dialog close.
  otpObservable$ = this.otpValue.asObservable();

  resendOTP = new Subject(); //Observable to catch the otp value without dialog close.
  resendOTPObservable$ = this.resendOTP.asObservable();

  validateEmail(form: any, value?: string) {
    this.authApiService.forgotPassword(form).subscribe({
      next: (res: any) => {
        if (!value){
          this.toasterService.showSuccess(
            APP_MESSAGES.successMessage.otpSentSuccessfully,
            APP_MESSAGES.toasterSeverity.success
          );
          this.openOtpModal(form);
        }
        else
          this.toasterService.showSuccess(
            APP_MESSAGES.successMessage.resendOtpSuccessfully,
            APP_MESSAGES.toasterSeverity.success
          );
      },
    });
  }

  openOtpModal(form: any) {
    // Function to open the otp screen right after the signup form,if valid.
    this.ref = this.dialogService.open(MVerifyOtpComponent, {
      data: form.email.toLowerCase(),
      header: 'Two-Factor Authentication',
      width: '400px',
      modal: true,
      closable: true,
    });
  }

  dialogClose() {
    this.ref?.close();
  }
}
