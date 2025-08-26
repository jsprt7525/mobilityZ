import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { SectionConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { supportFormFields } from '../../../authentication/utils/auth-fields';

@Component({
  selector: 'm-support-form',
  templateUrl: './support-form.component.html',
  styleUrl: './support-form.component.scss'
})

export class MSupportFormComponent {
  @Input() visible!: boolean;
  @Output() submit = new EventEmitter();
  @Output() close = new EventEmitter();

  form!: FormGroup;
  sections: Array<SectionConfig> = supportFormFields;

  constructor(
    _formCreator: MFormCreator
  ) {
    this.form = _formCreator.getFormGroup(this.sections, {}, true);
  }

  onSubmitSupport() {
    if (!this.form.valid) return this.form.markAllAsTouched();

    let payload = {
      title: this.form.value.Issue,
      description: this.form.value.Description
    };
    this.submit.emit(payload);
  }

  closeDialog() {
    this.close.emit();
  }
}
