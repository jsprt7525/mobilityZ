import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { CONSTANTS } from '../../../../core/utils/app-constants';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { FeedbackFormFields } from '../../../profile/utils/profile-fields';

@Component({
  selector: 'm-feedback-form',
  templateUrl: './feedback-form.component.html',
  styleUrl: './feedback-form.component.scss'
})
export class MFeedbackFormComponent {
  @Input() visible!: boolean;
  @Output() submit = new EventEmitter();
  @Output() hideDialog = new EventEmitter();

  form!: FormGroup;
  configs: Array<FieldConfig> = FeedbackFormFields;
  imageFile!:File;
  fileUploadText: string = 'Choose file';
  maxFileSize: number = CONSTANTS.maxFileSize;
  acceptedFormats: string = '.jpg, .png, .jpeg';

  constructor(_formCreator: MFormCreator) {
    this.form = _formCreator.getFormGroup(this.configs, {});
  }

  onFileSelect(event: any) {
    this.fileUploadText = event.get('file').name;
    this.imageFile = event.get('file');
  }

  onSubmit() {
    if (this.form.invalid) return this.form.markAllAsTouched();

    const formData = new FormData();
    formData.append('satisfied_experience', this.form.value.satisfied_experience.value);
    formData.append('message', this.form.value.message);
    if(this.form.value.email) formData.append('email', this.form.value.email);
    if(this.imageFile) formData.append('file', this.imageFile);
    this.submit.emit(formData);
  }

  dialogHide() {
    this.hideDialog.emit();
  }
}
