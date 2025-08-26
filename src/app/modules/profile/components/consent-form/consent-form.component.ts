import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import SignaturePad from 'signature_pad';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { MProfileApiService } from '../../services/profile/profile-api.service';
import { HelperService } from '../../../../core/helpers/helper.service';
import { ConfirmationService } from 'primeng/api';
import { MAuthApiService } from '../../../authentication/services/auth/auth-api.service';
import { SocketService } from '../../../../shared/services/socket/socket.service';


@Component({
  selector: 'm-consent-form',
  templateUrl: './consent-form.component.html',
  styleUrl: './consent-form.component.scss'
})
export class MConsentFormComponent extends Unsubscriber implements OnInit, AfterViewInit {
  formData: any
  signaturePad!: SignaturePad;
  commentLength: boolean = false;
  urlSafe!: SafeResourceUrl;
  invalidSignature: boolean = true;

  selectedOption: any = null;
  acceptanceOptions: any[] = [
    { name: 'I accept', key: true },
    { name: "I don't accept", key: false }
  ];

  @ViewChild('canvas', { static: true }) public canvas!: ElementRef;
  showButtons: boolean = false;

  constructor(
    private _store: StorageService,
    public sanitizer: DomSanitizer,
    private _http: MProfileApiService,
    private _dialogRef: DynamicDialogRef,
    private _helper: HelperService,
    private _confirmation: ConfirmationService,
    private _authHttp: MAuthApiService,
    private _socket:SocketService
  ) {
    super();
  }
  ngOnInit(): void {
    let userData = this._store.getUserData();
    this.urlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(userData?.url);
  }

  ngAfterViewInit(): void {
    this.signaturePad = new SignaturePad(this.canvas.nativeElement);
    this.signaturePad.addEventListener('mouseout', this.stopDrawing)
  }

  onAcceptanceClick(event: any) {
    let value = event.value?.key;
    if (value) {
      this.showButtons = true;
    }

    else {
      this._confirmation.confirm({
        // target: event.target as EventTarget,
        message: 'You will be logged out. Do you want to proceed?',
        header: 'Consent',
        acceptIcon: 'none',
        rejectIcon: 'none',
        accept: () => {
          this._authHttp.onLogout().subscribe(()=>{
            this._helper.logout();
            this._dialogRef.close();
            this._socket.onDisconnect();
          })
        },
      });
    }
  }

  onBack() {
    this.showButtons = false;
    this.selectedOption = null;
  }

  clear() {
    this.signaturePad.clear();
    this.invalidSignature = true;
  }

  stopDrawing() {
    this.invalidSignature = false;
  }

  submitSignature() {
    if (this.signaturePad.isEmpty()) {
      this.invalidSignature = true;
      return;
    }
    let payload = {
      image: this.signaturePad.toDataURL()
    };
    this.subscription.add(this._http.onConsentVerify(payload).subscribe({
      next: (res: any) => {
        const data = this._store.getEncryptedData(StorageKeys.userInfo);
        data.consent = true;
        this._store.setEncryptedData(StorageKeys.userInfo, data);
        this._dialogRef?.close();
      }
    })
    )
  }

}
