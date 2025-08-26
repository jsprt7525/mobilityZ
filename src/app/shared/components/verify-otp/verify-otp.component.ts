import { Component } from '@angular/core';
import { MAuthService } from '../../../modules/authentication/services/auth.service';
import { DynamicDialogConfig } from 'primeng/dynamicdialog';

@Component({
  selector: 'm-verify-otp',
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.scss'
})
export class MVerifyOtpComponent {
  value!: string;
  display: any;
  showResendOtp: boolean = false;
  email: string = "";
  isDisable: boolean = true;
  constructor(
    private _auth: MAuthService,
    private _config: DynamicDialogConfig
  ) {
    this.email = this._config.data;
    this.resendOTPTimer(1);
  }

  sendOtpValue() {
    this._auth.otpValue.next(this.value);
  }
  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.sendOtpValue();
    }
  }

  onValueChange(event:any){
    if(event.value?.length == 4) this.isDisable = false;
    else this.isDisable = true;
  }

  resendOTPTimer(minute: number) {
    // let minute = 1;
    let seconds: number = minute * 60;
    let textSec: any = "0";
    let statSec: number = 60;

    const prefix = minute < 10 ? "0" : "";

    const timer = setInterval(() => {
      seconds--;
      if (statSec != 0) statSec--;
      else statSec = 59;

      if (statSec < 10) {
        textSec = "0" + statSec;
      } else textSec = statSec;

      this.display = `${prefix}${Math.floor(seconds / 60)}:${textSec}`;

      if (seconds == 0) {
        this.display = null
        this.showResendOtp = true
        clearInterval(timer);
      }
    }, 1000);
  }

  resendOtp() {
    this.value = '';
    this.isDisable = true;
    this.resendOTPTimer(1);
    this.showResendOtp = false;
    this._auth.resendOTP.next(true);
  }

}
