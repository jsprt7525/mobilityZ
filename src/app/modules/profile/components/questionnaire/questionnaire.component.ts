import { Component, Input } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CONSTANTS } from '../../../../core/utils/app-constants';
import { URL_ROUTES } from '../../../../core/utils/url-routes';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { MProfileApiService } from '../../services/profile/profile-api.service';
import { ValidatorService } from '../../../../shared/services/validator/validator.service';

@Component({
  selector: 'm-questionnaire',
  templateUrl: './questionnaire.component.html',
  styleUrl: './questionnaire.component.scss'
})
export class MQuestionnaireComponent {
  configs!: any;
  form: FormGroup = new FormGroup({});
  value!: string;
  @Input() patientAssessmentId!: string;
  maxFileSize: number = CONSTANTS.maxFileSize;
  acceptedFormats: string = '.jpg, .png, .jpeg';
  buttonLabel: string = 'Submit';
  fileUploadText: string = 'Choose a photo from your files. <span style="opacity: 0.7;">(.jpg, .png, .jpeg)</span>';

  constructor(
    public formCreator: MFormCreator,
    private profileApiService: MProfileApiService,
    private router: Router,
    private toasterService: MToasterService,
    private _validator: ValidatorService
  ) { }

  highlightedBodyPart: any = null;
  questionnaireList: any;
  uploadedFiles: any[] = [];

  ngOnInit(): void {
    this.profileApiService.getQuestionnaire(this.patientAssessmentId).subscribe({
      next: (res) => {
        console.log(res);
        // res = res.map((config: FieldConfig, index: number) => {
        //   if (config.) {
        //     res[index - 1].options[0].relatedQuestion = config;
        //     res[index - 1].hasRelatedQuestion = true;
        //     return false;
        //   }
        //   return config;
        // })
        this.form = this.formCreator.getFormGroup(res);
        this.configs = res;
        this._addIndexing();
      }
    })
  }

  private _addIndexing() {
    let index = 1;
    this.configs.forEach((config: any) => {
      config.index = index;
      index++;
    });
  }

  // For Radio Option click
  onFormChange(event: any, control:any, index: number) {
    if (event?.value?.name !== 'Other' && control?.type === 'radio') {
      this.configs.forEach((config: any) => {
        if (config.key === control?.key) {
          config.otherInput = false;
          delete config?.value;
        }
      });
      if (control.hasRelatedQuestion) {
        if (event.value.relatedQuestion) {
          if (this.configs.findIndex((confg: any) => confg.key === event.value.relatedQuestion.key) >= 0) return;
          const relatedQuestion = event.value.relatedQuestion;
          this.configs.splice(index + 1, 0, relatedQuestion);
          this.form.addControl(relatedQuestion.key, new FormControl('', this._validator.getValidations(relatedQuestion.validations)));
          this.form.updateValueAndValidity();
          this._addIndexing();
        } else {
          const relatedQuestion = control.options.find((option: any) => option.relatedQuestion)?.relatedQuestion;
          if (this.configs.findIndex((confg: any) => confg.key === relatedQuestion.key) < 0) return;
          this.configs.splice(index + 1, 1);
          this.form.removeControl(relatedQuestion.key);
          this.form.updateValueAndValidity();
          this._addIndexing();
        }
      }
    }
  }

  checkboxClick(event: any, control: any) {
    if (!event.checked.length) return;
    let values = [];
    const selectedValue: string = event.checked[event.checked.length - 1].name;
    if (selectedValue.includes('None')) values = event.checked.filter((checkbox: any) => checkbox.name.includes('None'));
    else if (selectedValue === 'Other') values = event.checked.filter((checkbox: any) => checkbox.name === 'Other');
    else {
      values = event.checked.filter((checkbox: any) => checkbox.name != 'Other' && !checkbox.name.includes('None'));
      this.configs.forEach((config: any) => {
        if (config.key === control && config.type === 'checkbox') {
          config.otherInput = false;
          delete config?.value;
        }
      });
    }
    this.form.controls[control].setValue(values);
  }

  setValue(event: any, control: any) {
    const value = event.target.value;
    if (!value) return;
      this.configs.forEach((config: any) => {
        if (config.key === control && (config.type === 'checkbox' || config.type === 'radio')) {
          config.otherInput = true;
          config.value = value;
        }
      });
  }

  getFormControl(key: string) {
    return this.form.get(key) as FormControl;
  }

  onUpload(event: any, config: any) {
    this.buttonLabel = 'Uploading Image..';
    this.profileApiService.uploadInjuryPicture(event).subscribe({
      next: (response: any) => {
        this.buttonLabel = 'Submit';
        this.fileUploadText = event.get('questionnaire').name;
        const control = this.getFormControl(config.key);
        control?.setValue(response.data);
        control?.updateValueAndValidity();
      },
      error: () => {
        this.buttonLabel = 'Submit';
      }
    });
  }

  submitForm() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const response: Array<any> = [];
    Object.entries(this.form.value).forEach(([key, value]) => {
      if (value) {
        const obj: any = {
          question_id: key,
          answer_id: [],
          response: '',
          type: ''
        };
        const config = this.configs.find((config: any) => config.key === key);
        // input type questions
        if (config.type == 'text') obj.response = value;
        // file upload questions
        else if (config.type == 'image') {
          obj.response = value;
          obj.type = 'file';
        }
        else if (config?.otherInput && (config.type === 'checkbox' || config.type === 'radio')) {
          obj.response = config?.value;
          obj.type = 'otherInput'
        }
        // checkbox and radio button questions
        else obj.answer_id = Array.isArray(value) ? value : [value];

        response.push(obj)
      }
    });

    let payload = {
      patient_assesment_id: this.patientAssessmentId,
      response_data: response
    }
    this.profileApiService.questionnaireResponse(payload).subscribe({
      next: (res) => {
        this.toasterService.showSuccess(res.message)
        this.router.navigate([URL_ROUTES.dashboard]);
      }
    })
  }
}
