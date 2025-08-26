import { DatePipe } from '@angular/common';
import { Component, ElementRef, Input, ViewChild } from '@angular/core';

import { UID } from 'agora-rtc-sdk-ng';
import html2canvas from 'html2canvas';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CommonHttpService } from '../../../../core/services/common-http.service';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { HeaderKeys } from '../../../../core/utils/header-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { AgoraService } from '../../../services/agora/agora.service';
import { ControlsService } from '../../../services/controls/controls.service';
import { SocketService } from '../../../services/socket/socket.service';
import { MToasterService } from '../../../services/toaster/toaster.service';
import { SharedModule } from '../../../shared.module';
import { PreviewScreenshotComponent } from '../../preview-screenshot/preview-screenshot.component';
import { ComputerVisionService } from '../services/computer-vision.service';

@Component({
  selector: 'm-remote-patient',
  standalone: true,
  imports: [SharedModule],
  providers: [DatePipe,ComputerVisionService],
  templateUrl: './remote-patient.component.html',
  styleUrl: './remote-patient.component.scss'
})

export class RemotePatientComponent extends Unsubscriber {
  @Input() uid!: UID;
  @Input() aptId!: string;
  @Input() onReady?: (element: HTMLElement) => void;
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('downloadScreenShot') downloadScreenShot!: ElementRef;
  ref: DynamicDialogRef | undefined;
  ctxCanvas: any;
  remoteVideo: any;
  holistic: any;
  recordedBlobs!: Blob[];
  showSpinner: boolean = false;
  showDummyImage: boolean = false;
  nameInitials: string = "";
  remoteUserData: any = {};
  videoRecordingDuration!: number
  isVideoAutoCut: boolean = false;
  cpCoordinates: any;
  showVideoRecorderTimer: boolean = false;
  mediaRecorder: any;
  startTime: Date | null = null;
  elapsedMillisecond: number = -1;
  downloadUrl!: string;
  
  constructor(
    private _controls: ControlsService,
    private _agora: AgoraService,
    private _dialog: DialogService,
    private _toaster: MToasterService,
    private _http: CommonHttpService,
    private _common: CommonService,
    private _store: StorageService,
    private _socket: SocketService,
    public _computer_vision : ComputerVisionService
  ) {
    super();
    this.subscription.add(this._controls.remoteStreamData$.subscribe((data: any) => {       // Subscription handling for remote streamimg
      this.renderVideoIntoCanvasTag(data)
    }))

    this.subscription.add(this._agora.isUserVideoMute$.subscribe((data: any) => {       // To handle when user video mute
      if (data.uid == this.uid) {
        this.showDummyImage = true
      }
    }))

    this.subscription.add(this._socket.onHandleComputerVision.subscribe((data: any) => {     // To handle Computer vision for admin side.
      let userData = this._store.getUserData();
      if (data.data && userData.role == 30000) {
        this.showSpinner = true;
        this._computer_vision.initiateComputerVisionFunction(this.canvas,this.ctxCanvas,this.remoteVideo);
        setTimeout(() => {
          this.showSpinner = false;
        }, 4000);
      }
      if (data.data == false) this._computer_vision.onStopComputerVision();
    }))

    this.subscription.add(this._controls.computerVision$.subscribe((data: any) => {     // To handle computer vision enable/disable.
      let agoraData = this._store.getAgoraData();
      let payload: any = {
        patient_id: agoraData.patient.patient_id,
        appointment_id: agoraData.appointment_id
      };
      if (agoraData?.admin) payload.admin_id = agoraData.admin.admin_id;
      if (data) {
        this.showSpinner = true;
        payload.data = true;
        this._socket.onHandleComputerVisionEmit(payload);
        this._computer_vision.initiateComputerVisionFunction(this.canvas,this.ctxCanvas,this.remoteVideo);
        setTimeout(() => {
          this.showSpinner = false;
        }, 4000);
      }
      else {
        payload.data = false;
        this._socket.onHandleComputerVisionEmit(payload);
        this.showSpinner = true;
        setTimeout(() => {
          this._computer_vision.onStopComputerVision();
          this.showSpinner = false;
        }, 3000);
      }
    }))

    this.subscription.add(this._controls.captureVideoRecording$.subscribe((data: any) => {       // To handle video recording
      if (data) {
        this.showVideoRecorderTimer = true;
        this.startRecording();
      }
      else {
        this.showVideoRecorderTimer = false;
        this.stopRecording(false);
      }
    }))

    this.subscription.add(this._controls.captureScreenshot$.subscribe((data: any) => {       // To handle the capture screen shots
      if (data) this.onScreenShotCapture();
    }))

    this.subscription.add(this._controls.screenshotData$.subscribe((data: any) => {
      if (data.type == 'screenshot') this.uploadScreenshot(data);
      else if (data.type == 'recording') this.uploadVideoRecording(data);
      else {
        let ref1 = this._controls.isDialog
        this.ref?.close() || ref1?.close()
      } 
    }))

    this.videoRecordingDuration = this._controls.videoRecordingDuration
  }

  ngAfterViewInit(): void {
    if (this.onReady) {
      this.onReady(this.canvas.nativeElement)
      this.fetchRemoteUserData()
    }
  }

  fetchRemoteUserData() {
    let agoraData = this._store.getAgoraData();
    if (this.uid == agoraData?.doctor?.dr_id) this.remoteUserData = agoraData.doctor;
    else if (this.uid == agoraData?.patient.patient_id) this.remoteUserData = agoraData.patient;
    else this.remoteUserData = agoraData.admin;
    this.nameInitials = this._common.getInitials(this.remoteUserData?.user_name);
  }

  renderVideoIntoCanvasTag(event: any) {      // Adding remote video stream to canvas.
    const stream = new MediaStream([event._videoTrack.mediaStreamTrack]);
    this.remoteVideo = document.createElement('video');
    this.remoteVideo.srcObject = stream;
    this.ctxCanvas = this.canvas.nativeElement.getContext('2d') as CanvasRenderingContext2D;
    this.remoteVideo.onloadedmetadata = () => {
      this.canvas.nativeElement.width = this.remoteVideo.videoWidth;
      this.canvas.nativeElement.height = this.remoteVideo.videoHeight;
      this.remoteVideo.style.display = 'none';
      this.remoteVideo.remove();
      setTimeout(this.renderFrame, 340);
      this.remoteVideo.play().catch(console.error);
    }
  }

  renderFrame = () => {
    this.ctxCanvas.clearRect(0, 0, this.canvas.nativeElement.width, this.canvas.nativeElement.height); // Clear the canvas
    this.ctxCanvas.drawImage(this.remoteVideo, 0, 0, this.canvas.nativeElement.width, this.canvas.nativeElement.height);
    requestAnimationFrame(this.renderFrame); // Call renderFrame recursively
  };

  onScreenShotCapture() {   //Capture the screenshot of the canvas computer vision.
    const canvasElem: any = this.canvas.nativeElement;
    html2canvas(canvasElem, {
      scale: 2
    }).then((data: any) => {
      this.downloadScreenShot.nativeElement.href = data.toDataURL("image/png");
      this.downloadScreenShot.nativeElement.download = "computer-vision.png";
      this.ref = this._dialog.open(PreviewScreenshotComponent, {
        data: { data: this.downloadScreenShot.nativeElement.href, type: 'screenshot', auto: false },
        header: 'Screenshot',
        width: '500px',
        styleClass: 'm-book-appointment-dialog',
        modal: true,
        closable: true
      });
      this._controls.isDialog = this.ref
    });
  }

  uploadScreenshot(data: any) {     // Handle screenshot upload.
    let agoraData = this._store.getAgoraData();
    if (data.type === 'recording') {
      this.uploadVideoRecording(data)
    }
    else if (data.type === 'screenshot') {
      let payload: any = {
        dr_id: agoraData?.doctor?.dr_id,
        appointment_id: this.aptId,
        image: data.data,
        type: 'image'
      };
      let ref1 = this._controls.isDialog
      this.ref?.close() || ref1?.close()
      if (this._computer_vision.cpCoordintes !== null || this._computer_vision.cpCoordintes !== undefined) payload.coordinates = JSON.stringify(this._computer_vision.cpCoordintes),
      console.log(this._computer_vision.cpCoordintes,"COORDINATES")  
      this._store.save(HeaderKeys.hideSpinner, true);
      this._http.uploadVideoCallScreenshot(payload).subscribe({
        next: (res) => {
          this._toaster.showSuccess(APP_MESSAGES.successMessage.ScreenShotUploadSuccessfully, APP_MESSAGES.toasterSeverity.success);
          this.ref?.close();
          this.cpCoordinates = {};
        }, error: () => {
          this._toaster.showError(APP_MESSAGES.errorMessage.ScreenshotUploadedFailed, APP_MESSAGES.toasterSeverity.error);
        }
      });
    }
  }

  uploadVideoRecording(data: any) {   // On handle video upload.
    let agoraData = this._store.getAgoraData();
    const formData = data?.data;
    formData.append('dr_id', agoraData?.doctor?.dr_id);
    formData.append('appointment_id', this.aptId);
    formData.append('type', 'video');
    this._store.save(HeaderKeys.hideSpinner, true);
    this.ref?.close();
    this.subscription.add(this._http.saveScreenVideo(formData).subscribe({
      next: (res: any) => {
        if (res)
          this._toaster.showSuccess(APP_MESSAGES.successMessage.videoUploadSuccessfully, APP_MESSAGES.toasterSeverity.success);
      }, error: () => {
        this._toaster.showError(APP_MESSAGES.errorMessage.VideoUploadedFailed, APP_MESSAGES.toasterSeverity.error);
      }
    })
    )
  }

  getSupportedMimeType() {    //Video supported mimes
    const mimeTypes = [
        'video/webm; codecs=vp9',
        'video/webm; codecs=vp8',
        'video/mp4; codecs=h264',
        'video/webm; codecs=vp8, vorbis',
        'video/mp4; codecs=avc1.42E01E, mp4a.40.2'
    ];

    for (const mimeType of mimeTypes) {     // Returning the first supported MIME type
        if (MediaRecorder.isTypeSupported(mimeType)) {
            return mimeType;
        }
    }
    return null; // No supported MIME type found
}

  startRecording() {      // Start recording on click of button
    this.recordedBlobs = [];
    this.startTime = new Date();
    const canvasElem: any = this.canvas.nativeElement;
    let data: any = canvasElem?.captureStream(30);
    let mimeType: any = this.getSupportedMimeType();
    try {
      this.mediaRecorder = new MediaRecorder(data, { mimeType });
    } catch (err) {
      console.log(err);
    }
    this.mediaRecorder.start(); // collect 100ms of data
    const recordingDurationSeconds = this.videoRecordingDuration; // Example: 20 seconds
    const recordingDurationMilliseconds = recordingDurationSeconds * 1000;
    const checkElapsedTime = () => {
      const currentTime = new Date();
      this.elapsedMillisecond = currentTime.getTime() - this.startTime!.getTime();

      if (this.elapsedMillisecond >= recordingDurationMilliseconds) {
        this.showVideoRecorderTimer = false;
        this._controls.resetBtnState.next(true);
        this.stopRecording(true);
      } else {
        setTimeout(checkElapsedTime, 100);
      }
    };
    checkElapsedTime();
    this.onDataAvailableEvent();
    this.onStopRecordingEvent();
  }

  onDataAvailableEvent() {
    try {
      this.mediaRecorder.ondataavailable = (event: any) => {
        if (event.data && event.data.size > 0) this.recordedBlobs.push(event.data);
      };
    } catch (error) {
      console.log(error);
    }
  }

  stopRecording(isAuto: boolean) {
    this.isVideoAutoCut = isAuto
    this.mediaRecorder.stop();
  }

  onStopRecordingEvent() {
    this.elapsedMillisecond = -1;
    const formData = new FormData()
    try {
      this.mediaRecorder.onstop = (event: Event) => {
        const videoBuffer = new Blob(this.recordedBlobs, {
          type: 'video/webm;codecs=vp9'
        });
        formData.append('image', videoBuffer, 'test.mp4')
        this.downloadUrl = window.URL.createObjectURL(videoBuffer); // you can download with <a> tag
        this.ref = this._dialog.open(PreviewScreenshotComponent, {
          data: { data: formData, type: 'recording', auto: this.isVideoAutoCut },
          header: 'Video Recording',
          width: '500px',
          styleClass: 'm-book-appointment-dialog',
          modal: true,
          closable: true
        });
      };
    } catch (error) {
      console.log(error);
    }
  }
}
