import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';
import { AppointmentsRoutingModule } from './appointments-routing.module';
import { MAddScheduleComponent } from './components/add-schedule/add-schedule.component';
import { MAppointmentsDashboardComponent } from './components/appointments-dashboard/appointments-dashboard.component';
import { MAppointmentsWrapperComponent } from './components/appointments-wrapper/appointments-wrapper.component';
import { MAvailableDoctors } from './components/available-doctors/available-doctors.component';
import { MBookAppointmentComponent } from './components/book-appointment/book-appointment.component';
import { MDoctorProfileComponent } from './components/doctor-profile/doctor-profile.component';
import { MPaymentResponseComponent } from './components/payment-response/payment-response.component';

@NgModule({
  declarations: [
    MAppointmentsWrapperComponent,
    MAddScheduleComponent,
    MAppointmentsDashboardComponent,
    MAvailableDoctors,
    MDoctorProfileComponent,
    MBookAppointmentComponent,
    MPaymentResponseComponent
  ],
  imports: [
    CommonModule,
    AppointmentsRoutingModule,
    SharedModule,
  ]
})
export class AppointmentsModule { }
