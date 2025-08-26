import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { SocketService } from '../../../services/socket/socket.service';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';

@Component({
  selector: 'm-call-accept-reject-modal',
  templateUrl: './call-accept-reject-modal.component.html',
  styleUrl: './call-accept-reject-modal.component.scss'
})
export class MCallAcceptRejectModalComponent extends Unsubscriber implements AfterViewInit {          // Patient side calling modal
  @ViewChild('audio') audio!: ElementRef;
  userData:any;
  nameInitials:string = '';
  constructor(
    private _dialogRef: DynamicDialogRef,
    public _dialogConfig: DynamicDialogConfig,
    private _socket: SocketService,
    private _common: CommonService,
    private _storage: StorageService
  ) {
    super();
    this.subscription.add(this._socket.handleCallDisconnected.subscribe((res: any) => {
      if (res) this._dialogRef.close('cancelled');
    }));
  }

  ngAfterViewInit(): void {
    this.userData = this._dialogConfig.data.doctor;
    this.nameInitials = this._common.getInitials(this.userData?.user_name);
  }

  onRejectCall() {          // On patient reject call modal
    this._dialogRef.close('rejected');
    this._storage.setVideoStatus('stop');
  }

  onAcceptCall() {         // On patient accept call modal 
    this._dialogRef.close('accepted');
  }
}
