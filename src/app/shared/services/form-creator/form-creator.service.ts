import { Injectable } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { FieldConfig, SectionConfig } from '../../models/field-config';
import { ValidatorService } from '../validator/validator.service';

@Injectable({
  providedIn: 'root'
})
export class MFormCreator {

  constructor(private _fb: FormBuilder, private _validator: ValidatorService) { }

  //this._getControls()

  private _getControls(sections: Array<SectionConfig>) {
    let controls: Array<FieldConfig> = [];
    for (let i = 0; i < sections.length; i++) {
      controls = [ ...controls, ...sections[i].configs ];
    }
    return controls;
  }

  private _getFormControls(configs: any, hasSections: boolean) {
    const controls: any = {};

    configs = hasSections ? this._getControls(configs) : configs;
    for (let i = 0; i < configs?.length; i++) {
      controls[configs[i].key] = new FormControl(configs[i].value);

      if ((configs[i].type == 'checkbox' || configs[i].type == 'image') && configs[i].validations) {
        const validations = this._validator.getValidations(configs[i].validations);
        controls[configs[i].key].setValidators(validations);
      }
    }
    return controls;
  }

  getFormGroup(configs: Array<FieldConfig | SectionConfig>, customValidations: any = {}, hasSections: boolean = false) {
    const controls = this._getFormControls(configs, hasSections);
    return this._fb.group(controls, customValidations);
  }
}
