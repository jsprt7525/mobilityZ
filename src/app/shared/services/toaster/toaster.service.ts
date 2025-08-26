import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ToasterHeadings, ToasterSeverity } from '../../utils/toaster-keys';
import { AppSettings } from '../../../core/utils/app-settings';

@Injectable({
  providedIn: 'root',
})
export class MToasterService {
  config = {
    life: AppSettings.toasterLife,
    position: AppSettings.toasterPosition,
  };

  constructor(private _message: MessageService) {}

  showSuccess(message: string, title?: string) {
    this._message.clear();
    this._message.add({
      key: ToasterSeverity.toasterKey,
      severity: ToasterSeverity.success,
      summary: title || ToasterHeadings.success,
      detail: message,
      life: this.config.life as number,
    });
  }

  showInfo(message: string, title?: string) {
    this._message.clear();
    this._message.add({
      key: ToasterSeverity.toasterKey,
      severity: ToasterSeverity.info,
      summary: title || ToasterHeadings.info,
      detail: message,
      life: this.config.life as number,
    });
  }

  showWarn(message: string, title?: string) {
    this._message.clear();
    this._message.add({
      key: ToasterSeverity.toasterKey,
      severity: ToasterSeverity.warn,
      summary: title || ToasterHeadings.warn,
      detail: message,
      life: this.config.life as number,
    });
  }

  showError(message: string, title?: string) {
    this._message.clear();
    this._message.add({
      key: ToasterSeverity.toasterKey,
      severity: ToasterSeverity.error,
      summary: title || ToasterHeadings.error,
      detail: message,
      life: this.config.life as number,
    });
  }
}
