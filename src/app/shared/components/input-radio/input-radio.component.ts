import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FieldConfig } from '../../models/field-config';
import { ValidatorService } from '../../services/validator/validator.service';
import { CONSTANTS } from '../../../core/utils/app-constants';

@Component({
  selector: 'm-input-radio',
  templateUrl: './input-radio.component.html',
  styleUrl: './input-radio.component.scss',
})
export class MInputRadioComponent {
  @Input() group!: FormGroup;
  @Input() config!: FieldConfig;
  @Input() selectedValueKey: string = '';
  @Output() change = new EventEmitter();

  validations: any = {};
  control!: any;

  constructor(private _validator: ValidatorService) {}

  ngOnInit(): void {
    this._initialize();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.config) {
      this._initialize();
    }
  }

  getValue(option: any) {
    return this.selectedValueKey === 'value' ? option.value : option;
  }

  _initialize() {
    this.control = this.group.controls[this.config.key];
    this.validations = this._validator.getValidations(
      this.config.validations || {}
    );
    this.control.setValidators(this.validations);
  }

  getError() {
    return this._validator.getErrorMessage(this.control, this.config);
  }

  onChange(event: any) {
    this.change.emit(event);
  }

  checkRestrictions(event: any) {
    const whiteSpaceValidation = (this.config.validations as any)?.[
      CONSTANTS.noWhiteSpace
    ];
    const charCode = event.which ? event.which : event.keyCode;
    if (whiteSpaceValidation && charCode == 32)
      // preventing space from input
      return event.preventDefault();
  }
}
