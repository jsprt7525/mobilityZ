import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MRequestersDetailComponent } from './components/requesters-detail/requesters-detail.component';
import { MRequestsListComponent } from './components/requests-list/requests-list.component';
import { MRequestsWrapperComponent } from './components/requests-wrapper/requests-wrapper.component';

const routes: Routes = [
  {
    path: '', component: MRequestsWrapperComponent, children: [
      { path: '', component: MRequestsListComponent },
      { path: 'requestersDetail', component: MRequestersDetailComponent },
    ],
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RequestsRoutingModule { }
