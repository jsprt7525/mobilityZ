import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ValidatorService } from '../../services/validator/validator.service';

@Component({
  selector: 'm-app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
})
export class MDropdownComponent {
  @Input() group!: FormGroup;
  @Input() config!: any;
  @Output() change = new EventEmitter();

  options!: any;
  control!: any;
  validations: any = {};
  cities: any;

  constructor(private _validator: ValidatorService) { }

  ngOnInit(): void {
    this.options = JSON.parse(JSON.stringify(this.config.options));
    this._initialize();
  }

  _initialize() {
    this.control = this.group.controls[this.config.key];
    this.validations = this._validator.getValidations(
      this.config?.validations || {}
    );
    this.control.setValidators(this.validations);
  }

  onChange(event: any) {
    this.change.emit({
      value: this.config.options.find(
        (option: any) => option.code == event.value
      ),
      key: this.config.dataKey,
    });
  }
  getError() {
    return this._validator.getErrorMessage(this.control, this.config);
  }
}
