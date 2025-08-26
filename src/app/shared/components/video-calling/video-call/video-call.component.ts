import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, Input, OnDestroy, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ConfirmationService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { DashboardApiService } from '../../../../modules/dashboard/services/dashboard-api.service';
import { AgoraService } from '../../../services/agora/agora.service';
import { ControlsService } from '../../../services/controls/controls.service';
import { SocketService } from '../../../services/socket/socket.service';
import { MToasterService } from '../../../services/toaster/toaster.service';
import { SharedModule } from "../../../shared.module";
import { JoinModalComponent } from '../../join-modal/join-modal.component';
import { LocalStreamComponent } from '../local-stream/local-stream.component';
import { RemoteStreamComponent } from '../remote-stream/remote-stream.component';
import { ComputerVisionService } from '../services/computer-vision.service';

@Component({
  selector: 'm-video-call',
  standalone: true,
  templateUrl: './video-call.component.html',
  styleUrl: './video-call.component.scss',
  imports: [
    CommonModule,
    RouterOutlet,
    JoinModalComponent,
    RemoteStreamComponent,
    LocalStreamComponent,
    SharedModule,
]
})
export class VideoCallComponent extends Unsubscriber implements AfterViewInit, OnDestroy {
  @Input() videoData!: any;
  @ViewChild('remoteStreamsContainer') remoteStreamsComponent!: RemoteStreamComponent;
  isJoinModalVisible = true;
  isLocalStreamVisible = false;
  receiverId!: string;
  aptId!: string;
  userData: any;
  agoraData: any;
  timerInterval: any;
  timerSeconds: number = 0;
  startTimer: number = 0;

  constructor(
    public _agora: AgoraService,
    private _storage: StorageService,
    private _socket: SocketService,
    private _confirmation: ConfirmationService,
    private _dashboardHttp: DashboardApiService,
    private _toaster: MToasterService,
    private _controls: ControlsService,
    public dialog: DialogService,
    public _dialogservice: DynamicDialogRef,
    public _computer_vision: ComputerVisionService
  ) {
    super();
    this.userData = this._storage.getUserData();
    this.agoraData = this._storage.getAgoraData();
    this.receiverId = this.fetchOtherUser(this.agoraData);
    this.subscription.add(this._socket.handleAdminJoinedRoom.subscribe((data: any) => {
      if (data) {
        if (this.userData.role !== 30000) {
          let agoraData = this._storage.getAgoraData();
          agoraData.admin = data?.admin;
          this._storage.setAgoraData(agoraData);
        }
      }
    }))

    this.subscription.add(this._socket.handleCallAccepted.subscribe((res: any) => {
      if (res) this.startTimerFn();
    }));
  }

  ngAfterViewInit(): void {
    if (this.videoData && (this.videoData.channelName !== undefined && this.videoData.agoraToken !== undefined)) this.onSubmit(this.videoData.channelName, this.videoData.agoraToken)
    this.aptId = this.videoData?.aptId;
    this.startTimer = parseInt(localStorage.getItem('startTime')as any);
    if (this.startTimer > 0 || (isNaN(this.startTimer) && this.userData.role == 30001)) {
      this.startTimerFn();
    }
  }

  startTimerFn() {
    if (!this.startTimer) {
      this.startTimer = Date.now();
      localStorage.setItem('startTime', this.startTimer.toString());
    }

    this.timerInterval = setInterval(() => {
      const currentTime = Date.now();
      this.timerSeconds = Math.floor((currentTime - this.startTimer!) / 1000);
    }, 1000); // Update timer every second
  }

  stopTimer() {
    clearInterval(this.timerInterval);
    localStorage.removeItem('startTime');
    this.startTimer = 0;
  }

  formatTimer(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds < 10 ? '0' + remainingSeconds : remainingSeconds}`;
  }

  handleJoinChannel() {
    this.isJoinModalVisible = false;
    this.isLocalStreamVisible = true;
  }

  handleLeaveChannel() {
    this.stopTimer();
    this.isLocalStreamVisible = false;
    this.isJoinModalVisible = true;
    this.remoteStreamsComponent.clearRemoteUsers()
  }

  async onSubmit(channelName: string, agoraToken?: string, userID?: string) {
    await this._agora.joinChannel(channelName, agoraToken ?? null, this.userData?.userId ?? null)
  }

  fetchOtherUser(agoraData: any) {
    let receiverId = '';
    if (agoraData?.doctor && (agoraData?.doctor?.dr_id == this.userData?.userId)) receiverId = agoraData?.patient?.patient_id;
    if (agoraData?.patient && (agoraData?.patient?.patient_id == this.userData?.userId)) receiverId = agoraData?.doctor?.dr_id;
    return receiverId;
  }

  openCallAbortModal() {
    this._confirmation.confirm({
      message: APP_MESSAGES.completeAppointmentMessage,
      header: 'Mark As Complete',
      acceptIcon: 'none',
      rejectIcon: 'none',
      accept: () => {
        this.markAsComplete(this.aptId)
      },
      reject: () => {
        this._controls.abortLocalStream.next(true);
      }
    });
  }

  markAsComplete(id: any) {
    let payload: any = {
      appointment_id: id
    }
    this._dashboardHttp.onMarkAsComplete(payload).subscribe({
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.markCompletedAppointment);
        this._controls.abortLocalStream.next(true);
      }
    });
  }

  cancelAppointment(id: any) {
    let payload: any = {
      appointment_id: id
    }
    this._dashboardHttp.CancelAppointment(payload).subscribe({
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.appointmentCancelledSuccessfully);
        this._controls.abortLocalStream.next(true);
      }
    });
  }

  override ngOnDestroy(): void {
    localStorage.setItem('startTime', this.startTimer.toString());
    this.receiverId = '';
    this.aptId = '';
    this.userData = null;
    this.agoraData = null;
  }

}