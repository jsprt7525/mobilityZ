
import { Component, OnInit } from '@angular/core';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CommonService } from '../../../../core/services/storage/common.service';
import { AppointmentApiService } from '../../services/appointment-api/appointment-api.service';
import { MBookAppointmentComponent } from '../book-appointment/book-appointment.component';
import { CommonHttpService } from '../../../../core/services/common-http.service';

@Component({
  selector: 'm-doctor-profile',
  templateUrl: './doctor-profile.component.html',
  styleUrl: './doctor-profile.component.scss',
})
export class MDoctorProfileComponent implements OnInit {
  doctorInfo: any;
  timeSlots: any[] = [];
  selectedSlot: any | null = null;
  ref: DynamicDialogRef | undefined;
  isActive!: ''
  appointmentId:string = '';
  getDoctorReview!:any[]
  sidebarVisible: boolean=false;
  
  constructor(
    public commonService: CommonService,
    private _http: AppointmentApiService,
    private _dialog: DialogService,
    private _commonService: CommonService,
    private _commonHttpService:CommonHttpService
  ) {
    // Generate time slots (example: 12-hour format)
    const startTime = new Date();
    startTime.setHours(0, 0, 0, 0); // Start from 12:00 AM

    for (let i = 0; i < 48; i++) {
      const start = new Date(startTime.getTime() + i * 30 * 60 * 1000);
      const end = new Date(startTime.getTime() + (i + 1) * 30 * 60 * 1000);
      this.timeSlots.push({
        startTime: this.formatTime(start),
        endTime: this.formatTime(end),
      });
    }
  }

  ngOnInit(): void {
    const { userId,appointmentId } = history.state;
    if(appointmentId) this.appointmentId = appointmentId;
    this.getDoctorInfo(userId);
  }

  getDoctorInfo(userId:string) {
    this._http.getDoctorsInfo(userId).subscribe((res: any) => {
      this.doctorInfo = res.data;
      this.isActive = res.data.user_status;
      const fullName = this.doctorInfo?.first_name + " " + this.doctorInfo?.last_name;
      this.doctorInfo.nameInitials = this._commonService.getInitials(fullName);
      this.doctorInfo.isApprovedAppointments = res.data.appointments > 0 ;
    });
  }

  openBookAppointmentModal(event: any) {
    if (event.action === 'book-appointment') {
      const { userId } = history.state;
      this.ref = this._dialog.open(MBookAppointmentComponent, {
        data: { id: userId, slotType: 'new' },
        header: 'Book Appointment',
        width: '500px',
        styleClass: 'm-book-appointment-dialog',
        modal: true,
        closable: true
      });
    
    }
    else if (event.action === 'review') {
      const { userId } = history.state;
      this.sidebarVisible = true
      this._commonHttpService.getDoctorReviewsById(userId).subscribe({
        next: (res: any) => {
          this.getDoctorReview = res.data
        }
      })
    
  }

  
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  selectTimeSlot(slot: any) {
    this.selectedSlot = slot;
  }

}
