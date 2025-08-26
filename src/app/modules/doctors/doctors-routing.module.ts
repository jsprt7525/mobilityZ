import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DoctorsListComponent } from './components/doctors-list/doctors-list.component';
import { DoctorsWrapperComponent } from './components/doctors-wrapper/doctors-wrapper.component';
import { DoctorsDetailComponent } from './components/doctors-detail/doctors-detail.component';

const routes: Routes = [
  {
    path: '', component: DoctorsWrapperComponent, children: [
      { path: '', component: DoctorsListComponent },
      { path: 'doctorsDetail', component: DoctorsDetailComponent },
    ],
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DoctorsRoutingModule { }
