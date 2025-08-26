import { Component } from '@angular/core';
import { RingingComponent } from '../../../../shared/services/ringing/ringing.component';
import { SocketService } from '../../../../shared/services/socket/socket.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { AgoraService } from '../../../../shared/services/agora/agora.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { Router } from '@angular/router';
import { CommonService } from '../../../../core/services/storage/common.service';

@Component({
  selector: 'm-base',
  templateUrl: './base.component.html',
  styleUrls: ['./base.component.scss']
})
export class MBaseComponent extends RingingComponent {
  userInfo!: any;
  currentRoute: any;
  pageTitle: any;
  metaInfo: any;
  videoData: any = undefined;

  constructor(public override _socket: SocketService, 
    public override _storage: StorageService,
    public override dialog: DialogService,
    public override _dialogservice: DynamicDialogRef,
    public override _agora: AgoraService,
    public override _toaster: MToasterService,
    public override _router: Router,
    public override _common: CommonService
    ) {
    super(_socket,_storage,dialog,_dialogservice,_agora,_toaster,_router,_common)
    _socket.socket.connect();
    this.subscription.add(this._agora.videoCallSubscription$.subscribe((data: any) => {
      if (data) this.videoData = data
    }))
    // let videoStatus = sessionStorage.getItem('videoStatus');
    let videoStatus = this._storage.getVideoStatus();
    let agoraData = this._storage.getAgoraData();
    if (this.videoData == undefined && videoStatus == 'active') {
      this.videoData = {
        channelName: agoraData?.token?.channel_name,
        agoraToken: agoraData?.token?.token,
        aptId: agoraData?.appointment_id,
        status: 'active'
      }
    }
  }

  get getVideoStatus() {
    // return sessionStorage.getItem('videoStatus') || '';
    return this._storage.getVideoStatus() || '';
  }

}
