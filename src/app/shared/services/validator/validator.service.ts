import { Injectable } from '@angular/core';
import { Validators } from '@angular/forms';
import { CONSTANTS } from '../../../core/utils/app-constants';

@Injectable({
  providedIn: 'root',
})
export class ValidatorService {
  constructor() {}

  trimWhiteSpaces(field: any) {
    if (field.value) return field.value.trim();
    return field.value;
  }

  //Get Validations
  getValidations(validations: any) {
    let arr = [];
    for (let validation of Object.keys(validations || {})) {
      if (!validations[validation]) continue;

      validation == CONSTANTS.required
        ? arr.push(Validators.required)
        : validation == CONSTANTS.pattern
        ? arr.push(Validators.pattern(validations[validation]))
        : validation == CONSTANTS.minLength
        ? arr.push(Validators.minLength(validations[validation]))
        : '';
    }
    return arr;
  }

  getErrorMessage(control: any, config: any) {
    if (!control) return '';
    if (control?.hasError(CONSTANTS.required))
      return config.errorMessage.required;
    else if (control?.hasError(CONSTANTS.pattern))
      return this._getPatternMessage(control.value, config);
    else if (control?.hasError(CONSTANTS.match))
      return 'Passwords do not match';
    else if (control?.hasError('minlength'))
      return config.errorMessage.length;
    return '';
  }

  private _getPatternMessage(value: string, config: any) {
    if (config.label == 'Email' || 'First Name' || 'Last Name') {
      return config.errorMessage.pattern;
    } else if (value.length < 8 && config.label == 'Password') {
      return config.errorMessage.length;
    } else return '';
  }
}
