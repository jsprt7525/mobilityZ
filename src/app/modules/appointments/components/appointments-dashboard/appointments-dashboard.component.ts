import { AfterViewInit, Component, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import moment from 'moment';
import { ConfirmationService } from 'primeng/api';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { TabView } from 'primeng/tabview';
import { HelperService } from '../../../../core/helpers/helper.service';
import { CapitalcasePipe } from '../../../../core/pipes/capitalcase.pipe';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';
import { APP_ROLES } from '../../../../core/utils/app-roles';
import { StorageKeys } from '../../../../core/utils/storage-keys';
import { MInputDialog } from '../../../../shared/components/input-dialog/input-dialog.component';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { AppointmentApiService } from '../../services/appointment-api/appointment-api.service';
import { AppointmentsHelperService } from '../../services/appointments-helper/appointments-helper.service';
import { MAddScheduleComponent } from '../add-schedule/add-schedule.component';
import { MBookAppointmentComponent } from '../book-appointment/book-appointment.component';

@Component({
  selector: 'm-appointments-dashboard',
  templateUrl: './appointments-dashboard.component.html',
  styleUrl: './appointments-dashboard.component.scss',
})
export class MAppointmentsDashboardComponent implements AfterViewInit, OnDestroy {
  value!: string;
  products: any;
  tableConfig: any;
  tableData: any;
  reloadCalendar!: boolean;
  ref: DynamicDialogRef | undefined;
  @ViewChild(TabView) tabView!: TabView;
  currentTab: string = '';

  events: any = [];
  activeIndex: number = this._store.get(StorageKeys.activeScreen) || 0;
  protected isDoctor: boolean = APP_ROLES[this._store.getRole()] === 'doctor';
  protected isAdmin: boolean = APP_ROLES[this._store.getRole()] === 'admin';
  protected isPatient: boolean = APP_ROLES[this._store.getRole()] === 'patient';

  constructor(
    private _dialog: DialogService,
    private _http: AppointmentApiService,
    private _helper: AppointmentsHelperService,
    private _store: StorageService,
    private _confirmation: ConfirmationService,
    private _toaster: MToasterService,
    private _dialogService: DialogService,
    private _capitalCase: CapitalcasePipe,
    private _router: Router,
    private _commonHelper: HelperService
  ) { }

  ngAfterViewInit(): void {
    this.onTabChange({ index: this.activeIndex });
    this.notificationToTabChange();
  }

  //Common method for past,upcoming and request table data
  private _getTableData(requestType: string) {
    this.tableData = [];
    const type =
      requestType == 'Upcoming Appointments' ? 'future' : requestType == 'Completed Appointments' ? 'past':  requestType == 'Cancelled Appointments' ? 'cancelled' : 'request';

    this._http.getAppointmentDetails(type, this.isDoctor).subscribe({
      next: (res: any) => {
        const assessmentStatus = res.data?.assesmentStatus
        if (!assessmentStatus && this.isPatient) {
          this._confirmation.confirm({
            message: APP_MESSAGES.takeScreen1Message,
            header: 'Information',
            acceptLabel: 'Take Screen 1',
            rejectLabel: 'Cancel',
            accept: () => {
              this._router.navigate(['/main/profile/assessment'])
            },
            reject: () => {
              this._router.navigate(['/main/dashboard'])
            }
          });
        }

        //table header configs
        const tableColumns = res.data.headerConfigs;
        if (tableColumns[tableColumns.length - 1].header === 'Action') {
          tableColumns[tableColumns.length - 1].actions.forEach((action: any) => {
            action.icon = action.type === 'approve' ? 'pi pi-check' : action.type == 'reschedule' ? 'pi pi-history' : 'pi pi-times';
            action.tooltip = action.type === 'approve' ? 'Approve' : action.type == 'reschedule' ? 'Reschedule' : 'Cancel'; action.class = action.type === 'approve' ? 'm-primary-color' : action.type == 'reschedule' ? 'm-primary-color' : ''
          });
        }
        this.tableConfig = tableColumns;

        //table data
        const tableData = res.data.data;
        tableData.forEach((row: any) => {
          row.name = this._capitalCase.transform(row.name)
          // if(type === 'request' && this.isDoctor){
          row.date = this._helper.unixConvertDateFormat(row.date);
          row.start_time = this._helper.unixConvertTime(row.start_time);
          row.end_time = this._helper.unixConvertTime(row.end_time);
          if (row.end_time === '11:59 PM') row.end_time = '12:00 AM';
          // }
        });
        this.tableData = tableData;
      },
    });
  }

  //Table data for Admin
  private _getAdminTableData(requestType: string) {
    this.tableData = [];
    this.tableConfig = []
    const type =
      requestType == 'Upcoming Appointments' ? 'future' : requestType == 'Completed Appointments' ? 'past' : requestType == 'Upcoming Appointments' ? 'upcoming' : requestType == 'Cancelled Appointments' ? 'cancelled' : 'request'

    this._http.getAdminAppointmentDetails(type).subscribe({
      next: (res: any) => {
        //table header configs
        const tableColumns = res.data.headerConfigs;

        if (tableColumns[tableColumns.length - 1].header === 'Action') {
          tableColumns[tableColumns.length - 1].actions.forEach((action: any) => {
            const type = action.type;
            action.class = type == 'view' || type == 'refund' ? 'm-primary-color' : '';
            action.icon = type == 'view' ? 'pi pi-eye' : type == 'refund' ? 'pi pi-dollar' : '';
            action.tooltip = type == "view" ? 'View' : type == "refund" ? 'Mark as Refund' : '';
          });
        }
        this.tableConfig = tableColumns;
        //table data
        const tableData = res.data.data;
        tableData.forEach((row: any) => {
          row.name = this._capitalCase.transform(row.name)
          row.date = this._helper.unixConvertDateFormat(row.date);
          row.start_time = this._helper.unixConvertTime(row.start_time);
          row.end_time = this._helper.unixConvertTime(row.end_time);
          if (row.end_time === '11:59 PM') row.end_time = '12:00 AM';
          // }
        });
        this.tableData = tableData;
      },
    });
  }

  //Get already created slots for full calender
  private _getSlots() {
    this._http.getSlots().subscribe({
      next: (res: any) => {
        const data = res.data;
        data.forEach((event: any) => {
          event.date = this._helper.unixConvertDate(event.date);
          event.start_time = this._helper.unixConvertTime(event.start_time);
          event.end_time = this._helper.unixConvertTime(event.end_time);
          if (event.end_time === '11:59 PM') event.end_time = '12:00 AM';
          event.title = `${event.start_time} - ${event.end_time}`;
          event.classNames = event.status ? ['m-slot-booked'] : [];
        });
        this.events = data;
        this.reloadCalendar = true;
      },
      error: (err) => {
        return err;
      },
    });
  }

  //on tab change
  onTabChange(event: any) {
    this.currentTab = this.tabView.tabs[event.index].header;
    this._store.save(StorageKeys.activeScreen, event.index)
    if (this.isAdmin) {
      this._getAdminTableData(this.currentTab)
    }
    else if (this.currentTab != 'Schedule') {
      this._getTableData(this.currentTab);
    } else {
      this._getSlots();
    }
  }

  //Add slot popup open
  addSlot(event: any) {
    const headerDate = moment(event.dateStr).format('MM-DD-YYYY');
    this.ref = this._dialog.open(MAddScheduleComponent, {
      data: event,
      header: `Add Schedule ${headerDate} (CDT)`,
      width: '500px',
      modal: true,
      closable: true,
    });
    this.ref.onClose.subscribe((result: boolean) => {
      if (result) {
        this._getSlots();
      }
    });
  }

  //Delete slot Api
  deleteSlotApi(slotId: string) {
    this._http.deleteSlot(slotId).subscribe({
      next: (res: any) => {
        this._getSlots();
        this._toaster.showSuccess(APP_MESSAGES.slotDeletedSuccessfully);
      },
      error: (err) => {
        return err;
      },
    });
  }

  //Delete slot popup open
  deleteSlot(event: any) {
    const eventId = event.event._def.publicId;
    const payload = this.events.find((ev: any) => ev.id === eventId);
    this._confirmation.confirm({
      target: event.target as EventTarget,
      message: APP_MESSAGES.deleteSlotMessage,
      header: 'Delete Confirmation',
      acceptIcon: 'none',
      rejectIcon: 'none',

      accept: () => {
        this.deleteSlotApi(payload.id);
      },
    });
  }

  // On table column click for approve/reject appointment
  onColumnClick(event: any) {
    const { dataKey } = event;
    if (dataKey.type == 'reject' || dataKey.type == 'cancel') this.rejectAppointmentDialog(event);
    else if (dataKey.type == 'approve') this.appointmentRequestApi(event);
    else if (dataKey.type == 'link' && dataKey.dataKey == 'AppointmentStatus') this.navigateToNotes(event?.rowData?.id, 'call-container', event?.rowData?.AppointmentStatus)
    else if ((dataKey.type == 'link' && dataKey.dataKey == 'patient') || (dataKey.type == 'link' && this.isDoctor))
      this.navigateToProfile(event.rowData?.user_id, 'patient/patientsDetail', event.rowData?.id);
    else if ((dataKey.type == 'link' && dataKey.dataKey == 'doctor'))
      this.navigateToProfile(event.rowData?.dr_id, 'doctor/doctorsDetail');
    else if (dataKey.type == 'link' && this.isPatient)
      this.navigateToProfile(event.rowData?.dr_id, 'appointments/doctorInfo', event.rowData?.id);
    else if (dataKey.type === 'reschedule') this.openBookAppointmentModal(event.rowData?.dr_id, event.rowData?.id);
    else if (dataKey.type === 'refund') this.markAsRefund(event.rowData?.id);
  }

  // Based on id navigate to profile details page 
  navigateToProfile(id: string, route: string, appointmentId?: string) {
    this._router.navigate([`main/${route}`], {
      state: { userId: id, appointmentId: appointmentId }
    });
  }

  navigateToNotes(id: string, route: string, status: any) {
    this._router.navigate([`main/${route}`], {
      state: { aptId: id, AppointmentStatus: status }
    });
  }

  markAsRefund(appointmentId: string) {
    const payload = {
      appointment_id: appointmentId,
      type: 'refund',
      status: 'Completed'
    };
    this._http.markAsRefund(payload).subscribe({
      next: () => {
        this._toaster.showSuccess(APP_MESSAGES.successMessage.refundSuccess);
        this.onTabChange({ index: this.activeIndex });
      }
    });
  }

  openBookAppointmentModal(doctorId: string, appointmentId: string) {
    this.ref = this._dialog.open(MBookAppointmentComponent, {
      data: { id: doctorId, slotType: 'reschedule', appointment_id: appointmentId },
      header: 'Reschedule Appointment',
      width: '500px',
      styleClass: 'm-book-appointment-dialog',
      modal: true,
      closable: true
    });

    this.ref.onClose.subscribe(() => {
      this.onTabChange({ index: this.activeIndex });
    });
  }

  // Open dialog on appointment rejection
  rejectAppointmentDialog(event: any) {
    this.ref = this._dialogService.open(MInputDialog, {
      header: 'Please provide a reason',
      contentStyle: { overflow: 'auto' },
      width: '30%',
      data: { isCheckBox: true }
    });
    this.ref.onClose.subscribe((result) => {
      if (result) this.appointmentRequestApi(event, result);
    });
  }

  // Approve/reject appointment api
  appointmentRequestApi(event: any, result?: any) {
    const requestType = event.dataKey.type;
    const payload: any = {
      slot_id: event.rowData.slot_id,
      appointment_id: event.rowData.id,
      type: requestType == 'reject' ? 2 : requestType == 'cancel' ? 5 : 1,
      notes: result?.note || '',
      slot_available: result?.slot_available || false
    }
    this._http[this.currentTab === 'Upcoming Appointments' || this.isPatient ? 'cancelAppointment' : 'approveAppointment'](payload).subscribe({
      next: (res: any) => {
        this._toaster.showSuccess(requestType === 'approve' ?
          'Appointment request accepted successfully.' :
          'Appointment request rejected successfully.');
          if(requestType === 'reject' || requestType === 'approve') this._getTableData('request');
          if(requestType === 'cancel') this._getTableData(this.currentTab);
      }
    });
  }

  notificationToTabChange() {
    this._commonHelper.redirectNotification$.subscribe((res) => {
      this.activeIndex = res;
      this.onTabChange({ index: res });
    });
  }

  ngOnDestroy(): void {
    this._store.remove(StorageKeys.activeScreen);
  }
}
