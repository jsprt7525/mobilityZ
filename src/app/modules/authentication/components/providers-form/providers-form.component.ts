import { Component } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { URL_ROUTES } from '../../../../core/utils/url-routes';
import { SectionConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { MAuthApiService } from '../../services/auth/auth-api.service';
import { ProvidersFormFields } from '../../utils/auth-fields';

@Component({
  selector: 'm-providers-form',
  templateUrl: './providers-form.component.html',
  styleUrl: './providers-form.component.scss'
})
export class MProvidersFormComponent extends Unsubscriber {
  items: MenuItem[] | undefined;
  sections: Array<SectionConfig> = ProvidersFormFields;
  form!: FormGroup;

  constructor(
    _formCreator: MFormCreator,
    private _router: Router,
    private _http: MAuthApiService,
    private _toaster: MToasterService
  ) {
    super();
    this.form = _formCreator.getFormGroup(this.sections, {}, true);
  }

  //Providers SignUp
  providersSignUp() {
    if (!this.form.valid) return this.form.markAllAsTouched();
    const payload = this.form.value;
    payload.email = payload.email.toLowerCase();
    payload.zip = payload.zip.toString();
    payload.contact_physician_email = payload.email.toLowerCase();
    payload.type = 'provider'
    payload
    this.subscription.add(this._http.employerSignup(payload).subscribe({ //Api call
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.employerCreatedSuccessfully, APP_MESSAGES.toasterSeverity.success);
        if (res) this._router.navigateByUrl(URL_ROUTES.root);
      }
    })
    )
  }

  onFormChange(e: any) {
    e.action
  }

}
