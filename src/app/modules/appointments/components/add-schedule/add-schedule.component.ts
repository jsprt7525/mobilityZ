import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { AppointmentApiService } from '../../services/appointment-api/appointment-api.service';
import { slotForm } from '../../utils/appointment.fields';
import { AppointmentsHelperService } from '../../services/appointments-helper/appointments-helper.service';
import { generateNextOptions } from '../../helpers/get-dropdown-options';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import moment from 'moment';

@Component({
  selector: 'm-add-schedule',
  templateUrl: './add-schedule.component.html',
  styleUrl: './add-schedule.component.scss',
})
export class MAddScheduleComponent implements OnInit {
  reOccurringCheckbox: boolean = false;
  isAddSchedule: boolean = true;
  eventDate: any;

  form!: FormGroup;
  configs = slotForm;
  StartTimeOptions: string[] = slotForm.startTime.options;
  endTimeOptions: any[] = [];
  isWeekEnd: boolean;

  constructor(
    private _dialogRef: DynamicDialogRef,
    public dialogData: DynamicDialogConfig,
    private _http: AppointmentApiService,
    private _formBuilder: FormBuilder,
    private _helper: AppointmentsHelperService,
    private _toaster: MToasterService
  ) {
    const day = moment(this.dialogData.data.date).format('dddd');
    this.isWeekEnd = ["Saturday", "Sunday"].includes(day);
  }

  ngOnInit(): void {
    this._initialize();
  }

  private _initialize() {
    const dialogData = this.dialogData.data;
    this.eventDate = dialogData.dateStr;
    this._buildForm();
    this.endTimeOptions[0] = [...generateNextOptions(this.StartTimeOptions[0], '15')];
  }


  //Add schedule form builder
  private _buildForm() {
    this.form = this._formBuilder.group({
      slot_difference: new FormControl(15),
      recurring: new FormControl(false),
      recurring_type: new FormControl(''),
      excludeWeekends: new FormControl(false),
      slots: this._formBuilder.array([]),
    });
    this.addDynamicFields(true);
  }

  //Add Controls
  private _addControls(initialization: boolean = false) {
    return this._formBuilder.group({
      start_time: new FormControl(initialization ? '12:00 AM' : '', Validators.required),
      end_time: new FormControl('', Validators.required),
    });
  }

  //Get dynamic form array
  dynamicArrayForm(): FormArray {
    return this.form.get('slots') as FormArray;
  }

  //Add Dynamic controls in form array
  addDynamicFields(initialization: boolean = false) {
    this.dynamicArrayForm().push(this._addControls(initialization));
  }

  // Remove dynamic control on click
  removeDynamicField(index: number) {
    this.dynamicArrayForm().removeAt(index);
    this.endTimeOptions.splice(index, 1);
  }

  //On behalf of reOccurring checkbox control add remove
  reOccurringChange(event: any) {
    this.reOccurringCheckbox = event.checked;

    const control = this.form.controls['recurring_type'];
    if (event.checked) control.setValidators([Validators.required]);
    else {
      this.form.controls['excludeWeekends'].setValue(false);
      this.form.controls['recurring_type'].setValue('');
      control.clearValidators();
    }
    control.updateValueAndValidity();
  }

  // Add slot api
  addSlot() {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    const data = JSON.parse(JSON.stringify(this.form.value));
    data.slots.forEach((event: any) => {
      if(event.end_time === '12:00 AM') event.end_time = '11:59 PM';
      event.start_time = this._helper.timeConvertUnix(event.start_time, this.eventDate);
      event.end_time = this._helper.timeConvertUnix(event.end_time, this.eventDate);
    });

    this._http.saveSlot({
      ...data,
      date: this._helper.dateConvertUnix(this.dialogData.data.dateStr),
      full_day: true,
    }).subscribe({
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.slotCreatedSuccessfully);
        this.dialogClose(true);
      },
      error: (err) => {
        return err;
      },
    });
  }

  //dialog close
  dialogClose(result = false) {
    this._dialogRef.close(result);
  }

  //Get end time options based on slot duration
  onRadioChange(event: any) {
    const slotDifference = event.value.toString();
    const form: any = this.form.controls['slots'];
    form.controls.forEach((control: any, index: any) => {
      control.controls.end_time.reset();
      this.endTimeOptions[index] = [...generateNextOptions(control.value.start_time, slotDifference)]
    });
  }

  //Get ent time options based on start time
  onDropdownChange(event: any, index: any) {
    const slotDifference = this.form.controls['slot_difference'].value.toString();
    this.endTimeOptions[index] = [...generateNextOptions(event.value, slotDifference)];
  }
}
