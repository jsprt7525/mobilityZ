import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ConsultationsDetailsComponent } from './components/consultations-details/consultations-details.component';
import { PatientsDetailComponent } from './components/patients-detail/patients-detail.component';
import { PatientsListComponent } from './components/patients-list/patients-list.component';
import { PatientsWrapperComponent } from './components/patients-wrapper/patients-wrapper.component';

const routes: Routes = [
  {
    path: '', component: PatientsWrapperComponent, children: [
      { path: '', component: PatientsListComponent },
      { path: 'patientsDetail', component: PatientsDetailComponent },
      { path: 'consultationDetail', component: ConsultationsDetailsComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PatientsRoutingModule { }
