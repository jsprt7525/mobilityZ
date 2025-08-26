import { Location } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { CommonService } from '../../../core/services/storage/common.service';
import { StorageService } from '../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../core/utils/app-roles';
import { MEditProfileComponent } from '../../../modules/profile/components/edit-profile/edit-profile.component';
import { affiliatedLabels, commonLabels, contactPhysicianLabels, doctorLabels, patientLabels } from '../../utils/user-config';
import { MPatientsApiService } from '../../../modules/patients/services/patients-api.service';

@Component({
  selector: 'm-user-details',
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.scss'
})
export class MUserDetailsComponent implements OnInit {
  @ViewChild(MEditProfileComponent) editProfileComponent!: MEditProfileComponent;
  sidebarVisible: boolean = false;
  isChatEnabled: boolean = false;
  items!: MenuItem[];
  @Input() profileInfo: any;
  @Output() onClick = new EventEmitter<any>();


  //chat module related variables
  @Input() appointmentId: string = '';

  commonLabels: any = commonLabels
  patientLabels: any = patientLabels
  affiliatedLabels: any = affiliatedLabels
  physicianLabels: any = contactPhysicianLabels
  doctorLabels: any = doctorLabels

  commonKeys!: string[];
  affiliatedKeys!: string[];
  physicianKeys!: string[];
  doctorKeys!: string[];

  role: string = APP_ROLES[this._store.getRole()]
  stateOptions: any[] = [{ label: 'Active', icon: 'pi pi-user-plus', value: 'active' }, { label: 'Inactive', icon: 'pi pi-user-minus', value: 'inactive' }];
  value!: string;
  editProfileDetails: any;
  isProfileRole!: string;
  userData: any;
  isApprovedAppointment: boolean = false;

  constructor(
    private _store: StorageService,
    public _commonService: CommonService,
    private _location: Location,
    private _http: MPatientsApiService
  ) {
    this.userData = this._store.getUserData();     // Current user data from storage.
  }

  ngOnInit(): void {
    this.editProfileDetails = this.profileInfo; // Edit profile patch details
    this.isProfileRole = this.profileInfo.role;
    this.isApprovedAppointment = this.profileInfo?.isApprovedAppointments;

    //Get menu items
    this.getMenuItem();

    //Get name initials
    const fullName = this.profileInfo?.first_name + " " + this.profileInfo?.last_name;
    this.profileInfo.nameInitials = this._commonService.getInitials(fullName);

    this.profileInfo = {
      ...this.profileInfo,
      ...this.profileInfo?.address,
      ...this.profileInfo?.patient,
      ...this.profileInfo?.contact,
      ...this.profileInfo?.doctor
    };

    if (this.profileInfo.type == 'employer' || this.profileInfo.type == 'provider') delete this.commonLabels.dob;
    if (this.profileInfo.type == 'provider') delete this.affiliatedLabels.number_of_employees;
    this.role === 'admin' ? (this.value = this.profileInfo?.user_status ? 'active' : 'inactive') : null;

    this.commonKeys = this.isProfileRole == 'patient' ? [...Object.keys(this.commonLabels), ...Object.keys(this.patientLabels)] : [...Object.keys(this.commonLabels)]
    this.affiliatedKeys = [...Object.keys(this.affiliatedLabels)];
    this.doctorKeys = [...Object.keys(this.doctorLabels)];
    this.physicianKeys = [...Object.keys(this.physicianLabels)];
  }

  getMenuItem() {
    this.items = [];
    if (this.role == 'admin' && (this.isProfileRole === 'patient' || this.isProfileRole === 'doctor')) {
      this.items.unshift({ label: 'Edit', command: () => this.openEditProfileModal() });
    }
    if (this.role == 'admin' && this.isProfileRole === 'patient') {
      this.items.push(
        { label: 'Screen 1', command: () => this.onClickAction('assessments', this.profileInfo?.id) },
        { label: 'Screen 2', command: () => this.onClickAction('consult', this.profileInfo?.id) },
        { label: 'Documents', command: () => this.onClickAction('documents', this.profileInfo?.id) },
        { label: 'Consents', command: () => this.onClickAction('consents', this.profileInfo?.id) },
        { label: 'Prescription', command: () => this.onClickAction('prescription', this.profileInfo?.id) },
        { label: 'MZ Injury Report', command: () => this.onClickAction('injury-report', this.profileInfo?.id) }
      );
    }
    if (this.role === 'doctor' && this.isProfileRole === 'patient') {
      this.items.push(
        { label: 'Screen 1', command: () => this.onClickAction('assessments', this.profileInfo?.id) },
        { label: 'Screen 2', command: () => this.onClickAction('consult', this.profileInfo?.id) },
        { label: 'Documents', command: () => this.onClickAction('documents', this.profileInfo?.id) },
        { label: 'Prescription', command: () => this.onClickAction('prescription', this.profileInfo?.id) },
        { label: 'MZ Injury Report', command: () => this.onClickAction('injury-report', this.profileInfo?.id) }
      );
    }
  }

  // Action base button click
  onClickAction(action: string, data?: any) {
    this.onClick.emit({ action, data });
  }

  //Open dialog for patients/doctors profile edit
  openEditProfileModal() {
    this.sidebarVisible = true;
    this.editProfileComponent.patchUserDetails();
  }

  openChatSidebar() {
    this.isChatEnabled = true;
  }

  // Common back Click
  onBack() {
    this._location.back();
  }
  }
