import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { UID } from 'agora-rtc-sdk-ng';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { AgoraService } from '../../../services/agora/agora.service';
import { SharedModule } from '../../../shared.module';

@Component({
  selector: 'm-app-remote-user',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './remote-user.component.html',
  styleUrl: './remote-user.component.scss'
})
export class RemoteUserComponent extends Unsubscriber implements OnInit, AfterViewInit {
  @Input() uid!: UID;
  @Input() aptId!: string;
  @Input() onReady?: (element: HTMLElement) => void;
  @ViewChild('remoteVideo') remoteVideo!: ElementRef<HTMLElement>;
  showSpinner: boolean = false;
  showDummyImage: boolean = false;
  remoteUserData: any = {};
  nameInitials: string = '';

  constructor(
    private _element: ElementRef,
    public _agora: AgoraService,
    private _common: CommonService,
    private _store: StorageService
  ) {
    super();
    this.subscription.add(this._agora.isUserVideoMute$.subscribe((data: any) => {      // To handle when user's video mute
      if (data.uid == this.uid) this.showDummyImage = true;
    }))
  }

  ngOnInit(): void {
    const parentElement = this._element.nativeElement.parentElement;
    const aptIdElement = parentElement.querySelector('aptId');
    if (aptIdElement) this.aptId = aptIdElement.dataset.aptId;
    console.log(`Remote user component initialized for UID: ${this.uid}`)
  }

  ngAfterViewInit(): void {
    if (this.onReady) {
      this.onReady(this.remoteVideo.nativeElement)
      this.fetchRemoteUserData()
    }
  }

  fetchRemoteUserData() {       // Fetching and displaying remote user's details
    let agoraData = this._store.getAgoraData();
    if (this.uid == agoraData?.doctor?.dr_id) this.remoteUserData = agoraData.doctor;
    else if (this.uid == agoraData?.patient.patient_id) this.remoteUserData = agoraData.patient;
    else this.remoteUserData = agoraData.admin;
    this.nameInitials = this._common.getInitials(this.remoteUserData?.user_name);
  }

  get nativeElement(): HTMLElement {
    return this._element.nativeElement;
  }

  get remoteVideoDivId(): string {
    return this.remoteVideo.nativeElement.id
  }
}