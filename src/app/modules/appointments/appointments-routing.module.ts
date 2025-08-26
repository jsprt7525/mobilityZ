import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MAppointmentsWrapperComponent } from './components/appointments-wrapper/appointments-wrapper.component';
import { MAppointmentsDashboardComponent } from './components/appointments-dashboard/appointments-dashboard.component';
import { MAvailableDoctors } from './components/available-doctors/available-doctors.component';
import { MDoctorProfileComponent } from './components/doctor-profile/doctor-profile.component';
import { MPaymentResponseComponent } from './components/payment-response/payment-response.component';

const routes: Routes = [
  {
    path: '',
    component: MAppointmentsWrapperComponent,
    children: [
      { path: '', component: MAppointmentsDashboardComponent },
      { path: 'doctors', component: MAvailableDoctors },
      { path: 'doctorInfo', component: MDoctorProfileComponent },
      { path: 'response/:type', component: MPaymentResponseComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AppointmentsRoutingModule {}
