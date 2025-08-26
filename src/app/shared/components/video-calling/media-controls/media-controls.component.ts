import { Component, OnInit } from '@angular/core';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { SettingsApiService } from '../../../../modules/global-settings/services/settings-api.service';
import { AgoraService } from '../../../services/agora/agora.service';
import { ControlsService } from '../../../services/controls/controls.service';
import { SocketService } from '../../../services/socket/socket.service';
import { MToasterService } from '../../../services/toaster/toaster.service';
import { SharedModule } from '../../../shared.module';
import { LocalStreamComponent } from '../local-stream/local-stream.component';
import { VideoCallComponent } from '../video-call/video-call.component';

@Component({
  selector: 'm-app-media-controls',
  standalone: true,
  imports: [SharedModule],
  providers: [SocketService],
  templateUrl: './media-controls.component.html',
  styleUrl: './media-controls.component.scss'
})
export class MediaControlsComponent extends Unsubscriber implements OnInit {
  userData: any;
  role: any = APP_ROLES[this._storage.getRole()];
  isMicEnabled: boolean = true;                 // To handle the mic enable/disable
  isVideoEnabled: boolean = true;               // To handle the video enable/disable
  isGesturesActivated: boolean = false;         // To handle the computer vision enable/disable
  isRecordingEnabled: boolean = false;          // To handle the recording enable/disable
  ref: DynamicDialogRef | undefined;
  globalSettingsData!: any;                     // Data of admin global settings
  computerVisionPermitted: boolean = false;     // To handle if computer vision is disbled/enabled by admin
  videoRecordingPermitted: boolean = false;     // To handle if video recording is disbled/enabled by admin
  isDoctorEnabledCp: boolean = false;           // To disable patient video mute button when computer vision active
  isPatientVideoMute: boolean = false;          // To disable buttons on doctor when patient's video mute

  constructor(
    private _local: LocalStreamComponent,
    private _controls: ControlsService,
    public _storage: StorageService,
    public _agora: AgoraService,
    private _http: SettingsApiService,
    private _socket: SocketService,
    private _common: CommonService,
    private _toaster: MToasterService,
    private _videoComponent: VideoCallComponent
  ) {
    super();
    this.userData = this._storage.getUserData()
    this.getSettings();

    this.subscription.add(this._socket.onHandleComputerVision.subscribe((data: any) => {     // On computer vision enable
      if (data) this.isDoctorEnabledCp = data.data
    }))

    this.subscription.add(this._controls.resetBtnState$.subscribe((data: any) => {
      if (data) this.isRecordingEnabled = false;
    }))

    this.subscription.add(this._socket.handlePatientVideoMute.subscribe((data: any) => {
      if (data) {
        this.isPatientVideoMute = data;
        if (this.userData.role !== 30001) this._toaster.showWarn("Patient's video mute, Controls wouldn't work");
      }
      else this.isPatientVideoMute = false;
    }))
  }

  ngOnInit(): void {
  }

  handleMicToggle(e: Event): void {
    this.isMicEnabled = !this.isMicEnabled;
    const isActive = this._local.getTrackState('mic') // get active state
    this._local.muteTrack('mic', !this.isMicEnabled)
    this.toggleButtonActiveState(e.target as HTMLDivElement)
  }

  handleVideoToggle(e: Event): void {
    this.isVideoEnabled = !this.isVideoEnabled;
    const isActive = this._local.getTrackState('video') ?? false// get active state
    this._local.muteTrack('video', !this.isVideoEnabled)
    this.toggleButtonActiveState(e.target as HTMLDivElement)
    if (this.userData.role == 30001) {
      let data: any = this._common.fetchOtherConnectedUserIds();
      data.isVideoMute = !this.isVideoEnabled;
      this._socket.onHandlePatientVideoMuteEmit(data)
    }
  }

  toggleButtonActiveState(button: HTMLDivElement): void {
    button.classList.toggle('media-active')    // Add/Remove active class
    button.classList.toggle('muted')           // Add/Remove muted class
  }

  handleScreenShare(e: Event): void {
    const isActive = this._local.getTrackState('screen') // get active state
    if (isActive) this._local.startScreenShare()
    else this._local.stopScreenShare()
    this.toggleButtonActiveState(e.target as HTMLDivElement)
  }

  toggleComputerVision() {
    this.isGesturesActivated = !this.isGesturesActivated;
    this._controls.computerVision.next(this.isGesturesActivated);
  }

  onScreenshotCapture() {
    this._controls.captureScreenshot.next(true);
  }

  toggleRecordVideo() {
    this.isRecordingEnabled = !this.isRecordingEnabled;
    this._controls.captureVideoRecording.next(this.isRecordingEnabled);
  }

  handleLeaveChannel(): void {
    this.userData.role == 30010 ? this._videoComponent.openCallAbortModal() : this._local.handleLeaveChannel();
  }

  getSettings() {
    this._http.getSettings().subscribe({
      next: (res: any) => {
        this.globalSettingsData = res.data;
        res.data.forEach((setting: any) => {
          if (setting.key === 'computerVision') this.computerVisionPermitted = setting.status;
          else if (setting.key === 'videoRecording') this.videoRecordingPermitted = setting.status;
          else if (setting.key === 'recordingDuration') {
            this._controls.videoRecordingDuration = JSON.parse(setting.value);
          }
        })
      }
    });
  }

}
