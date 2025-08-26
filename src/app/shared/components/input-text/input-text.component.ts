import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FieldConfig } from '../../models/field-config';
import { ValidatorService } from '../../services/validator/validator.service';
import { CONSTANTS } from '../../../core/utils/app-constants';

@Component({
  selector: 'm-input-text',
  templateUrl: './input-text.component.html',
  styleUrl: './input-text.component.scss'
})
export class MInputTextComponent implements OnInit, OnChanges {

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

  trimSpace() {
    if (this.control.value) this.control.setValue(this.control.value.trim());
  }

  checkRestrictions(event: any) {
    const whiteSpaceValidation = (this.config.validations as any)?.[CONSTANTS.noWhiteSpace];
    const charCode = (event.which) ? event.which : event.keyCode;

    if (whiteSpaceValidation && charCode == 32)  // preventing space from input
      return event.preventDefault();
  }

}
