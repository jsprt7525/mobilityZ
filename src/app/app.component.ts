import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MToasterService } from './shared/services/toaster/toaster.service';
import { SharedModule } from './shared/shared.module';
import { StorageService } from './core/services/storage/storage.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SharedModule],
  template: `
  <router-outlet></router-outlet>
  <m-spinner></m-spinner>
  <p-toast key="toaster" [position]="getToasterPosition()"></p-toast>
    @if(getVideoMinimizeStatus == 'hide') {
    <div (click)="routeBackToVideo()" class="m-video-call-message">
    <p-messages [(value)]="messages" [closable]="false" [enableService]="false" />
    </div>
    }
  <p-confirmDialog [closable]="false" class="m-without-icon"></p-confirmDialog>
  `,
  styles: ``
})
export class AppComponent {
  messages = [{ severity: 'info', detail: '"Your video call is still in progress. Please navigate back to the call to continue.' }];
  constructor(
    private _toaster: MToasterService,
    private _storage: StorageService
  ) { }

  getToasterPosition() {
    return this._toaster.config.position as any;
  }

  routeBackToVideo() {
    // sessionStorage.setItem('videoStatus','active')
    this._storage.setVideoStatus('active')
  }

  get getVideoMinimizeStatus() {
    // return sessionStorage.getItem('videoStatus');
    return this._storage.getVideoStatus()
  }
}
