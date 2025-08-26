import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { InputSwitchChangeEvent } from 'primeng/inputswitch';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { SettingsApiService } from '../../services/settings-api.service';
import { MUpdateConsentPdfComponent } from '../update-consent-pdf/update-consent-pdf.component';

@Component({
  selector: 'm-global-settings',
  templateUrl: './global-settings.component.html',
  styleUrl: './global-settings.component.scss'
})
export class MGlobalSettingsComponent implements OnInit {
  ref: DynamicDialogRef | undefined;
  globalSettings!: FormGroup;
  computerVision!: string;
  videoRecording!: string;
  paymentRequired!: string;
  consentPdf!: string;

  constructor(
    private fb: FormBuilder,
    private _http: SettingsApiService,
    private _toaster: MToasterService,
    private _dialog: DialogService
  ) {
    this.globalSettings = this.fb.group({
      computerVision: new FormControl(),
      videoRecording: new FormControl(),
      consultationCharge: new FormControl(),
      paymentRequired: new FormControl(),
      recordingDuration: new FormControl(),
      thresholdTime: new FormControl()
    });
  }

  ngOnInit(): void {
    this.getSettings();
  }

  getSettings() {
    this._http.getSettings().subscribe({
      next: (res: any) => {
        const settingsInfo = res.data;
        settingsInfo.forEach((setting: any) => {
          if (setting.key === 'consentForm') this.consentPdf = setting.value;
          else if (setting.key === 'consultationCharge' || setting.key === 'recordingDuration' || setting.key === 'thresholdTime' ) this.globalSettings.controls[setting.key].setValue(setting.value);
          else {
            if (setting.key === 'computerVision') this.computerVision = setting.status ? 'On' : 'Off';
            else if (setting.key === 'videoRecording') this.videoRecording = setting.status ? 'On' : 'Off';
            else if (setting.key === 'paymentRequired') this.paymentRequired = setting.status ? 'On' : 'Off';
            this.globalSettings.controls[setting.key].setValue(setting.status);
          }
        });
      }
    });
  }

  onViewClick() {
    if (!this.consentPdf) {
      this._toaster.showError('No consent pdf found.');
      return
    };
    window.open(this.consentPdf, '_blank');
  }

  onEditClick() {
    this.ref = this._dialog.open(MUpdateConsentPdfComponent, {
      data: '',
      header: `Update Consent Form`,
      width: '500px',
      modal: true,
      closable: true,
    });

    this.ref.onClose.subscribe((result: boolean) => {
      if (result) {
        this.getSettings();
      }
    });
  }

  consultationAmount() {
    const payload = {
      key: 'consultationCharge',
      status: true,
      value: this.globalSettings.value?.consultationCharge.toString()
    }
    this.updateSetting(payload, 'Amount');
  }

  videoRecordingDuration() {
    const payload = {
      key: 'recordingDuration',
      status: true,
      value: this.globalSettings.value?.recordingDuration.toString()
    }
    this.updateSetting(payload, 'Video recording duration');
  }

  thresholdTimeUpdate() {
    const payload = {
      key: 'thresholdTime',
      status: true,
      value: this.globalSettings.value?.thresholdTime.toString()
    }
    this.updateSetting(payload, 'Time');
  }

  onSelectionChange(event: InputSwitchChangeEvent, type: string) {
    if (type === 'computerVision') this.computerVision = event.checked ? 'On' : 'Off';
    else if (type === 'paymentRequired') this.paymentRequired = event.checked ? 'On' : 'Off';
    else this.videoRecording = event.checked ? 'On' : 'Off';

    const payload = {
      key: type,
      status: event.checked,
      value: ''
    };
    this.updateSetting(payload);
  }

  updateSetting(payload: any, setting = 'Setting') {
    this._http.updateToggleSetting(payload).subscribe({
      next: () => {
        this.getSettings();
        this._toaster.showSuccess(`${setting} updated successfully.`);
      }
    });
  }
}
