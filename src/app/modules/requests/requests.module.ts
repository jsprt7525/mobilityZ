import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MRequestersDetailComponent } from './components/requesters-detail/requesters-detail.component';
import { MRequestsListComponent } from './components/requests-list/requests-list.component';
import { MRequestsWrapperComponent } from './components/requests-wrapper/requests-wrapper.component';
import { RequestsRoutingModule } from './requests-routing-module';



@NgModule({
  declarations: [
    MRequestsWrapperComponent,
    MRequestsListComponent,
    MRequestersDetailComponent
  ],
  imports: [
    CommonModule,
    RequestsRoutingModule,
    SharedModule
  ]
})
export class RequestsModule { }
