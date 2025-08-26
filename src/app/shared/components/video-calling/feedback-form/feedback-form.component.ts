import { Component } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { CommonHttpService } from '../../../../core/services/common-http.service';
import { MToasterService } from '../../../services/toaster/toaster.service';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';

@Component({
  selector: 'm-feedback-form-patient',
  templateUrl: './feedback-form.component.html',
  styleUrl: './feedback-form.component.scss'
})
export class FeedbackFormComponent {
  ratingForm!: any
  ratingValue: number = 0;

  constructor(
    private fb: FormBuilder, 
    private _commonService: CommonHttpService, 
    private _toaster: MToasterService,
    public _dialogservice: DynamicDialogRef,
    private _store: StorageService
  ) {
    this.ratingForm = this.fb.group({
      message: new FormControl(),
    });
  }

  onRate(event: any) {
    // Allow half-star rating
    const newRating = event.value;

    if (newRating % 1 !== 0) {
      this.ratingValue = newRating;
    } else {
      this.ratingValue = newRating - 0.5;
    }
  }

  showRating(event: any) {
    this.ratingValue = event
  }

  submitReview() {    // On submit rating
    let agoraData = this._store.getAgoraData();
    let payload = {
    appointment_id: agoraData.appointment_id,
    feedback: this.ratingForm.value.message,
    rating: String(this.ratingValue)
    }
    this._commonService.saveRating(payload).subscribe({
      next: (res: any) => {
        this._dialogservice.close();
        if(res) this._toaster.showSuccess(APP_MESSAGES.feedbackSavedSuccessfully);
      }
    })
  }

}
