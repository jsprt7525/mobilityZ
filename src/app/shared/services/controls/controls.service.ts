/* agora.service.ts */
import { Injectable } from '@angular/core';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ControlsService {
  videoRecordingDuration: number = 120;
  resetVideoRecordingBtn: boolean = false;
  isDialog: DynamicDialogRef | undefined
  public computerVision = new Subject();
  computerVision$ = this.computerVision.asObservable();

  public captureScreenshot = new Subject();
  captureScreenshot$ = this.captureScreenshot.asObservable();

  public captureVideoRecording = new Subject();
  captureVideoRecording$ = this.captureVideoRecording.asObservable();

  public remoteStreamData = new Subject();
  remoteStreamData$ = this.remoteStreamData.asObservable();

  public screenshotData = new Subject();
  screenshotData$ = this.screenshotData.asObservable();

  public disableSidebarHeader = new Subject();
  disableSidebarHeader$ = this.disableSidebarHeader.asObservable();

  public resetBtnState = new Subject();
  resetBtnState$ = this.resetBtnState.asObservable();
  
  public abortLocalStream = new Subject();
  abortLocalStream$ = this.abortLocalStream.asObservable();

}