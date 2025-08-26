import { Component } from '@angular/core';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { FeedbackApiService } from '../../services/feedback-api.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { Location } from '@angular/common';

@Component({
  selector: 'm-feedback-dashboard',
  templateUrl: './feedback-dashboard.component.html',
  styleUrl: './feedback-dashboard.component.scss'
})
export class MFeedbackDashboardComponent {
  visible!: boolean;
  role!: string;

  constructor(
    private _store: StorageService,
    private _http: FeedbackApiService,
    private _toaster: MToasterService,
    private _location :Location

  ) {
    const role = APP_ROLES[this._store.getRole()];
    this.visible = role != 'admin';
    this.role = role;
  }

  onSubmit(event: any) {
    this._http.postFeedback(event).subscribe({
      next: () => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.feedbackSubmitSuccessfully);
        this.hideFeedbackDialog();
      }
    });
  }

  hideFeedbackDialog() {
    this.visible = false;
    this._location.back();
  }
}
