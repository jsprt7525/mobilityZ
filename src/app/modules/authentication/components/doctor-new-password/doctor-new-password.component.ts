import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { AuthChangePasswordFields } from '../../utils/auth-fields';
import { ConfirmPasswordValidator } from '../../services/validator/confirm-password-validator';
import { ActivatedRoute, Router } from '@angular/router';
import { MAuthApiService } from '../../services/auth/auth-api.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';

@Component({
  selector: 'm-doctor-new-password',
  templateUrl: './doctor-new-password.component.html',
  styleUrl: './doctor-new-password.component.scss'
})
export class DoctorNewPasswordComponent extends Unsubscriber implements OnInit {
  configs: Array<FieldConfig> = AuthChangePasswordFields;
  form!: FormGroup;
  userId!:string;

  constructor(
    _formCreator: MFormCreator,
    private route: ActivatedRoute,
    private _http: MAuthApiService,
    private _router: Router,
    private _toaster: MToasterService
  ){
    super();
    this.form = _formCreator.getFormGroup(this.configs, {
      validator: ConfirmPasswordValidator('password', 'confirm_password')
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe((params:any) => {
      this.userId = params.id;
    });
  }

  setPassword() {
    if (!this.form.valid) return this.form.markAllAsTouched();
    const payload = this.form.value;
    payload.token = this.userId;
    delete payload['confirm_password'];
    this.subscription.add(this._http.onChangePasswordForForgot(payload).subscribe({ //Api Call
      next: (res: any) => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.passwordSetSuccessfully);
        this._router.navigate(['/auth/login']);
      }
    })
  );
  }

}
