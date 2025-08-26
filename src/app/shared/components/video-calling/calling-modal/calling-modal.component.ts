import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CommonService } from '../../../../core/services/storage/common.service';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { URL_ROUTES } from '../../../../core/utils/url-routes';
import { SocketService } from '../../../services/socket/socket.service';
import { MToasterService } from '../../../services/toaster/toaster.service';
import { StorageService } from '../../../../core/services/storage/storage.service';

@Component({
  selector: 'm-calling-modal',
  templateUrl: './calling-modal.component.html',
  styleUrl: './calling-modal.component.scss'
})
export class MCallingModalComponent extends Unsubscriber implements OnInit {         //Doctor side calling modal
  userData: any;
  nameInitials:string = "";
  constructor(
    private _dialogRef: DynamicDialogRef,
    private _socket: SocketService,
    private _dialogConfig: DynamicDialogConfig,
    private _router: Router,
    private _toaster: MToasterService,
    private _common: CommonService,
    private _storage: StorageService
  ) {
    super();
    this.subscription.add(this._socket.handleCallAccepted.subscribe((res: any) => {         // To handle when patient accepts the incoming call
      if (res) this.close()
    }));

    this.subscription.add(this._socket.handleCallDisconnected.subscribe((res: any) => {     // To handle when patient rejects the incoming call
      if (res) this.close('rejected');
    }));
  }

  ngOnInit(): void {
    this.userData = this._dialogConfig.data.patient;           // Patient information
    this.nameInitials = this._common.getInitials(this.userData?.user_name);
    this.resendOTPTimer(1);
  }

  display: any;
  timer: any;
  resendOTPTimer(minute: number) {
    // let minute = 1;
    let seconds: number = minute * 60;
    let textSec: any = "0";
    let statSec: number = 60;

    const prefix = minute < 10 ? "0" : "";

    this.timer = setInterval(() => {
      seconds--;
      if (statSec != 0) statSec--;
      else statSec = 59;

      if (statSec < 10) {
        textSec = "0" + statSec;
      } else textSec = statSec;

      this.display = `${prefix}${Math.floor(seconds / 60)}:${textSec}`;

      if (seconds == 0) {
        clearInterval(this.timer);
        this.display = null
        this.close('cancelled');
      }
    }, 1000);
  }

  close(type?: string) {         // Modal close
    this._dialogRef.close();
    if (type == 'cancelled' || type == 'rejected') {
      if (type == 'cancelled') {
        let data = this._common.fetchDisconnectorDetails('doctor');
        this._socket.onHandleCallDisconnected(data);
        this._storage.setVideoStatus('stop');
        this._router.navigate([URL_ROUTES.dashboard]);
      }
      if (type == 'rejected') {
        this._router.navigate([URL_ROUTES.dashboard]);
        this._storage.setVideoStatus('stop');
        this._toaster.showInfo(`${this.userData.user_name} rejected the call!`);
      }
    }
  }

  override ngOnDestroy(): void {
    clearInterval(this.timer);
  }
}
