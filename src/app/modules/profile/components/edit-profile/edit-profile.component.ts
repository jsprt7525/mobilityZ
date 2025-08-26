import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import moment from 'moment';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { FieldConfig } from '../../../../shared/models/field-config';
import { MFormCreator } from '../../../../shared/services/form-creator/form-creator.service';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { MProfileApiService } from '../../services/profile/profile-api.service';
import { EditAdminProfile, EditDoctorProfile, EditPatientProfile } from '../../utils/profile-fields';
import { Router } from '@angular/router';
import { URL_ROUTES } from '../../../../core/utils/url-routes';

@Component({
  selector: 'm-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrl: './edit-profile.component.scss',
})
export class MEditProfileComponent extends Unsubscriber implements OnInit {
  @Input() sidebarVisible!: boolean;
  @Input() userDetails!: any;
  @Output() onHide = new EventEmitter<boolean>();
  @Output() onEditData = new EventEmitter<any[]>();
  @Input() role!: string;

  form!: FormGroup;
  configs: Array<FieldConfig> = EditPatientProfile;
  userStorageData: any;
  userRole = '30001';
  isEscape: boolean = false;

  constructor(
    public formCreator: MFormCreator,
    private _http: MProfileApiService,
    private _store: StorageService,
    private _toaster: MToasterService,
    private _common: CommonService,
    private router: Router
  ) {
    super();
    this.userStorageData = this._store.getUserData();
    if (!this.userStorageData.new_login || this.userStorageData.role != this.userRole) {
      this.isEscape = true;
    }
  }

  ngOnInit(): void {
    this.configs = this.getEditProfileConfigs();
    this.form = this.formCreator.getFormGroup(this.configs);
  }

  getEditProfileConfigs() {
    const isRole = APP_ROLES[this.userStorageData.role];
    let configs: FieldConfig[] = [];
    if (isRole === 'patient' || (isRole === 'admin' && this.userDetails?.role === 'patient')) configs = EditPatientProfile;
    else if (isRole === 'doctor' || (isRole === 'admin' && this.userDetails?.role === 'doctor')) configs = EditDoctorProfile;
    else configs = EditAdminProfile
    return configs;
  }

  onHideSidebar() {
    this.form.reset();
    this.onHide.emit(false);
  }

  //Edit Profile
  onEditProfile() {
    if (!this.form.valid) return this.form.markAllAsTouched();

    let payload = this.form.value;
    if(payload.dob) payload.dob = moment(payload?.dob).format('YYYY-MM-DD');
    if (payload.feet && !payload.inches) payload.height = payload.feet + '.' + '0'
    else { payload.height = payload.feet + '.' + payload.inches }
    if (payload.weight) payload.weight = payload.weight.toString();
    if(payload.zip) payload.zip = payload.zip.toString();
    if (APP_ROLES[this.userStorageData.role] == 'admin' && this.userDetails.role) {
      this.updateEditProfileByAdmin(payload);        //Handled case of patient and doctor edit by admin.
    } else {
      this.subscription.add(this._http.updateUserInfo(payload, this.userStorageData.role).subscribe({
        next: (res: any) => {
          this.showProfileEditSuccessSpinner()
          //After edit profile set new login false in session storage
          this.userStorageData = this._store.getEncryptedData(StorageKeys.userInfo);
          this.userStorageData.new_login = false;
          this._store.setEncryptedData(StorageKeys.userInfo, this.userStorageData);
          this.onEditData.emit(payload);
          this.onHideSidebar();
          if(this.userStorageData.role === 30001) this.router.navigate([URL_ROUTES.assessment])
        }
      })
      )
    }
  }

  patchUserDetails() {
    let flatUserDetails: any;
    if (this.userDetails) flatUserDetails = this._common.flatUserDetails(this.userDetails);
    if (flatUserDetails.height) {
      const height: any = flatUserDetails.height
      let resHeight = height.toString().split('.')
      flatUserDetails.feet = resHeight[0]
      flatUserDetails.inches = resHeight[1]
    }
    if (flatUserDetails.weight) {
      const weight = flatUserDetails.weight
      flatUserDetails.weight = weight
    }
    this.form.patchValue(flatUserDetails);
  }

  updateEditProfileByAdmin(payload: any) {
    let role = this.userDetails.role;
    let apiUrl: any = role == 'doctor' ?
      this._http.updateDoctorInfoByAdmin(payload, this.userDetails.id) :
      this._http.updatePatientInfoByAdmin(payload, this.userDetails.id);
    this.subscription.add(apiUrl.subscribe({
      next: (res: any) => {
        this.showProfileEditSuccessSpinner();
        this.onHideSidebar();
        if (role == 'doctor') this.router.navigate(['/main/doctor']);
        else this.router.navigate(['/main/patient']);
      }
    }))
  }

  showProfileEditSuccessSpinner() {
    this._toaster.showSuccess(APP_MESSAGES.successMessage.profileUpdatedSuccessfully);
  }
} 
