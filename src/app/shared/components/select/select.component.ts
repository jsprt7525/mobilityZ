import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FieldConfig } from '../../models/field-config';
import { FormGroup } from '@angular/forms';
import { ValidatorService } from '../../services/validator/validator.service';
import { CONSTANTS } from '../../../core/utils/app-constants';

@Component({
  selector: 'm-select',
  templateUrl: './select.component.html',
  styleUrl: './select.component.scss'
})
export class MSelectComponent {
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

  checkRestrictions(event: any) {
    const whiteSpaceValidation = (this.config.validations as any)?.[CONSTANTS.noWhiteSpace];
    const charCode = (event.which) ? event.which : event.keyCode;
    if (whiteSpaceValidation && charCode == 32)  // preventing space from input
      return event.preventDefault();
  }
}
