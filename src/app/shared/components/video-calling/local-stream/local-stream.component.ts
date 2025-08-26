import { AfterViewInit, Component, ElementRef, EventEmitter, OnDestroy, Output, ViewChild } from '@angular/core';
import { IAgoraRTCClient, ILocalTrack } from 'agora-rtc-sdk-ng';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { AgoraService } from '../../../services/agora/agora.service';
import { ControlsService } from '../../../services/controls/controls.service';
import { SocketService } from '../../../services/socket/socket.service';
import { MediaControlsComponent } from '../media-controls/media-controls.component';
import { StorageKeys } from '../../../../core/utils/storage-keys';

@Component({
  selector: 'm-app-local-stream',
  standalone: true,
  imports: [MediaControlsComponent],
  templateUrl: './local-stream.component.html',
  styleUrl: './local-stream.component.scss'
})
export class LocalStreamComponent extends Unsubscriber implements AfterViewInit,OnDestroy {
  @ViewChild('localVideo', { static: true }) localVideo!: ElementRef<HTMLDivElement>;
  @Output() leaveChannel = new EventEmitter<void>();
  userData: any;
  nameInitials: string = '';
  agoraData: any;
  private client: IAgoraRTCClient;
  private localMicTrack!: ILocalTrack;
  private localVideoTrack!: ILocalTrack;
  private channelJoined: boolean = false;

  private localTracksActive = {
    audio: false,
    video: false,
    screen: false,
  }

  // Mapping to simplify getting/setting track-state
  private trackNameMapping: { [key:string]: 'audio' | 'video' | 'screen' } = {
    audio: 'audio',
    video: 'video',
    screen: 'screen',
  }

  constructor(
    public _agora: AgoraService,
    private _storage: StorageService,
    private _socket: SocketService,
    private _common: CommonService,
    private _controls: ControlsService
  ) {
    super();
    this.userData = this._storage.getUserData();      // Current user data
    this.client = this._agora.getClient();            // Available active clients
    this.subscription.add(this._controls.abortLocalStream$.subscribe((data: any) => {     // On handle call cancel
      if (data) this.handleLeaveChannel();
    }));
  }

  async ngAfterViewInit(): Promise<void> {
    [this.localMicTrack, this.localVideoTrack] = await this._agora.setupLocalTracks();     //Activate local system mic and video
    this.localTracksActive.audio = this.localMicTrack ? true : false
    this.localTracksActive.video = this.localVideoTrack ? true : false
    // play video track in localStreamComponent div
    this.localVideoTrack.play(this.localVideo.nativeElement);
    this.subscription.add(this._agora.channelJoined$.subscribe(status => {
      this.channelJoined = status
      if(status) this.publishTracks() // publish the tracks once we are in the channel
    }))
    this.nameInitials = this._common.getInitials(this.userData.name);
  }

  async publishTracks() {
    await this.client.publish([ this.localMicTrack, this.localVideoTrack ])
  }

  async unpublishTracks() {
    await this.client.publish([ this.localMicTrack, this.localVideoTrack ])
  }

  async handleLeaveChannel(): Promise<void> {
    this.agoraData = this._storage.getAgoraData();
    if (this.channelJoined) {
      const tracks = [this.localMicTrack, this.localVideoTrack]
      tracks.forEach(track => {
        track.close()
      })
      await this.client.unpublish(tracks)
      await this._agora.leaveChannel()
    }
    this.leaveChannel.emit()
    let user:any;
    if (this.userData.role == 30010) user = 'doctor'
    else if (this.userData.role == 30001) {
      user = 'patient';
      this._storage.save(StorageKeys.openFeedback, true);
    }
    else user = 'admin'
    let data:any = this._common.fetchDisconnectorDetails(user);
    this._socket.onHandleCallAbort(data)
    this._storage.setVideoStatus('stop');
  }

  async muteTrack(trackName: string, enabled: boolean): Promise<boolean> {
    const track = trackName === 'mic' ? this.localMicTrack : this.localVideoTrack;
    await track.setEnabled(!enabled);
    this.setTrackState(trackName, enabled)
    return enabled;
  }
  
  async startScreenShare(): Promise<boolean> {
      return true;
  }

  async stopScreenShare(): Promise<boolean> {
    // TODO: add stop screenshare
    return false;
  }

  getTrackState(trackName: string): boolean | undefined {
    const key = this.trackNameMapping[trackName]
    if (key) {
      return this.localTracksActive[key]
    }
    console.log(`Get Track State Error: Unknown trackName: ${trackName}`)
    return
  }

  setTrackState(trackName: string, state: boolean): void {
    const key = this.trackNameMapping[trackName]
    if (key) {
      this.localTracksActive[key] = state
    }
    console.log(`Set Track State Error: Unknown trackName: ${trackName}`)
    return
  }
  
  override ngOnDestroy() {
    // leave the channel if the component unmounts
    this.handleLeaveChannel()
  }
  
}