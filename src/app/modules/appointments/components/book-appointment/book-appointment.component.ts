import { Component, OnInit } from '@angular/core';
import moment from 'moment';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { MToasterService } from '../../../../shared/services/toaster/toaster.service';
import { AppointmentApiService } from '../../services/appointment-api/appointment-api.service';
import { AppointmentsHelperService } from '../../services/appointments-helper/appointments-helper.service';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_MESSAGES } from '../../../../core/utils/app-messages';

@Component({
  selector: 'm-book-appointment',
  templateUrl: './book-appointment.component.html',
  styleUrl: './book-appointment.component.scss',
})
export class MBookAppointmentComponent implements OnInit {
  currentDate: Date = new Date();
  selectedDate: Date | null = null;
  availableSlotDates: number[] = [];
  disabledDates: any[] = [];
  buttonLabel: string = 'Book';

  options: any[] | undefined;
  selectedOption: any | undefined;
  slots: any;
  today: Date = new Date();

  constructor(
    private _http: AppointmentApiService,
    private _dialogData: DynamicDialogConfig,
    private _helper: AppointmentsHelperService,
    private _dialogRef: DynamicDialogRef,
    private _toaster: MToasterService,
    private _store: StorageService
  ) { }

  ngOnInit(): void {
    const currentMonth = this.currentDate.getMonth() + 1;
    const currentYear = this.currentDate.getFullYear();
    this.getAvailableSlots(currentMonth, currentYear);
  }

  // for creating disable date array
  private _slotNotAvailable(
    month: any,
    year: any,
    availableSlotDates: any,
    limit: number
  ) {
    const originalSet = new Set(availableSlotDates);
    let disabledDates = [];

    for (let i = 1; i <= limit; i++) {
      if (!originalSet.has(i)) {
        const currentDate = new Date(year, month - 1, i);
        disabledDates.push(currentDate);
      }
    }
    return disabledDates;
  }

  //on month change
  onChange(event: any) {
    this.options = [];
    this.selectedOption = null;
    const { month, year } = event;
    this.getAvailableSlots(month, year);
  }

  // on date click
  onSelect(event: any) {
    this.selectedOption = null;
    const date = moment(event).format('DD-MM-YYYY').toString();
    const selectedDateSlots = this.slots[date] || [];

    const slotOptions = selectedDateSlots.map((obj: any) => ({
        slot: `${this._helper.unixConvertTime(obj.start_time)} - ${this._helper.unixConvertTime(obj.end_time) === '11:59 PM' ? '12:00 AM' : this._helper.unixConvertTime(obj.end_time)}`,
        slotId: obj.id,
        slotDate: moment(event).format('MM-DD-YYYY').toString()
      }));
    this.options = slotOptions;
  }

  bookSlot() {
    const slotCreatedType = this._dialogData.data?.slotType;
    const payload: any = {
      slot_id: this.selectedOption.slotId,
      dr_id: this._dialogData.data?.id
    };
    if (slotCreatedType === 'reschedule') payload.appointment_id = this._dialogData.data.appointment_id;

    this.bookSlotApi(payload, slotCreatedType);
  }

  bookSlotApi(payload: any, requestType: string) {
    this._http[requestType === 'new' ? 'newSlotBook' : 'rescheduleSlot'](payload).subscribe((res: any) => {
      const paymentStripeUrl = res.data?.url;
      if (requestType != 'reschedule' && paymentStripeUrl) {
        this._store.save('sessionId', res.data?.session_id);
        window.location.href = paymentStripeUrl;
      }
      else {
        this._dialogRef.close();
        this._toaster.showSuccess(!paymentStripeUrl && requestType === 'new' ? APP_MESSAGES.successMessage.appointmentBookedSuccessfully : APP_MESSAGES.successMessage.appointmentRescheduledSuccessfully);
      }
    });
  }

  // available slots api
  getAvailableSlots(month: any, year: any) {
    const totalMonthDays = this.getLastDayOfMonth(year, month);
    const payload = {
      month: month,
      year: year,
      doctorId: this._dialogData.data?.id,
    };
    this._http.getAvailableSlots(payload).subscribe((res: any) => {
      this.slots = res.data?.data;
      const amount = res.data?.amount;
      const paymentRequired = res.data?.paymentRequired;
      if (amount && paymentRequired) {
        const formattedAmount = new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(amount);
        this.buttonLabel = this._dialogData.data?.slotType === 'new' ? `Pay (${formattedAmount})` : `Book`;
      }
      this.availableSlotDates = Object.keys(this.slots).map((key) => {
        return parseInt(key.split('-')[0], 10);
      });

      this.disabledDates = this._slotNotAvailable(
        month,
        year,
        this.availableSlotDates,
        totalMonthDays
      );
    });
  }

  // for available dates highlight
  dateHighlight(date: number) {
    // for highlight date
    return this.availableSlotDates.includes(date);
  }

  //get current month total days
  getLastDayOfMonth(year: any, month: any) {
    return new Date(year, month, 0).getDate();
  }
}
