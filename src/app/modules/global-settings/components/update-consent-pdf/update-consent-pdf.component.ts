import { Component, ViewChild } from '@angular/core';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { FileSelectEvent } from 'primeng/fileupload';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { SettingsApiService } from '../../services/settings-api.service';

@Component({
  selector: 'm-update-consent-pdf',
  templateUrl: './update-consent-pdf.component.html',
  styleUrl: './update-consent-pdf.component.scss'
})
export class MUpdateConsentPdfComponent {
  @ViewChild("fileUpload") fileUpload!: any;
  maxFileSize: number = 10485760;
  acceptedFormats: string = ".pdf";
  checkboxLabel: string = 'Do you want to reset the consent form for the all existing users also?'
  resetCheckbox: boolean = false;
  isDisable: boolean = true;
  consentFile!: File;

  constructor(
    private _http: SettingsApiService,
    private _toaster: MToasterService,
    private _dialogRef: DynamicDialogRef
  ) { }

  onSelect(event: FileSelectEvent) {
    const errorMessage = this.fileUpload.msgs[0]?.detail[0].toUpperCase() + this.fileUpload.msgs[0]?.detail.slice(1) || '';
    if(errorMessage) this._toaster.showWarn(errorMessage);
    else this.isDisable = false;
    this.fileUpload.msgs = [];
    this.consentFile = event.files[0];
  }

  onUpload() {
    const formData = new FormData();
    formData.append('consent', this.consentFile);
    formData.append('reset', this.resetCheckbox.toString());
    this._http.updateConsentPdf(formData).subscribe({
      next: (res: any) => {
        this._toaster.showSuccess('Consent pdf updated successfully.');
        this._dialogRef.close(true);

      }
    })
  }
}
