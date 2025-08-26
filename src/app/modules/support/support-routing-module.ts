import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SupportWrapperComponent } from './components/support-wrapper/support-wrapper.component';
import { SupportDashboardComponent } from './components/support-dashboard/support-dashboard.component';

const routes: Routes = [
  {
    path: '', component: SupportWrapperComponent,
     children: [
      { path: '', component: SupportDashboardComponent },
    ],
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SupportRoutingModule { }