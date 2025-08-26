/* agora.service.ts */
import { Injectable } from '@angular/core';
import AgoraRTC, { ILocalTrack, IAgoraRTCClient, IAgoraRTCRemoteUser, IRemoteVideoTrack } from 'agora-rtc-sdk-ng';
import { BehaviorSubject, Subject } from 'rxjs';
import { StorageService } from '../../../core/services/storage/storage.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AgoraService {
  private client: IAgoraRTCClient;
  private appId!: string;        //Agora unique app Id. 
  userData: any;

  videoStatus = new Subject();
  videoStatus$ = this.videoStatus.asObservable();

  private channelJoinedSource = new BehaviorSubject<boolean>(false);
  channelJoined$ = this.channelJoinedSource.asObservable();

  public isUserVideoMute = new Subject<any>;             // Subscription to handle the video mute/unmute functionality.
  isUserVideoMute$ = this.isUserVideoMute.asObservable();

  public videoCallSubscription = new Subject<any>;           // Subscription to handle the video call show/hide/stop functionality.
  videoCallSubscription$ = this.videoCallSubscription.asObservable();

  isRemoteUserConnected: boolean = false;        // To check if any remote client is conn
  isRemoteUserVideoMute: boolean = false;

  constructor(private _storage: StorageService, private router: Router) {
    this.appId = this._storage.get('agoraAppId')
    this.userData = this._storage.getUserData();
    if (this.appId == '')
      console.error('APPID REQUIRED -- Open AgoraService.ts and update appId ')
    this.client = AgoraRTC.createClient({ mode: 'rtc', codec: 'vp9' })
  }

  async joinChannel(channelName: string, token: string | null, uid: string | null) {          // Agora service to start video calling
    await this.client.join(this.appId, channelName, token, this.userData.userId)
    this.channelJoinedSource.next(true);
  }

  async leaveChannel() {          // To handle the agora channel leave and stream leave.
    await this.client.leave();
    this.isRemoteUserConnected = false;
    this.channelJoinedSource.next(false)
  }

  redirectToVideoCall(data: any, rowData?: any) {       // Custom function to handle the redirection to video call component.
    let datapayload: any = {
      channelName: data.channel_name,
      agoraToken: data.token,
      aptId: rowData || rowData.id,
      status: 'active'
    }
    this._storage.setVideoStatus('active');
    this.videoStatus.next(true)
    this.videoCallSubscription.next(datapayload);
  }

  setupLocalTracks(): Promise<ILocalTrack[]> {
    return AgoraRTC.createMicrophoneAndCameraTracks();
  }

  getClient() {
    return this.client
  }
}