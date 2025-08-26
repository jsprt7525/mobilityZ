import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FieldConfig } from '../../models/field-config';
import { ValidatorService } from '../../services/validator/validator.service';

@Component({
  selector: 'm-auto-complete',
  templateUrl: './auto-complete.component.html',
  styleUrl: './auto-complete.component.scss'
})
export class MAutoCompleteComponent implements OnInit, OnChanges {

  @Input() group!: FormGroup;
  @Input() config!: FieldConfig;
  @Output() change = new EventEmitter();

  validations: any = {};
  control!: any;

  constructor(private _validator: ValidatorService) { }

  ngOnInit(): void {
    this._initialize()
  }

  ngOnChanges(changes: SimpleChanges): void {

    if (this.config) {
      this._initialize()
    }
  }

  _initialize() {
    this.control = this.group.controls[this.config.key];
    this.validations = this._validator.getValidations(this.config.validations || {});
    this.control.setValidators(this.validations);
  }

  getError() {
   return this._validator.getErrorMessage(this.control, this.config);
  }

  checkRestrictions(event:any) {
    // const whiteSpaceValidation = (this.config.validations as any)?.[LOGIN_CONSTANTS.noWhiteSpace];
    // const charCode = (event.which) ? event.which : event.keyCode;

    // if (whiteSpaceValidation && charCode == 32)  // preventing space from input
    //   return event.preventDefault();
  }

}
