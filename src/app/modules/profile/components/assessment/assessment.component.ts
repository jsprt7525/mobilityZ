import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { SelectButton } from 'primeng/selectbutton';
import { CommonService } from '../../../../core/services/storage/common.service';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { MProfileApiService } from '../../services/profile/profile-api.service';
import { AssessmentForm } from '../../utils/profile-fields';

@Component({
  selector: 'm-assessment',
  templateUrl: './assessment.component.html',
  styleUrl: './assessment.component.scss',
})

export class MAssessmentComponent implements OnInit {
  configs: Array<FieldConfig> = AssessmentForm;
  form!: FormGroup;
  whatHurtsData: any[] = [];
  selectedPainPoints: any[] = [];
  bodyParts!: any[];
  err: boolean = false;
  showQuestionnaire:boolean=false;
  patientAssessmentId:string='';

  @ViewChild('selectButton') selectButton!: SelectButton;

  constructor(
    public formCreator: MFormCreator,
    private _http: MProfileApiService,
    public common: CommonService
  ) {
    this.form = formCreator.getFormGroup(this.configs, {}, false);
  }

  onFormChange(e: any) {
    e.action;
  }

  ngOnInit(): void {
    this._http.getAssessment().subscribe({ //Api call to get assessment 
      next: (res) => {
        this.bodyParts = res;
      },
    });
  }

  fetchCategories() {
    let tempCategories: any[] = [];
    this.bodyParts.filter((item) => {
      if (this.whatHurtsData.includes(item['label']))
        tempCategories.push(item.id);
    });
    return tempCategories;
  }

  selectedPainPointParts(data: any) {       //Data from the selected body image.
    [...this.selectedPainPoints] = data;
  }

  onSelectedItem(event:any) {        // Show error on what hurts when no item selected.
    if(this.whatHurtsData.length == 0) this.err = true;
    else this.err = false;
  }

    //Submit assessement
    onSubmitAssessment() {
      if (!this.form.valid || this.whatHurtsData.length == 0) {
        this.form.markAllAsTouched();
        if(this.whatHurtsData.length == 0) this.err = true;
        return;
      }
      let payload = this.form.value;
      let selectedBodyParts = this.selectedPainPoints.map(
        (item) => item.class
      );
      payload.pain_area = JSON.stringify(selectedBodyParts);
      payload.pain_category_id = this.fetchCategories();
      this._http.submitAssessment(payload).subscribe({ //Api call
        next: (res) => {
          if (res) {
            this.showQuestionnaire = true;
            this.patientAssessmentId = res.data.patient_assesment_id;
          }
        },
      });
    }
}
