import { Component, ViewChild } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { HelperService } from '../../../../core/helpers/helper.service';
import { CommonService } from '../../../../core/services/storage/common.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { CONSTANTS } from '../../../../core/utils/app-constants';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { Unsubscriber } from '../../../../core/utils/unsubscriber';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { MProfileApiService } from '../../services/profile/profile-api.service';
import { MConsentFormComponent } from '../consent-form/consent-form.component';
import { MDisclaimerComponent } from '../disclaimer/disclaimer.component';
import { MEditProfileComponent } from '../edit-profile/edit-profile.component';
import moment from 'moment';
import { HeaderKeys } from '../../../../core/utils/header-keys';

@Component({
  selector: 'm-profile-detail',
  templateUrl: './profile-detail.component.html',
  styleUrl: './profile-detail.component.scss',
})
export class MProfileDetailComponent extends Unsubscriber {
  @ViewChild(MEditProfileComponent) editProfileComponent!: MEditProfileComponent;
  sidebarVisible: boolean = false;
  value!: string;
  ref: DynamicDialogRef | undefined;
  userDetails!: any;
  userData: any;
  role: string = "";
  maxFileSize: number = CONSTANTS.maxFileSize;
  acceptedFormats: string = " .jpg, .png";
  userPatient: boolean = true;
  nameInitials: string;
  profilePic: string;
  isAdmin :boolean = APP_ROLES[this._store.getRole()] === 'admin';

  constructor(
    public _toaster: MToasterService,
    public dialog: DialogService,
    private _helper: HelperService,
    private _store: StorageService,
    private _profileApiService: MProfileApiService,
    public _commonService: CommonService
  ) {
    super();
    this._store.save(HeaderKeys.hideSpinner,true);
    this.userData = this._store.getUserData();
    this.profilePic = this.userData?.profile_pic;
    this.fetchUserDetails();
    this.nameInitials = this._commonService.getInitials(this.userData?.name);
  }

  private _initialize(): void {
    this.userPatient = APP_ROLES[this.userData.role] === 'patient';
    if (this.userPatient) {
      if (!this.userData?.disclaimer_signed) this.showDisclaimerModal();
      if (this.userData?.disclaimer_signed && !this.userData?.consent) this.openConsentFormModal();
      if ((this.userData?.disclaimer_signed && this.userData?.consent) && this.userData?.new_login) {
        this.openEditProfileModal();
      }
    }
    this.role = APP_ROLES[this.userData.role];
  }

  showDisclaimerModal() {
    this.ref = this.dialog.open(MDisclaimerComponent, {
      header: 'Disclaimer',
      width: '70%',
      position: "center",
      contentStyle: { overflow: 'auto' },
      baseZIndex: 10000,
      closable: false,
      styleClass: 'border-round-3xl overflow-hidden'
    });
    this.ref.onClose.subscribe(() => {
      this.userData = this._store.getUserData();
      if (!this.userData?.disclaimer_signed) return this._store.clear();
      if (this.userData?.disclaimer_signed && !this.userData?.consent) this.openConsentFormModal();
    });
  }

  openConsentFormModal() {
    this.ref = this.dialog.open(MConsentFormComponent, {
      header: 'Consent',
      width: '70%',
      height: '100%',
      position: "center",
      closable: false,
      contentStyle: { overflow: 'auto' },
      baseZIndex: 10000,
      styleClass: 'border-round-3xl overflow-hidden h-auto',
    });
    this.ref.onClose.subscribe(() => {
      this.userData = this._store.getUserData();
      if (this.userData?.new_login) this.openEditProfileModal();
    });
  }

  fetchUserDetails() {
    this.subscription.add(this._profileApiService[APP_ROLES[this.userData.role] === 'doctor' ? 'getDoctorInfo' : 'getUserInfo']().subscribe({
      next: (res: any) => {
        if(res.dob) res.dob = moment(res?.dob).format('MM-DD-YYYY');
        this.userDetails = this._commonService.flatUserDetails(res);
        this.userDetails.location = res.address.location;
        this.updateNameInitials(this.userDetails, 'first');
        setTimeout(() => this._initialize());
      }
    })
    )
  }

  updateUserData(data: any) {
    this.userDetails = data;
    this.updateNameInitials(data, 'edit');
    if (data.dob) {
      const isoDate = data.dob;
      const dateObj = new Date(isoDate);
      const formattedDate = dateObj.toISOString().split('T')[0];
      this.userDetails.dob = moment(formattedDate).format('MM-DD-YYYY');
    }
  }

  updateNameInitials(userData: any, type: string) {
    const fullName = `${userData.first_name} ${userData.last_name}`;
    const userInfo = {
      ...this.userData,
      name: fullName
    };
    if (type === 'edit') userInfo.new_login = false;
    this._store.setEncryptedData(StorageKeys.userInfo, userInfo);
    this.userData = this._store.getUserData();
    this.nameInitials = this._commonService.getInitials(fullName);
    this._helper.updateProfilePic.next(this.nameInitials);
  }

  openEditProfileModal() {
    this.sidebarVisible = true;
    this.editProfileComponent.patchUserDetails();
  }

  uploadProfilePic(event: any) {
    this._profileApiService.updateProfilePic(event).subscribe({
      next: (res: any) => {
        this.profilePic = res.data;
        this._helper.updateProfilePic.next(res.data)
        this._toaster.showSuccess(APP_MESSAGES.successMessage.profilePictureUpdatedSuccessfully);
      }
    });
  }

}
